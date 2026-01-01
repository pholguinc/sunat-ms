import { IsNotEmpty, IsUUID } from "class-validator";

export class XmlGeneratorRequestDto {
    @IsUUID()
    @IsNotEmpty()
    invoiceId: string;
}