import { PermissionsEntity } from "../entities/permissions.entity";

export interface IPermissionFindOne {
  execute(id: string): Promise<PermissionsEntity>;
}