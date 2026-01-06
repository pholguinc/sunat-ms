import { RolesEntity } from '../entities/roles.entity';

export class RolesFactory {
  static createFromPrisma(data: any): RolesEntity {
    // Map just the IDs to a simple string array
    const permissions = data.rolePermissions
      ? data.rolePermissions.map((rp: any) => ({
        id: rp.permission.id,
        slug: rp.permission.slug
      }))
      : [];

    return new RolesEntity(
      data.id,
      data.branchId,
      data.name,
      data.description,
      data.isActive,
      data.createdAt,
      data.updatedAt,
      permissions,
    );
  }
}