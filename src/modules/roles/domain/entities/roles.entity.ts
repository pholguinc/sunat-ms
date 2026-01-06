export class RolesEntity {
  constructor(
    public readonly id: string,
    public branchId: string,
    public name: string,
    public description: string,
    public isActive: boolean,
    public createdAt: Date,
    public updatedAt: Date | null,
    public permissions?: { id: string; slug: string }[],
  ) { }
}