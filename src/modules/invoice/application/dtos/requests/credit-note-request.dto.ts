import { IsNotEmpty, IsOptional, IsString, ValidateNested } from "class-validator";
import { InvoiceCreateRequestDto } from "./invoice-create-request.dto";
import { Type } from "class-transformer";

export class RelatedDocumentDto {
    @IsNotEmpty()
    @IsString()
    documentType: string;

    @IsNotEmpty()
    @IsString()
    documentNumber: string; // Serie-Correlativo
}

export class DiscrepancyResponseDto {
    @IsNotEmpty()
    @IsString()
    referenceID: string; // Serie-Correlativo del documento modificado

    @IsNotEmpty()
    @IsString()
    responseCode: string; // Código de motivo (ej. 01, 07)

    @IsNotEmpty()
    @IsString()
    description: string; // Descripción del motivo
}

export class CreditNoteCreateRequestDto extends InvoiceCreateRequestDto {
    @IsOptional()
    @ValidateNested()
    @Type(() => RelatedDocumentDto)
    relatedDocument?: RelatedDocumentDto;

    @IsOptional()
    @ValidateNested()
    @Type(() => DiscrepancyResponseDto)
    discrepancyResponse?: DiscrepancyResponseDto;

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
