import { Injectable } from '@nestjs/common';
import { RolesUpdateService } from '../../../domain/services/commands/roles-update.service';
import { UpdateRoleRequestDto } from '../../dtos/requests/roles-updated-request.dto';
import { IRolesUpdate } from '../../../domain/interfaces/roles-update.interface';
import { RolesResponseDto } from '../../dtos/responses/roles-response.dto';

@Injectable()
export class RolesUpdateUseCase implements IRolesUpdate {
  constructor(private readonly service: RolesUpdateService) {}
  async execute(
    id: string,
    request: UpdateRoleRequestDto,
  ): Promise<RolesResponseDto> {
    await this.service.execute(id, request);
    return new RolesResponseDto('Rol actualizado correctamente');
  }
}
