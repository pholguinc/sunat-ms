export class ModuleInfo {
  constructor(
    public readonly id: string,
    public name: string,
    public isActive: boolean,
  ) { }
}

export class PermissionsEntity {
  public module?: ModuleInfo;

  constructor(
    public readonly id: string,
    public name: string,
    public slug: string,
    public moduleId: string,
    public isActive: boolean,
    public createdAt: Date,
    public updatedAt: Date | null,
    module?: ModuleInfo,
  ) {
    this.module = module;
  }
}