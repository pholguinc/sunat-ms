import { Injectable } from '@nestjs/common';
import { PermissionPaginatedRequestDto } from '../../dtos/requests/permission-paginated-request.dto';
import { PermissionGroupedResponseDto } from '../../dtos/responses/permission-grouped-response.dto';
import { PermissionsFindAllService } from 'src/modules/permissions/domain/services/queries/permissions-find-all.service';

@Injectable()
export class PermissionsFindAllUseCase {
  constructor(private readonly service: PermissionsFindAllService) { }

  async execute(dto: PermissionPaginatedRequestDto): Promise<PermissionGroupedResponseDto> {
    return this.service.execute(dto);
  }
}
