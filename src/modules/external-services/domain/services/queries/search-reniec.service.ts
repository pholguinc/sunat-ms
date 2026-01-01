import { Injectable, BadRequestException } from '@nestjs/common';
import { ExternalServicesRepositoryPort } from '../../interfaces/external-services-repository.port';
import { Observable } from 'rxjs';
import { ReniecPersonEntity } from '../../entities/reniec-person.entity';

@Injectable()
export class SearchReniecService {
    constructor(private readonly repository: ExternalServicesRepositoryPort) { }

    execute(dni: string): Observable<ReniecPersonEntity> {
        if (!dni) {
            throw new BadRequestException('El DNI es requerido');
        }
        return this.repository.getDataReniec(dni);
    }
}
