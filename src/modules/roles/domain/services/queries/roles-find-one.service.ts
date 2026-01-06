import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { RolesRepositoryPort } from '../../../infrastructure/adapters/ports/roles-repository.port';
import { RolesEntity } from '../../entities/roles.entity';

@Injectable()
export class RolesFindOneService {
  constructor(private readonly repository: RolesRepositoryPort) { }
  async execute(id: string): Promise<RolesEntity> {
    const role = await this.repository.findByOne(id);

    if (!role) {
      throw new NotFoundException(`El rol con id "${id}" no existe.`);
    }

    if (!role.branchId) { // Check branchId instead of locationId
      throw new BadRequestException(
        `El rol "${role.name}" no tiene una sucursal asociada.`,
      );
    }

    // We might not want to block finding inactive roles, just return them. 
    // If business rule says inactive roles can't be found, keep this.
    // user didn't complain about this, but about locationId.

    return role;
  }
}
