import { IsNotEmpty, IsOptional, IsString, ValidateNested } from "class-validator";
import { InvoiceCreateRequestDto } from "./invoice-create-request.dto";
import { Type } from "class-transformer";

export class DebitNoteRelatedDocumentDto {
    @IsNotEmpty()
    @IsString()
    documentType: string;

    @IsNotEmpty()
    @IsString()
    documentNumber: string; // Serie-Correlativo
}

export class DebitNoteDiscrepancyResponseDto {
    @IsNotEmpty()
    @IsString()
    referenceID: string; // Serie-Correlativo del documento modificado

    @IsNotEmpty()
    @IsString()
    responseCode: string; // Código de motivo (ej. 01, 02, 03)

    @IsNotEmpty()
    @IsString()
    description: string; // Descripción del motivo
}

export class DebitNoteCreateRequestDto extends InvoiceCreateRequestDto {
    @IsOptional()
    @ValidateNested()
    @Type(() => DebitNoteRelatedDocumentDto)
    relatedDocument?: DebitNoteRelatedDocumentDto;

    @IsOptional()
    @ValidateNested()
    @Type(() => DebitNoteDiscrepancyResponseDto)
    discrepancyResponse?: DebitNoteDiscrepancyResponseDto;

    // --- Legacy / Simplified Support ---
    @IsOptional()
    @IsString()
    tipo_doc_afectado?: string; // Maps to relatedDocument.documentType

    @IsOptional()
    @IsString()
    num_doc_afectado?: string; // Maps to relatedDocument.documentNumber

    @IsOptional()
    @IsString()
    cod_motivo?: string; // Maps to discrepancyResponse.responseCode

    @IsOptional()
    @IsString()
    des_motivo?: string; // Maps to discrepancyResponse.description

    @IsOptional()
    @IsString()
    serie?: string; // Helper to find Series by string name
}
