import { Injectable } from '@nestjs/common';
import { RolesFindAllService } from '../../../domain/services/queries/roles-find-all.service';
import { RolesPaginatedRequestDto } from '../../dtos/requests/roles-paginated-request.dto';
import { RolesPaginatedResponseDto } from '../../dtos/responses/roles-paginated-response.dto';
import { IRolesFindAll } from '../../../domain/interfaces/roles-find-all.interface';

@Injectable()
export class RolesFindAllUseCase implements IRolesFindAll {
  constructor(private readonly service: RolesFindAllService) {}
  async execute(
    dto: RolesPaginatedRequestDto,
  ): Promise<RolesPaginatedResponseDto> {
    return this.service.execute(dto);
  }
}
  