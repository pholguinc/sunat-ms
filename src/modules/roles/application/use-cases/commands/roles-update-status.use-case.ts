import {Injectable } from '@nestjs/common';
import { RolesUpdateStatusService } from '../../../domain/services/commands/roles-update-status.service';
import { UpdateRoleStatusRequestDto } from '../../dtos/requests/update-role-status-request.dto';
import { RolesResponseDto } from '../../dtos/responses/roles-response.dto';
import { IRolesUpdateStatus } from '../../../domain/interfaces/roles-update-status.interface';

@Injectable()
export class RolesUpdateStatusUseCase implements IRolesUpdateStatus {
  constructor(private readonly service: RolesUpdateStatusService) {}
  async execute(
    request: UpdateRoleStatusRequestDto,
  ): Promise<RolesResponseDto> {
    await this.service.execute(request);
    return new RolesResponseDto('Estado actualizado con éxito');
  }
}
