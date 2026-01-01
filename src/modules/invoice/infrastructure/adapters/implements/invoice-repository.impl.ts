import { Injectable } from "@nestjs/common";
import { InvoiceRepositoryPort } from "../ports/invoice-hex-repository.port";
import { PrismaService } from "prisma/prisma.service";
import { InvoiceEntity } from "src/modules/invoice/domain/entities/invoice.entity";
import { InvoiceFactory } from "src/modules/invoice/domain/factories/invoice.factory";
import { InvoiceDocumentEntity } from "src/modules/invoice/domain/entities/invoice-document.entity";
import { InvoiceDataRequestDto } from "src/modules/invoice/application/dtos/requests/invoice-data-request.dto";
import { InvoiceDocumentRequestDto } from "src/modules/invoice/application/dtos/requests/invoice-document-request.dto";
import { InvoiceDocumentFactory } from "src/modules/invoice/domain/factories/invoice-document.factory";
import { InvoiceReceiptTypeEntity } from "src/modules/invoice/domain/entities/invoice-receipt-type.entity";
import { InvoiceDataForPdfDto } from "../../../application/dtos/responses/invoice-pdf-data.response.dto";
import { InvoiceSendSunatRequestDto } from '../../../application/dtos/requests/invoice-send-sunat-request.dto';
import { Leyenda } from '../../../domain/interfaces/leyenda.interface';
import { InvoicePdfFactory } from "src/modules/invoice/domain/factories/invoice-pdf.factory";

@Injectable()
export class InvoiceRepositoryImpl implements InvoiceRepositoryPort {
  constructor(private readonly prisma: PrismaService) { }

  async updateInvoiceStatus(id: string, status: any, sunatMessage?: string): Promise<void> {
    await this.prisma.invoice.update({
      where: { id },
      data: {
        estadoSunat: status,
        respuestaSunat: sunatMessage,
      }
    });
  }

  async findReceiptTypeByCode(code: string): Promise<InvoiceReceiptTypeEntity | null> {
    return this.prisma.receiptType.findUnique({ where: { code } });
  }

  async findReceiptTypeById(id: string): Promise<InvoiceReceiptTypeEntity | null> {
    return this.prisma.receiptType.findUnique({ where: { id } });
  }

  async getBranchWithCompany(branchId: string, companyId: string) {
    const result = await this.prisma.branch.findFirst({
      where: { id: branchId, companyId },
      include: { company: true, series: { include: { receiptType: true } } },
    });
    console.log('📊 Branch data from DB:', JSON.stringify(result?.series, null, 2));
    return result;
  }

  async updateDocumentSeries(seriesId: string, correlativo: number) {
    return this.prisma.documentSeries.update({
      where: { id: seriesId },
      data: { correlative: correlativo },
    });
  }

  async saveInvoice(invoiceData: InvoiceDataRequestDto): Promise<InvoiceEntity> {
    console.log('invoiceData', invoiceData);
    const invoice = await this.prisma.invoice.create({ data: invoiceData as any });
    return InvoiceFactory.createFromPrisma(invoice);
  }

  async saveInvoiceDocument(data: InvoiceDocumentRequestDto): Promise<InvoiceDocumentEntity> {
    const doc = await this.prisma.invoiceDocument.create({ data });
    return InvoiceDocumentFactory.createFromPrisma(doc);
  }

  async updateInvoiceDocument(id: string, cdr: string, xml?: string): Promise<void> {
    await this.prisma.invoiceDocument.update({
      where: { id },
      data: { cdr, xml },
    });
  }

  async findInvoiceDocumentById(
    id: string,
  ): Promise<InvoiceDocumentEntity | null> {
    const doc = await this.prisma.invoiceDocument.findUnique({ where: { id } });
    if (!doc) return null;
    return InvoiceDocumentFactory.createFromPrisma(doc);
  }

  async findInvoiceDocumentByInvoiceId(
    invoiceId: string,
  ): Promise<InvoiceDocumentEntity | null> {
    const doc = await this.prisma.invoiceDocument.findFirst({
      where: { invoiceId },
    });
    if (!doc) return null;
    return InvoiceDocumentFactory.createFromPrisma(doc);
  }

  async getInvoiceDataForSunat(documentId: string): Promise<any> {
    const document = await this.prisma.invoiceDocument.findUnique({
      where: { id: documentId },
      include: {
        invoice: {
          include: {
            branch: {
              include: {
                company: true,
                series: true,
              },
            },
            customer: true, // Incluir cliente desde la relación
          },
        },
        receiptType: true,
        documentSeries: true,
      },
    });

    if (!document) {
      return null;
    }

    console.log('📦 Document fetched:', {
      id: document.id,
      documentSeriesId: document.documentSeriesId,
      hasDocumentSeries: !!document.documentSeries,
      correlativoUsado: document.invoice.correlative,
    });

    // Validate that documentSeries is available
    if (!document.documentSeries || !document.documentSeries.serie) {
      throw new Error(
        `No se pudo obtener la serie del documento. ` +
        `documentSeriesId: ${document.documentSeriesId}, ` +
        `correlativoUsado: ${document.invoice.correlative}. ` +
        `Esto puede ser un documento creado antes de la migración. ` +
        `Por favor, crea un nuevo documento.`
      );
    }

    let correlativo = document.invoice.correlative || 0;

    // Si correlativo es 0, significa que es pendiente y debemos generar el real ahora
    if (correlativo === 0) {
      if (!document.documentSeriesId) {
        throw new Error('No se encontró documentSeriesId en el documento');
      }

      // Obtener el último correlativo de la serie y generar el siguiente
      const series = await this.prisma.documentSeries.findUnique({
        where: { id: document.documentSeriesId }
      });

      if (!series) {
        throw new Error(`No se encontró la serie con ID: ${document.documentSeriesId}`);
      }

      correlativo = series.correlative + 1;

      // Actualizar la serie con el nuevo correlativo
      await this.prisma.documentSeries.update({
        where: { id: document.documentSeriesId! },
        data: { correlative: correlativo }
      });

      // Actualizar el Invoice con el correlativo usado
      await this.prisma.invoice.update({
        where: { id: document.invoiceId },
        data: { correlative: correlativo }
      });

      console.log(`✅ Correlativo generado: ${correlativo} para documento ${document.id}`);
    }

    // Reconstruct DocumentNumber from stored/generated data
    const documentNumber = {
      serie: document.documentSeries.serie,
      correlativo: correlativo,
      fullNumber: `${document.documentSeries.serie}-${correlativo.toString().padStart(8, '0')}`,
    };

    // Get customer from Client relation
    const customerData = document.invoice.customer;
    if (!customerData) {
      throw new Error(`No se encontró cliente para la factura ${document.invoiceId}`);
    }

    const customer = {
      documentType: customerData.documentType,
      documentNumber: customerData.documentNumber,
      name: customerData.name,
      address: customerData.address || '',
      email: customerData.email || '',
      ubigeo: customerData.ubigeo || '',
    };

    console.log('📤 Customer para SUNAT:', JSON.stringify(customer, null, 2));

    // Sale data from Invoice fields
    const sale = {
      currency: document.invoice.moneda,
      subtotal: Number(document.invoice.valorVenta),
      valor_igv: 18,
      total_igv: Number(document.invoice.mtoIgv),
      total: Number(document.invoice.mtoImpVenta),
      total_descuento: 0,
      total_gravada: Number(document.invoice.mtoOperGravadas),
      total_exonerada: Number(document.invoice.mtoOperExoneradas),
      total_inafecta: Number(document.invoice.mtoOperInafectas),
      total_gratuita: Number(document.invoice.mtoOperGratuitas),
    };

    return {
      operationType: document.invoice.tipoOperacion,
      savedDocument: {
        id: document.id,
        invoiceId: document.invoiceId,
        receiptTypeId: document.receiptTypeId,
        documentSeriesId: document.documentSeriesId,
      },
      documentNumber,
      branch: document.invoice.branch,
      customer,
      sale,
      items: document.invoice.detalles,
      formaPagoTipo: document.invoice.formaPagoTipo,
      formaPagoCuotas: document.invoice.formaPagoCuotas as any[],
      leyendas: document.invoice.leyendas as unknown as Leyenda[],
      documentosRelacionados: document.invoice.documentosRelacionados as any[],
    };
  }



  async updateInvoiceDocumentCorrelativo(invoiceId: string, correlativo: number): Promise<void> {
    await this.prisma.invoice.update({
      where: { id: invoiceId },
      data: {
        correlative: correlativo,
      }
    });
  }

  async findOrCreateClient(customer: {
    documentType: string;
    documentNumber: string;
    name: string;
    address?: string;
    email?: string;
    ubigeo?: string;
  }): Promise<{ id: string }> {
    const client = await this.prisma.customer.upsert({
      where: {
        documentType_documentNumber: {
          documentType: customer.documentType,
          documentNumber: customer.documentNumber,
        }
      },
      create: {
        documentType: customer.documentType,
        documentNumber: customer.documentNumber,
        name: customer.name,
        address: customer.address || null,
        email: customer.email || null,
        ubigeo: customer.ubigeo || null,
      },
      update: {
        name: customer.name,
        address: customer.address || undefined,
        email: customer.email || undefined,
        ubigeo: customer.ubigeo || undefined,
      },
    });
    console.log('👤 Client found/created:', client.id, client.name);
    return { id: client.id };
  }

  async getInvoiceById(id: string): Promise<InvoiceDataForPdfDto | null> {
    const invoice = await this.prisma.invoice.findUnique({
      where: { id },
      include: {
        company: true,
        branch: true,
        customer: true,
        invoiceDocuments: {
          include: {
            receiptType: true,
            documentSeries: true,
          },
        },
        invoiceFees: true,
      },
    });

    if (!invoice) {
      return null;
    }

    // Usar factory para formatear los datos
    return InvoicePdfFactory.toPdfData(invoice);
  }

  async saveInvoiceFees(fees: Array<{
    invoiceId: string;
    number: string;
    amount: number;
    expirationDate: Date;
    status: string;
  }>): Promise<void> {
    await this.prisma.invoiceFee.createMany({
      data: fees,
    });
    console.log(`💳 ${fees.length} cuotas guardadas exitosamente en invoice_fees`);
  }
}
