import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InvoiceLineEntity } from 'src/modules/invoice/domain/entities/invoice-line.entity';
import { InvoiceRepositoryPort } from 'src/modules/invoice/infrastructure/adapters/ports/invoice-hex-repository.port';
import { InvoiceCreateRequestDto } from 'src/modules/invoice/application/dtos/requests/invoice-create-request.dto';
import { NumberLetters } from 'src/utils/functions.utils';
import { calculateInvoiceTotals } from 'src/modules/invoice/domain/value-objects/invoices-functions.vo';
import { PaymentTypeEnum } from 'src/utils/enums/invoice.enums';

import { InvoiceXmlGeneratorService } from 'src/modules/invoice/domain/services/commands/invoice-xml-generator.service';
import { XmlSignerService } from 'src/modules/invoice/domain/services/commands/xml-signer.service';
import { decryptPassword } from 'src/utils/functions.utils';
import { DocumentNumber } from 'src/modules/invoice/domain/value-objects/document-number.vo';

@Injectable()
export class InvoiceCreateUseCase {
  constructor(
    private readonly repository: InvoiceRepositoryPort,
    private readonly xmlGenerator: InvoiceXmlGeneratorService,
    private readonly xmlSigner: XmlSignerService,
  ) { }

  async execute(request: InvoiceCreateRequestDto) {
    const branch = await this.repository.getBranchWithCompany(
      request.branchId,
      request.companyId,
    );
    if (!branch) throw new NotFoundException('Sucursal no encontrada');
    if (!branch.isActive) throw new BadRequestException('La sucursal no está activa');

    const documentSeries = branch.series.find(
      (s: any) => s.isActive && s.branchId === request.branchId && s.receiptTypeId === request.receiptTypeId,
    );

    if (!documentSeries) {
      throw new NotFoundException(`No se encontró serie activa para el tipo de documento: ${request.receiptTypeId}`);
    }

    // 3. Generar número de documento Y actualizar correlativo inmediatamente (Required for signing XML)
    const nextCorrelativo = documentSeries.correlative + 1;
    await this.repository.updateDocumentSeries(
      documentSeries.id,
      nextCorrelativo,
    );

    // Convertir items a entidades
    // ... mapped items ... (Keep existing mapping logic, just re-inserting safely or assuming lines 34-46 exist above)
    // Wait, replacing lines 31-200 is too much. I should do focused edits.

    // Let's restart the edit strategy.
    // 1. Update correlative logic.
    // 2. Update saveInvoice to use nextCorrelativo.
    // 3. Add XML generation at the end.

    // This tool call will failing if I replace too much hidden code.
    // I will use smaller chunks.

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

    // Normalizar customer - Para FACTURA solo RUC (tipo 6)
    const docNumber = request.customer.documentNumber || request.customer.numero_documento || '';

    // Validar que sea RUC para facturas
    if (docNumber.length !== 11 || !/^(10|20|15|17)\d{9}$/.test(docNumber)) {
      throw new BadRequestException('Para Factura, el cliente debe tener RUC válido (11 dígitos numéricos empezando con 10, 20, 15 o 17)');
    }

    const customer = {
      documentType: '6', // Siempre RUC para facturas
      documentNumber: docNumber,
      name: request.customer.name || request.customer.razon_social_nombres || '',
      address: request.customer.address || request.customer.cliente_direccion || request.customer.direccion || '',
      email: request.customer.email || '',
      ubigeo: request.customer.ubigeo || '',
    };

    console.log('👤 Customer normalizado:', JSON.stringify(customer, null, 2));

    // Buscar o crear el cliente
    const client = await this.repository.findOrCreateClient(customer);

    // Normalizar sale (acepta ambos formatos)
    const sale = {
      currency: request.sale.currency || (request.sale.moneda_id === '2' ? 'PEN' : 'USD') || 'PEN',
      subtotal: parseFloat(String(request.sale.subtotal || request.sale.total_gravada || 0)),
      total_igv: parseFloat(String(request.sale.total_igv || 0)),
      total: parseFloat(String(request.sale.total || 0)) ||
        (parseFloat(String(request.sale.total_gravada || 0)) + parseFloat(String(request.sale.total_igv || 0))),
      total_gravada: parseFloat(String(request.sale.total_gravada || 0)),
      total_exonerada: parseFloat(String(request.sale.total_exonerada || 0)),
      total_inafecta: parseFloat(String(request.sale.total_inafecta || 0)),
      total_gratuita: parseFloat(String(request.sale.total_gratuita || 0)),
    };

    //Factura Crédito - Procesar cuotas si aplica
    let formaPagoCuotas: any = undefined;
    if (request.paymentTerm === PaymentTypeEnum.CREDITO && request.paymentTermsFees && request.paymentTermsFees.length > 0) {
      formaPagoCuotas = request.paymentTermsFees.map((fee, index) => ({
        cuota: `Cuota${String(index + 1).padStart(3, '0')}`,
        moneda: fee.moneda || 'PEN',
        monto: parseFloat(String(fee.monto || 0)),
        fechaPago: fee.fechaPago || new Date(),
      }));

    }

    // Calcular totales usando el Value Object
    const totals = calculateInvoiceTotals(items, 18);

    // Guardar invoice con customerId (serie/correlativo se manejan en DocumentSeries)
    const savedInvoice = await this.repository.saveInvoice({
      companyId: request.companyId,
      branchId: request.branchId,
      customerId: client.id,
      tipoDocumento: '01',
      fechaEmision: request.fechaEmision ? new Date(request.fechaEmision) : new Date(),
      fechaVencimiento: undefined,
      ublVersion: '2.1',
      tipoOperacion: request.operationType || '0101',
      moneda: sale.currency,
      formaPagoTipo: request.paymentTerm,
      formaPagoCuotas: formaPagoCuotas,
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
          value: NumberLetters(totals.mtoImpVenta, sale.currency)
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

    console.log('Invoice guardada:', savedInvoice);

    // Obtener el tipo de documento desde la base de datos por ID
    const receiptType = await this.repository.findReceiptTypeById(request.receiptTypeId);
    if (!receiptType) {
      throw new NotFoundException(`Tipo de comprobante no encontrado para el ID: ${request.receiptTypeId}`);
    }

    console.log('receiptType', receiptType);

    // Guardar documento SIN correlativo usado (se asigna al enviar a SUNAT)
    const savedDocument = await this.repository.saveInvoiceDocument({
      invoiceId: savedInvoice.id,
      receiptTypeId: receiptType!.id,
      documentSeriesId: documentSeries.id,
      cdr: '',
      xml: '',
    });

    // // Si es crédito y hay cuotas, guardarlas en invoice_fees
    if (request.paymentTerm === PaymentTypeEnum.CREDITO && request.paymentTermsFees && request.paymentTermsFees.length > 0) {
      const fees = request.paymentTermsFees.map((fee, index) => ({
        invoiceId: savedInvoice.id,
        number: `Cuota${String(index + 1).padStart(3, '0')}`,
        amount: parseFloat(String(fee.monto || 0)),
        expirationDate: fee.fechaPago ? new Date(fee.fechaPago) : new Date(),
        status: 'PENDIENTE',
      }));

      await this.repository.saveInvoiceFees(fees);
      console.log(`💳 ${fees.length} cuotas guardadas en invoice_fees para factura ${savedInvoice.id}`);
    }

    // --- XML GENERATION AND SIGNING (Refactor) ---
    try {
      const documentNumber = DocumentNumber.create(documentSeries.serie, nextCorrelativo);
      const xml = this.xmlGenerator.generate(
        documentNumber,
        branch,
        customer,
        items,
        18,
        '01', // Factura
        request.operationType || '0101',
        request.paymentTerm as PaymentTypeEnum,
        (request.paymentTermsFees as any),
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

        console.log('🔐 Signing Invoice XML...');
        const signedXML = await this.xmlSigner.sign(xml, certificateBuffer, password);

        // Update document with SIGNED XML (id, cdr, xml)
        await this.repository.updateInvoiceDocument(savedDocument.id, '', signedXML);
        console.log('✅ Invoice XML generated and signed successfully.');
      }
    } catch (error) {
      console.error('❌ Error generating/signing Invoice XML:', error);
    }

    return {
      documentId: savedDocument.id,
      invoiceId: savedDocument.invoiceId,
      documentSeries: {
        id: documentSeries.id,
        serie: documentSeries.serie,
        correlative: documentSeries.correlative,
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
      sale,
      items,
    };
  }
}