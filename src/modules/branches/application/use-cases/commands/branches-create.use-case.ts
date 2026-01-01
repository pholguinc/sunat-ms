import { Injectable } from '@nestjs/common';
import { IBranchesCreate } from 'src/modules/branches/domain/interfaces/branches-create.interface';
import { BranchesCreateRequestDto } from '../../dtos/requests/branches-create-request.dto';
import { BranchesResponseDto } from '../../dtos/responses/branches-response.dto';
import { BranchesCreateService } from 'src/modules/branches/domain/services/commands/branches-create.service';
  
@Injectable()
export class BranchesCreateUseCase implements IBranchesCreate {
  constructor(private readonly service: BranchesCreateService) {}

  async execute(
    request: BranchesCreateRequestDto,
  ): Promise<BranchesResponseDto> {
    await this.service.execute(request);
    return new BranchesResponseDto('Sucursal creada correctamente');
  }
}