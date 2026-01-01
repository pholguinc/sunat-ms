import { Injectable } from '@nestjs/common';
import { XmlGeneratorRequestDto } from '../../dtos/requests/xml-generator.request.dto';
import { XmlGeneratorService, XmlDownloadResponse } from '../../../domain/services/commands/xml-generator.service';

@Injectable()
export class XmlDownloadUseCase {
    constructor(
        private readonly xmlGeneratorService: XmlGeneratorService,
    ) { }

    /**
     * Ejecuta la descarga del XML firmado
     * @param request - Request con el invoiceId
     * @returns Datos del XML para descarga
     */
    async execute(request: XmlGeneratorRequestDto): Promise<XmlDownloadResponse> {
        return await this.xmlGeneratorService.getXmlForDownload(request);
    }
}
