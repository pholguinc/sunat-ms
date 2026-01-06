import { ModulesPermissionsEntity } from "../entities/modules-permissions.entity";

export interface IModulesPermissionsFindOne {
  execute(id: string): Promise<ModulesPermissionsEntity>;
}