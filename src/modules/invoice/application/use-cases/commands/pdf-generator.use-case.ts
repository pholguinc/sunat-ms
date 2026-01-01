import { Injectable } from "@nestjs/common";
import { PdfGeneratorRequestDto } from "../../dtos/requests/pdf-generator.request.dto";
import { IPdfGenerator } from "src/modules/invoice/domain/interfaces/pdf-generator.interface";
import { PdfGeneratorService } from "src/modules/invoice/domain/services/commands/pdf-generator.service";

@Injectable()
export class PdfGeneratorUseCase implements IPdfGenerator {
    constructor(
        private readonly pdfGeneratorService: PdfGeneratorService,
    ) { }

    /**
     * Genera un PDF de factura
     * @param request - DTO con invoiceId y formato
     * @returns Buffer del PDF generado
     */
    async execute(request: PdfGeneratorRequestDto): Promise<Buffer> {
        console.log('🔄 PdfGeneratorUseCase - Starting execution');
        const result = await this.pdfGeneratorService.execute(request);
        console.log('✅ PdfGeneratorUseCase - PDF generated successfully');
        return result;
    }
}