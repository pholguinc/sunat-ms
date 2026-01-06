export class SystemConfigEntity {
    constructor(
        public readonly id: string,
        public nameCompany: string | null,
        public logoUrl: string | null,
        public faviconUrl: string | null,
        public companyId: string,
        public branchId: string,
        public createdAt: Date,
        public updatedAt: Date | null,
        public company?: any,
        public branch?: any,
    ) { }
}