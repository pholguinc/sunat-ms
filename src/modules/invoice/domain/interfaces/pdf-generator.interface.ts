import { PdfGeneratorRequestDto } from "../../application/dtos/requests/pdf-generator.request.dto";

export interface IPdfGenerator {
    execute(request: PdfGeneratorRequestDto): Promise<Buffer>;

}   