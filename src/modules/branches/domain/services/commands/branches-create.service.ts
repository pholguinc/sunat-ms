import { BadRequestException, Injectable } from '@nestjs/common';
import { BranchesCreateRequestDto } from 'src/modules/branches/application/dtos/requests/branches-create-request.dto';
import { BranchesRepositoryPort } from 'src/modules/branches/infrastructure/adapters/ports/branches-repository.port';
import { BranchesEntity } from '../../entities/branches.entity';
  
@Injectable()
export class BranchesCreateService {
  constructor(private readonly repository: BranchesRepositoryPort) {}

  async execute(request: BranchesCreateRequestDto): Promise<BranchesEntity> {
    const existing = await this.repository.findByName(request.name);
    if (existing)
      throw new BadRequestException(`La sucursal "${request.name}" ya existe.`);

    const newLocation = await this.repository.create({
      ...request,
      isActive: request.isActive ?? true,
    });

    return newLocation;
  }
}