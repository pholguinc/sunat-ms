import { Injectable } from '@nestjs/common';
import { RolesCreateService } from '../../../domain/services/commands/roles-create.service';
import { CreateRoleRequestDto } from '../../dtos/requests/roles-create-request.dto';
import { RolesResponseDto } from '../../../application/dtos/responses/roles-response.dto';
import { IRolesCreate } from '../../../domain/interfaces/roles-create.interface';

@Injectable()
export class RolesCreateUseCase implements IRolesCreate {
  constructor(private readonly service: RolesCreateService) {}
  async execute(request: CreateRoleRequestDto): Promise<RolesResponseDto> {
    await this.service.execute(request);
    return new RolesResponseDto('Rol creado correctamente');
  }
}
