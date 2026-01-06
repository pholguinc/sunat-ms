import { Injectable, NotFoundException } from '@nestjs/common';
import { RolesRepositoryPort } from '../../../infrastructure/adapters/ports/roles-repository.port';
import { UpdateRoleStatusRequestDto } from '../../../application/dtos/requests/update-role-status-request.dto';
import { IRolesUpdateStatus } from '../../interfaces/roles-update-status.interface';
import { RolesResponseDto } from '../../../application/dtos/responses/roles-response.dto';

@Injectable()
export class RolesUpdateStatusService implements IRolesUpdateStatus {
  constructor(private readonly repository: RolesRepositoryPort) {}

  async execute(
    request: UpdateRoleStatusRequestDto,
  ): Promise<RolesResponseDto> {
    const role = await this.repository.findByOne(request.id);
    if (!role)
      throw new NotFoundException(`El rol con ID "${request.id}" no existe.`);

    await this.repository.updateStatus(request);

    return new RolesResponseDto('Estado actualizado correctamente');
  }
}
