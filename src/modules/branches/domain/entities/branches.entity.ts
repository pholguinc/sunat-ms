export class BranchesEntity {
  constructor(
    public readonly id: string,
    public name: string,
    public address: string,
    public phone: string,
    public email: string,
    public companyId: string,
    public isActive: boolean,
    public createdAt: Date,
    public updatedAt: Date | null,
  ) {}
}