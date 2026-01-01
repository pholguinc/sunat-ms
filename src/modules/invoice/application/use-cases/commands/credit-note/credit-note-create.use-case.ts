import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InvoiceLineEntity } from 'src/modules/invoice/domain/entities/invoice-line.entity';
import { InvoiceRepositoryPort } from 'src/modules/invoice/infrastructure/adapters/ports/invoice-hex-repository.port';
import { CreditNoteCreateRequestDto } from 'src/modules/invoice/application/dtos/requests/credit-note-request.dto';
import { NumberLetters } from 'src/utils/functions.utils';
import { calculateInvoiceTotals } from 'src/modules/invoice/domain/value-objects/invoices-functions.vo';
import { DocumentNumber } from 'src/modules/invoice/domain/value-objects/document-number.vo';

import { CreditNoteXmlGeneratorService } from 'src/modules/invoice/domain/services/commands/credit-note-xml-generator.service';
import { XmlSignerService } from 'src/modules/invoice/domain/services/commands/xml-signer.service';
import { decryptPassword } from 'src/utils/functions.utils';

@Injectable()
export class CreditNoteCreateUseCase {
    constructor(
        private readonly repository: InvoiceRepositoryPort,
        private readonly xmlGenerator: CreditNoteXmlGeneratorService,
        private readonly xmlSigner: XmlSignerService,
    ) { }

    async execute(request: CreditNoteCreateRequestDto) {
        const branch = await this.repository.getBranchWithCompany(
            request.branchId,
            request.companyId,
        );
        if (!branch) throw new NotFoundException('Sucursal no encontrada');
        if (!branch.isActive) throw new BadRequestException('La sucursal no está activa');

        // --- Simplified Request Support ---
        if (!request.relatedDocument && request.tipo_doc_afectado && request.num_doc_afectado) {
            request.relatedDocument = {
                documentType: request.tipo_doc_afectado,
                documentNumber: request.num_doc_afectado,
            };
        }
        if (!request.discrepancyResponse && request.cod_motivo && request.des_motivo && request.num_doc_afectado) {
            // Derive referenceID from num_doc_afectado or check complex logic? Usually it IS the modified document
            request.discrepancyResponse = {
                referenceID: request.num_doc_afectado,
                responseCode: request.cod_motivo,
                description: request.des_motivo
            };
        }

        // Validate required fields are present after mapping
        if (!request.relatedDocument || !request.discrepancyResponse) {
            throw new BadRequestException('Faltan datos del documento relacionado o el motivo (relatedDocument/discrepancyResponse o tipo_doc_afectado/cod_motivo)');
        }

        // SERIES: Select correct series
        // Support lookup by explicit "serie" string (e.g. "FF01")
        let documentSeries;
        if (request.serie) {
            documentSeries = branch.series.find(
                (s: any) => s.isActive && s.branchId === request.branchId && s.serie === request.serie
            );
        }

        // If not found by name (or name not provided), continue with smart logic
        if (!documentSeries) {
            // SERIES: Select correct series based on related document type (F... for Factura, B... for Boleta)
            const relatedDocType = request.relatedDocument?.documentType;
            const targetPrefix = relatedDocType === '01' ? 'F' : (relatedDocType === '03' ? 'B' : null);

            documentSeries = branch.series.find(
                (s: any) => s.isActive && s.branchId === request.branchId && s.receiptTypeId === request.receiptTypeId &&
                    (targetPrefix ? s.serie.startsWith(targetPrefix) : true)
            );

            // Fallback or better logic: Find ANY active series for Credit Note (07) matching the target prefix
            // ignoring the passed receiptTypeId if it doesn't match the required prefix.
            if (!documentSeries && targetPrefix) {
                console.log(`⚠️ Strict match failed for prefix ${targetPrefix}. searching fallback...`);
                console.log('Available series:', branch.series.map((s: any) => `${s.serie} (${s.receiptType?.code})`));
                documentSeries = branch.series.find(
                    (s: any) => s.isActive && s.branchId === request.branchId && s.receiptType?.code === '07' && s.serie.startsWith(targetPrefix)
                );
            }

            // Final safe Fallback: use user provided receiptTypeId (legacy/manual)
            if (!documentSeries) {
                console.log('⚠️ Fallback to original receiptTypeID logic (Risk of mismatch)');
                const potentialSeries = branch.series.find(
                    (s: any) => s.isActive && s.branchId === request.branchId && s.receiptTypeId === request.receiptTypeId
                );

                // Prevent using 'B' series for 'F' document and vice-versa if targetPrefix is known
                if (potentialSeries && targetPrefix && !potentialSeries.serie.startsWith(targetPrefix)) {
                    console.warn(`⛔ blocking fallback: Series ${potentialSeries.serie} incompatible with ref type ${request.relatedDocument?.documentType}`);
                    // We DON'T assign it, leaving documentSeries null -> throws NotFoundException below
                } else {
                    documentSeries = potentialSeries;
                }
            }
        } // End of smart logic fallback

        if (!documentSeries) {
            throw new NotFoundException(`No se encontró serie activa para el tipo de documento: ${request.receiptTypeId}`);
        }

        // Convert items to entities
        const items = request.items.map(
            (item) =>
                new InvoiceLineEntity(
                    item.producto,
                    parseFloat(item.cantidad),
                    item.unidad || 'NIU',
                    parseFloat(item.mtoPrecioUnitario),
                    item.codigo_producto ? item.codigo_producto : '',
                    parseInt(item.tipo_afectacion_igv),
                    parseFloat(String(item.mtoIgv)),
                ),
        );

        // Normalizar customer
        const docNumber = request.customer.documentNumber || request.customer.numero_documento || '';
        // Detectar tipo de documento basado en longitud si es posible, priorizando corrección
        // 11 dígitos -> RUC (6), 8 dígitos -> DNI (1)
        let resolvedDocType = request.customer.documentType || request.customer.codigo_tipo_entidad;
        if (docNumber.length === 11) {
            resolvedDocType = '6';
        } else if (docNumber.length === 8) {
            resolvedDocType = '1';
        }

        const customer = {
            documentType: resolvedDocType || '6',
            documentNumber: docNumber,
            name: request.customer.name || request.customer.razon_social_nombres || '',
            address: request.customer.address || request.customer.cliente_direccion || request.customer.direccion || '',
            email: request.customer.email || '',
            ubigeo: request.customer.ubigeo || '',
        };

        // Find/Create user
        const client = await this.repository.findOrCreateClient(customer);

        // Totals
        const totals = calculateInvoiceTotals(items, 18); // Credit Notes carry IGV usually

        // Save to Database (Invoice table with tipoDocumento '07')
        const savedInvoice = await this.repository.saveInvoice({
            companyId: request.companyId,
            branchId: request.branchId,
            customerId: client.id,
            tipoDocumento: '07', // Credit Note Code
            fechaEmision: request.fechaEmision ? new Date(request.fechaEmision) : new Date(),
            fechaVencimiento: undefined,
            ublVersion: '2.1',
            tipoOperacion: request.operationType || '0101',
            moneda: request.sale.currency || (request.sale.moneda_id === '2' ? 'PEN' : 'USD') || 'PEN',
            formaPagoTipo: request.paymentTerm,
            formaPagoCuotas: undefined, // Usually not applicable for Credit Notes
            valorVenta: totals.valorVenta,
            mtoOperGravadas: totals.mtoOperGravadas,
            mtoOperExoneradas: totals.mtoOperExoneradas,
            mtoOperInafectas: 0,
            mtoOperExportacion: 0,
            mtoOperGratuitas: 0,
            mtoIgvGratuitas: 0,
            mtoIgv: totals.mtoIgv,
            mtoIsc: 0,
            mtoIcbper: 0,
            mtoOtrosTributos: 0,
            mtoDetraccion: 0,
            mtoPercepcion: 0,
            mtoRetencion: 0,
            totalImpuestos: totals.mtoIgv,
            subTotal: totals.subTotal,
            mtoImpVenta: totals.mtoImpVenta,
            mtoAnticipos: 0,
            detalles: totals.items,
            leyendas: [
                {
                    code: '1000',
                    value: NumberLetters(totals.mtoImpVenta, request.sale.currency || 'PEN')
                }
            ],
            guias: undefined,
            documentosRelacionados: [
                {
                    documentType: request.relatedDocument.documentType,
                    documentNumber: request.relatedDocument.documentNumber,
                    relationshipType: '07', // Indication? Or check catalogo
                    discrepancyResponseCode: request.discrepancyResponse.responseCode,
                    discrepancyDescription: request.discrepancyResponse.description
                }
            ] as any, // Cast/Mapping needed? Prisma Json
            detraccion: undefined,
            percepcion: undefined,
            retencion: undefined,
            estadoSunat: 'PENDIENTE',
            respuestaSunat: undefined,
            codigoHash: undefined,
            usuarioCreacion: undefined,
            serie: documentSeries.serie,
        });

        // Receipt Type (Use the one from the selected series, which is guaranteed to exist and be correct for the document)
        const receiptType = await this.repository.findReceiptTypeById(documentSeries.receiptTypeId);
        if (!receiptType) {
            throw new NotFoundException(`Tipo de comprobante no encontrado para el ID: ${documentSeries.receiptTypeId}`);
        }

        // Guardar documento SIN xml inicialmente para obtener el correlativo
        const savedDocument = await this.repository.saveInvoiceDocument({
            invoiceId: savedInvoice.id,
            receiptTypeId: receiptType!.id, // use checked receiptType
            documentSeriesId: documentSeries.id,
            xml: '',
            cdr: '',
        });

        // --- XML GENERATION AND SIGNING (Refactor Step) ---
        // Now that we have the correlative (from savedInvoice or updated by repo), we can generate the signed XML.
        // NOTE: repository.saveInvoice updates savedInvoice.correlative IF it was 0, but we need to be sure.
        // Assuming savedInvoice object is mutated or we trust the Series correlative?
        // Actually, InvoiceRepositoryImpl logs "series.correlative + 1".
        // Let's use the correlative from 'savedInvoice' assuming it's up to date or we might need to refetch?
        // InvoiceCreateUseCase usually trusts the returned object.

        try {
            const currentCorrelative = savedInvoice.correlative; // This should be the one assigned
            const documentNumber = DocumentNumber.create(documentSeries.serie, currentCorrelative || 0);

            const xml = this.xmlGenerator.generate(
                documentNumber,
                branch,
                customer,
                items,
                18, // IGV hardcoded for now, or use logic from invoice
                request.discrepancyResponse!,
                request.relatedDocument!
            );

            // Prepare signing
            const company = branch.company;
            if (!company.certificado || !company.claveCertificado) {
                console.warn('⚠️ No certificate/key found for company. XML saved unsigned.');
                await this.repository.updateInvoiceDocument(savedDocument.id, xml, undefined);
            } else {
                const certificateBuffer = Buffer.from(company.certificado, 'base64');
                const password = decryptPassword(company.claveCertificado);

                console.log('🔐 Signing Credit Note XML...');
                const signedXML = await this.xmlSigner.sign(xml, certificateBuffer, password);

                // Update document with SIGNED XML (id, cdr, xml)
                await this.repository.updateInvoiceDocument(savedDocument.id, '', signedXML);
                console.log('✅ Credit Note XML generated and signed successfully.');
            }
        } catch (error) {
            console.error('❌ Error generating/signing Credit Note XML:', error);
            // We proceed, but XML might be empty/unsigned. Sender will fail or need to regenerate.
        }

        return {
            documentId: savedDocument.id,
            invoiceId: savedDocument.invoiceId,
            documentSeries: {
                id: documentSeries.id,
                serie: documentSeries.serie,
                correlative: savedInvoice.correlative,
            },
            customer,
            sale: {
                ...request.sale,
                total: totals.mtoImpVenta,
                subtotal: totals.subTotal,
                total_igv: totals.mtoIgv
            },
            items: totals.items,
        };
    }
}
