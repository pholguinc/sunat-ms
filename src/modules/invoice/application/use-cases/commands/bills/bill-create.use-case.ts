import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InvoiceRepositoryPort } from "src/modules/invoice/infrastructure/adapters/ports/invoice-hex-repository.port";
import { BillCreateRequestDto } from "../../../dtos/requests/bill-create-request.dto";
import { NumberLetters } from 'src/utils/functions.utils';
import { calculateInvoiceTotals } from 'src/modules/invoice/domain/value-objects/invoices-functions.vo';
import { InvoiceLineEntity } from "src/modules/invoice/domain/entities/invoice-line.entity";
import { DocumentNumber } from "src/modules/invoice/domain/value-objects/document-number.vo";
import { PaymentTypeEnum } from "src/utils/enums/invoice.enums";

import { InvoiceXmlGeneratorService } from 'src/modules/invoice/domain/services/commands/invoice-xml-generator.service';
import { XmlSignerService } from 'src/modules/invoice/domain/services/commands/xml-signer.service';
import { decryptPassword } from 'src/utils/functions.utils';

@Injectable()
export class BillCreateUseCase {
    constructor(
        private readonly repository: InvoiceRepositoryPort,
        private readonly xmlGenerator: InvoiceXmlGeneratorService,
        private readonly xmlSigner: XmlSignerService,
    ) { }

    async execute(request: BillCreateRequestDto) {
        const branch = await this.repository.getBranchWithCompany(
            request.branchId,
            request.companyId,
        );

        console.log('branches', branch);
        if (!branch) throw new NotFoundException('Sucursal no encontrada');
        if (!branch.isActive) throw new BadRequestException('La sucursal no está activa');

        // 2. Obtener serie activa según el tipo de documento (BOLETA)
        const documentSeries = branch.series.find(
            (s: any) => s.isActive && s.branchId === request.branchId && s.receiptTypeId === request.receiptTypeId,
        );

        if (!documentSeries) {
            throw new NotFoundException(`No se encontró serie activa para el tipo de documento: ${request.receiptTypeId}`);
        }

        console.log('documentSeries', documentSeries.serie);

        // 3. Generar número de documento
        const nextCorrelativo = documentSeries.correlative + 1;
        const documentNumber = DocumentNumber.create(
            documentSeries.serie,
            nextCorrelativo,
        );

        console.log('documentNumber', documentNumber);
        console.log('nextCorrelativo', nextCorrelativo);

        // 4. Actualizar correlativo inmediatamente para evitar conflictos
        await this.repository.updateDocumentSeries(
            documentSeries.id,
            nextCorrelativo,
        );

        // 5. Convertir items a entidades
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

        // Normalizar customer (acepta ambos formatos)

        let docType = request.customer.documentType || request.customer.codigo_tipo_entidad;
        const docNum = request.customer.documentNumber || request.customer.numero_documento || '';

        // Auto-detect if missing
        if (!docType) {
            if (docNum.length === 11) {
                docType = '6';
            } else if (docNum.length === 8) {
                docType = '1';
            } else {
                docType = '0'; // Default to '0'
            }
        }

        const customer = {
            documentType: docType,
            documentNumber: docNum,
            name: request.customer.name || request.customer.razon_social_nombres || '',
            address: request.customer.address || request.customer.cliente_direccion || request.customer.direccion || '',
            email: request.customer.email || '',
            ubigeo: request.customer.ubigeo || '',
        };

        // Buscar o crear el cliente
        const client = await this.repository.findOrCreateClient(customer);

        // 6. Calcular totales (Boletas gravadas pagan IGV)
        const totals = calculateInvoiceTotals(items, 18);

        // Boleta Crédito - Procesar cuotas si aplica
        let formaPagoCuotas: any = undefined;
        if (request.paymentTerm === PaymentTypeEnum.CREDITO && request.paymentTermsFees && request.paymentTermsFees.length > 0) {
            formaPagoCuotas = request.paymentTermsFees.map((fee, index) => ({
                cuota: `Cuota${String(index + 1).padStart(3, '0')}`,
                moneda: fee.moneda || 'PEN',
                monto: parseFloat(String(fee.monto || 0)),
                fechaPago: fee.fechaPago || new Date(),
            }));
            console.log('💳 Cuotas de crédito (Boleta):', JSON.stringify(formaPagoCuotas, null, 2));
        }

        // 6. Guardar invoice con customerId (serie/correlativo se manejan en DocumentSeries)
        const savedInvoice = await this.repository.saveInvoice({
            companyId: request.companyId,
            branchId: request.branchId,
            customerId: client.id,
            tipoDocumento: '03', // 03: Boleta
            fechaEmision: new Date(),
            fechaVencimiento: undefined,
            ublVersion: '2.1',
            tipoOperacion: request.operationType || '0101',
            moneda: totals.items[0]?.unidad === 'NIU' ? 'PEN' : (request.sale.currency || 'PEN'), // Fallback safe
            formaPagoTipo: request.paymentTerm,
            formaPagoCuotas: formaPagoCuotas,
            valorVenta: totals.valorVenta,
            mtoOperGravadas: totals.mtoOperGravadas, // Será igual al total porque tax=0 hace que todo parezca subtotal? No, wait.
            // Si tax=0, calculateInvoiceTotals pone todo en Gravado?
            // Revisemos calculateInvoiceTotals:
            // Gravado: precioSinIgv = precio / 1. subtotal = precio * cant. igv = 0.
            // totalGravado += subtotal.
            // Así que mtoOperGravadas tendrá el valor total.
            // mtoIgv será 0.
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
            documentosRelacionados: undefined,
            detraccion: undefined,
            percepcion: undefined,
            retencion: undefined,
            estadoSunat: 'PENDIENTE',
            respuestaSunat: undefined,
            codigoHash: undefined,
            usuarioCreacion: undefined,
            serie: documentSeries.serie,
            correlative: nextCorrelativo,
        });

        // Obtener el tipo de documento desde la base de datos por ID
        const receiptType = await this.repository.findReceiptTypeById(request.receiptTypeId);
        if (!receiptType) {
            throw new NotFoundException(`Tipo de comprobante no encontrado para el ID: ${request.receiptTypeId}`);
        }

        // 7. Guardar documento con serie y correlativo usados
        const savedDocument = await this.repository.saveInvoiceDocument({
            invoiceId: savedInvoice.id,
            receiptTypeId: receiptType.id,
            documentSeriesId: documentSeries.id,
            xml: '',
            cdr: '',
        });

        // Si es crédito y hay cuotas, guardarlas en invoice_fees
        if (request.paymentTerm === PaymentTypeEnum.CREDITO && request.paymentTermsFees && request.paymentTermsFees.length > 0) {
            const fees = request.paymentTermsFees.map((fee, index) => ({
                invoiceId: savedInvoice.id,
                number: `Cuota${String(index + 1).padStart(3, '0')}`,
                amount: parseFloat(String(fee.monto || 0)),
                expirationDate: fee.fechaPago ? new Date(fee.fechaPago) : new Date(),
                status: 'PENDIENTE',
            }));

            await this.repository.saveInvoiceFees(fees);
            console.log(`💳 ${fees.length} cuotas guardadas en invoice_fees para boleta ${savedInvoice.id}`);
        }

        // --- XML GENERATION AND SIGNING (Refactor) ---
        try {
            // DocumentNumber is already provided by 'documentNumber' variable from step 3!
            const xml = this.xmlGenerator.generate(
                documentNumber,
                branch,
                customer,
                items,
                18,
                '03', // Boleta
                request.operationType || '0101',
                request.paymentTerm as PaymentTypeEnum,
                request.paymentTermsFees as any, // Cast if needed
                (request as any).leyendas
            );

            // Prepare signing
            const company = branch.company;
            if (!company.certificado || !company.claveCertificado) {
                console.warn('⚠️ No certificate/key found for company. XML saved unsigned.');
                await this.repository.updateInvoiceDocument(savedDocument.id, '', xml); // id, cdr, xml
            } else {
                const certificateBuffer = Buffer.from(company.certificado, 'base64');
                const password = decryptPassword(company.claveCertificado);

                console.log('🔐 Signing Boleta XML...');
                const signedXML = await this.xmlSigner.sign(xml, certificateBuffer, password);

                // Update document with SIGNED XML (id, cdr, xml)
                await this.repository.updateInvoiceDocument(savedDocument.id, '', signedXML);
                console.log('✅ Boleta XML generated and signed successfully.');
            }
        } catch (error) {
            console.error('❌ Error generating/signing Boleta XML:', error);
        }

        return {
            documentId: savedDocument.id,
            invoiceId: savedDocument.invoiceId,
            documentSeries: {
                id: documentSeries.id,
                serie: documentSeries.serie,
                correlative: nextCorrelativo,
            },
            company: {
                id: branch.company.id,
                razonSocial: branch.company.razonSocial,
                numeroDocumento: branch.company.numeroDocumento,
            },
            branch: {
                id: branch.id,
                name: branch.name,
            },
            customer,
            sale: {
                ...request.sale,
                total: totals.mtoImpVenta,
                subtotal: totals.subTotal,
                total_igv: totals.mtoIgv
            },
            items: totals.items
        };
    }
}