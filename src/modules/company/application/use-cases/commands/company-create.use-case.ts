import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateCompanyRequestDto } from '../../dtos/requests/create-company-request.dto';
import { SearchSunatUseCase } from '../../../../external-services/application/use-cases/queries/search-sunat.use-case';
import { CompanyCreateService } from '../../../domain/services/commands/company-create.service';
import { firstValueFrom } from 'rxjs';
import * as fs from 'fs';
import { CompanyResponseDto } from '../../dtos/responses/company-response.dto';

@Injectable()
export class CompanyCreateUseCase {
    constructor(
        private readonly searchSunatUseCase: SearchSunatUseCase,
        private readonly service: CompanyCreateService,
    ) { }

    async execute(request: CreateCompanyRequestDto, file: Express.Multer.File): Promise<CompanyResponseDto> {
        // 1. Validar RUC en SUNAT
        const sunatResponse = await firstValueFrom(
            this.searchSunatUseCase.execute(request.numeroDocumento)
        );

        // sunatResponse is SearchSunatResponseDto which has ruc
        const receivedDoc = sunatResponse.ruc;

        if (!receivedDoc || receivedDoc !== request.numeroDocumento) {
            throw new HttpException(
                `El número de documento ${request.numeroDocumento} no existe en SUNAT`,
                HttpStatus.BAD_REQUEST,
            );
        }

        // 2. Validar archivo
        if (!file) {
            throw new HttpException('Certificado no recibido', HttpStatus.BAD_REQUEST);
        }

        // 3. Procesar certificado
        const certBuffer = fs.readFileSync(file.path);
        const base64Cert = certBuffer.toString('base64');

        // 4. Crear empresa via Domain Service
        await this.service.execute(request, base64Cert);

        // 5. Cleanup
        try {
            fs.unlinkSync(file.path);
        } catch (e) {
            console.warn('Could not delete temp file', e);
        }

        return new CompanyResponseDto(true, 'Empresa creada y certificado guardado correctamente');
    }
}

