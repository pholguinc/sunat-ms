import { Leyenda } from "src/modules/invoice/domain/interfaces/leyenda.interface";

export class InvoiceDataForPdfDto {
    id: string;
    company: CompanyDataDto;
    branch: BranchDataDto;
    customer: CustomerDataDto;
    invoiceDocuments: InvoiceDocumentDataDto[];
    invoiceFees: InvoiceFeeDataDto[];
    fechaEmision: Date;
    fechaVencimiento?: Date;
    moneda: string;
    formaPagoTipo: string;
    formaPagoCuotas?: PaymentFeeDto[];
    mtoOperGravadas: number;
    mtoOperExoneradas: number;
    mtoOperInafectas: number;
    mtoOperGratuitas: number;
    mtoIgv: number;
    mtoImpVenta: number;
    valorVenta: number;
    detalles: string;
    leyendas: Leyenda[];

    codigoHash?: string;
    serie?: string;
    correlative?: number;
}

export class CompanyDataDto {
    razonSocial: string;
    nombreComercial: string;
    numeroDocumento: string;
    domicilioFiscal: string;
    distrito: string;
    provincia: string;
    departamento: string;
    telefono: string;
    correo: string;
}

export class BranchDataDto {
    id: string;
    name: string;
    address: string;
    phone: string;
    email: string;
}

export class CustomerDataDto {
    id: string;
    documentType: string;
    documentNumber: string;
    name: string;
    address?: string;
    email?: string;
    ubigeo?: string;
}

export class InvoiceDocumentDataDto {
    id: string;
    documentSeries?: DocumentSeriesDataDto;
    receiptType: ReceiptTypeDataDto;
}

export class DocumentSeriesDataDto {
    id: string;
    serie: string;
    correlative: number;
}

export class ReceiptTypeDataDto {
    id: string;
    name: string;
    code: string;
}

export class InvoiceFeeDataDto {
    id: string;
    number: string;
    amount: number;
    expirationDate: Date;
    status: string;
}

export class PaymentFeeDto {
    fechaPago: string;
    monto: number;
    numero: string;
}

export class InvoiceItemDto {
    descripcion?: string;
    nombre?: string;
    producto?: string;
    cantidad: number;
    unidad: string;
    mtoPrecioUnitario?: number;
    precio?: number;
    mtoValorVenta: number;
    valor_igv: number;
}
