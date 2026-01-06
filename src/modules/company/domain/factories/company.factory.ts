import { CreateCompanyRequestDto } from '../../application/dtos/requests/create-company-request.dto';
import { CompanyEntity } from '../entities/company.entity';
import { encryptPassword } from '../../../../utils/functions.utils';

export class CompanyFactory {
    static createFromRequest(request: CreateCompanyRequestDto, certificadoBase64: string): CompanyEntity {
        const encryptedClave = encryptPassword(request.claveCertificado);

        return new CompanyEntity({
            ...request,
            certificado: certificadoBase64,
            claveCertificado: encryptedClave,
            // Ensure booleans are booleans (if DTO validation didn't catch it, which it should)
            esAgenteRetencion: Boolean(request.esAgenteRetencion),
            esBuenContribuyente: Boolean(request.esBuenContribuyente),
            esProduccion: Boolean(request.esProduccion),
        });
    }

    static createFromPrisma(data: any): CompanyEntity {
        return new CompanyEntity(data);
    }
}
