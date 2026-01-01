import { IsNotEmpty, IsOptional, IsString, IsUUID, IsNumber, IsDateString } from "class-validator";

export class InvoiceDataRequestDto {
    @IsNotEmpty()
    @IsUUID()
    companyId: string;

    @IsNotEmpty()
    @IsUUID()
    branchId: string;

    // Identificación del documento
    @IsOptional()
    @IsString()
    tipoDocumento?: string;


    // Fechas
    @IsNotEmpty()
    fechaEmision: Date;

    @IsOptional()
    fechaVencimiento?: Date;

    // Configuración
    @IsOptional()
    @IsString()
    ublVersion?: string;

    @IsOptional()
    @IsString()
    tipoOperacion?: string;

    @IsOptional()
    @IsString()
    moneda?: string;

    // Forma de pago
    @IsOptional()
    @IsString()
    formaPagoTipo?: string;

    @IsOptional()
    formaPagoCuotas?: any;

    // Montos
    @IsOptional()
    valorVenta?: number;

    @IsOptional()
    mtoOperGravadas?: number;

    @IsOptional()
    mtoOperExoneradas?: number;

    @IsOptional()
    mtoOperInafectas?: number;

    @IsOptional()
    mtoOperExportacion?: number;

    @IsOptional()
    mtoOperGratuitas?: number;

    @IsOptional()
    mtoIgvGratuitas?: number;

    @IsOptional()
    mtoIgv?: number;

    @IsOptional()
    mtoIsc?: number;

    @IsOptional()
    mtoIcbper?: number;

    @IsOptional()
    mtoOtrosTributos?: number;

    @IsOptional()
    mtoDetraccion?: number;

    @IsOptional()
    mtoPercepcion?: number;

    @IsOptional()
    mtoRetencion?: number;

    @IsOptional()
    totalImpuestos?: number;

    @IsOptional()
    subTotal?: number;

    @IsOptional()
    mtoImpVenta?: number;

    @IsOptional()
    mtoAnticipos?: number;

    // Detalles y configuraciones
    @IsNotEmpty()
    detalles: any;

    @IsOptional()
    leyendas?: any;

    @IsOptional()
    guias?: any;

    @IsOptional()
    documentosRelacionados?: any;

    @IsOptional()
    detraccion?: any;

    @IsOptional()
    percepcion?: any;

    @IsOptional()
    retencion?: any;

    @IsNotEmpty()
    @IsUUID()
    customerId: string;

    // Estado SUNAT
    @IsOptional()
    @IsString()
    estadoSunat?: string;

    @IsOptional()
    @IsString()
    respuestaSunat?: string;

    @IsOptional()
    @IsString()
    codigoHash?: string;

    // Auditoría
    @IsOptional()
    @IsString()
    usuarioCreacion?: string;

    @IsOptional()
    @IsString()
    serie?: string;

    @IsOptional()
    @IsNumber()
    correlative?: number;
}
