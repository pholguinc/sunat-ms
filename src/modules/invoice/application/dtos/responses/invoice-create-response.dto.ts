import { ApiProperty } from '@nestjs/swagger';

class DocumentSeriesResponseDto {
    @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'ID de la serie' })
    id: string;

    @ApiProperty({ example: 'F001', description: 'Serie del documento' })
    serie: string;

    @ApiProperty({ example: 123, description: 'Número correlativo asignado' })
    correlative: number;
}

class InvoiceCompanyResponseDto {
    @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
    id: string;

    @ApiProperty({ example: 'MI EMPRESA SAC' })
    razonSocial: string;

    @ApiProperty({ example: '20123456789' })
    numeroDocumento: string;
}

class BranchResponseDto {
    @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
    id: string;

    @ApiProperty({ example: 'Principal' })
    name: string;
}

class CustomerResponseDto {
    @ApiProperty({ example: '6', description: 'Tipo de documento (1: DNI, 6: RUC)' })
    documentType: string;

    @ApiProperty({ example: '20555666777', description: 'Número de documento' })
    documentNumber: string;

    @ApiProperty({ example: 'CLIENTE EJEMPLO SAC' })
    name: string;

    @ApiProperty({ example: 'Av. Siempre Viva 123' })
    address: string;

    @ApiProperty({ example: 'cliente@email.com' })
    email: string;

    @ApiProperty({ example: '150101', required: false })
    ubigeo: string;
}

class SaleResponseDto {
    @ApiProperty({ example: 'PEN' })
    currency: string;

    @ApiProperty({ example: 100.00 })
    subtotal: number;

    @ApiProperty({ example: 18.00 })
    total_igv: number;

    @ApiProperty({ example: 118.00 })
    total: number;

    @ApiProperty({ example: 100.00 })
    total_gravada: number;

    @ApiProperty({ example: 0 })
    total_exonerada: number;

    @ApiProperty({ example: 0 })
    total_inafecta: number;

    @ApiProperty({ example: 0 })
    total_gratuita: number;
}

class ItemResponseDto {
    // Add pertinent item fields here that are returned by the calculator
    // Usually similar to input but with confirmed calculations
    @ApiProperty({ example: 'PROD001' })
    codigo_producto: string;

    @ApiProperty({ example: 'Laptop HP' })
    descripcion: string;

    @ApiProperty({ example: 1 })
    cantidad: number;

    @ApiProperty({ example: 'NIU' })
    unidad: string;

    @ApiProperty({ example: 100.00 })
    precio: number; // Unit Price (Inc. Tax usually if provided or Exc depending on internal logic, here it reflects what was processed)

    @ApiProperty({ example: 100.00 })
    subtotal: number;

    @ApiProperty({ example: 18.00 })
    total: number;

    @ApiProperty({ example: 18.00 })
    valor_igv: number;
}

export class InvoiceCreateResponseDto {
    @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'ID del Documento (invoice_documents)' })
    documentId: string;

    @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'ID de la Factura/Boleta (invoices)' })
    invoiceId: string;

    @ApiProperty({ type: DocumentSeriesResponseDto })
    documentSeries: DocumentSeriesResponseDto;

    @ApiProperty({ type: InvoiceCompanyResponseDto, required: false })
    company?: InvoiceCompanyResponseDto;

    @ApiProperty({ type: BranchResponseDto, required: false })
    branch?: BranchResponseDto;

    @ApiProperty({ type: CustomerResponseDto })
    customer: CustomerResponseDto;

    @ApiProperty({ type: SaleResponseDto })
    sale: SaleResponseDto;

    @ApiProperty({ type: [ItemResponseDto] })
    items: ItemResponseDto[];
}
