import { InvoiceEntity } from "../entities/invoice.entity";

export class InvoiceFactory {
  static createFromPrisma(data: any): InvoiceEntity {
    return new InvoiceEntity(
      data.id,
      data.companyId,
      data.branchId,
      data.tipoDocumento,
      data.fechaEmision,
      data.fechaVencimiento,
      data.moneda,
      data.formaPagoTipo,
      Number(data.valorVenta),
      Number(data.mtoOperGravadas),
      Number(data.mtoIgv),
      Number(data.totalImpuestos),
      Number(data.subTotal),
      Number(data.mtoImpVenta),
      data.detalles,
      data.customerId,
      data.estadoSunat,
      data.respuestaSunat,
      data.codigoHash,
      data.createdAt,
      data.serie,
      data.correlative,
    );
  }
}
