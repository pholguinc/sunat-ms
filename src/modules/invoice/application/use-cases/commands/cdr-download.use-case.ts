import { Injectable } from '@nestjs/common';
import { XmlGeneratorRequestDto } from '../../dtos/requests/xml-generator.request.dto';
import { XmlGeneratorService, CdrDownloadResponse } from '../../../domain/services/commands/xml-generator.service';

@Injectable()
export class CdrDownloadUseCase {
    constructor(
        private readonly xmlGeneratorService: XmlGeneratorService,
    ) { }

    /**
     * Ejecuta la descarga del CDR de SUNAT
     * @param request - Request con el invoiceId
     * @returns Datos del CDR para descarga
     */
    async execute(request: XmlGeneratorRequestDto): Promise<CdrDownloadResponse> {
        return await this.xmlGeneratorService.getCdrForDownload(request);
    }
}
