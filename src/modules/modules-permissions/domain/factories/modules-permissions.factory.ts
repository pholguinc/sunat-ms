import { ModulesPermissionsEntity } from '../entities/modules-permissions.entity';

export class ModulesPermissionsFactory {
  static createFromPrisma(data: any): ModulesPermissionsEntity {
    return new ModulesPermissionsEntity(
      data.id,
      data.name,
      data.isActive,
      data.createdAt,
      data.updatedAt,
    );
  }
}
