import { IsNotEmpty, IsString, IsUUID, IsIn } from "class-validator";

export class PdfGeneratorRequestDto {
    @IsUUID()
    @IsNotEmpty()
    invoiceId: string;

    @IsNotEmpty()
    @IsString()
    @IsIn(['A4', 'A5', '80mm', '50mm', 'ticket'], {
        message: 'format must be one of the following values: A4, A5, 80mm, 50mm, ticket'
    })
    format: string;
}