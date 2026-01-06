import { ModuleInfo, PermissionsEntity } from '../entities/permissions.entity';

export class PermissionsFactory {
  static createFromPrisma(data: any): PermissionsEntity {
    return new PermissionsEntity(
      data.id,
      data.name,
      data.slug,
      data.moduleId,
      data.isActive,
      data.createdAt,
      data.updatedAt,
    );
  }

  static createFromPrismaWithModule(data: any): PermissionsEntity {
    const moduleInfo = data.module
      ? new ModuleInfo(data.module.id, data.module.name, data.module.isActive)
      : undefined;

    return new PermissionsEntity(
      data.id,
      data.name,
      data.slug,
      data.moduleId,
      data.isActive,
      data.createdAt,
      data.updatedAt,
      moduleInfo,
    );
  }
}
