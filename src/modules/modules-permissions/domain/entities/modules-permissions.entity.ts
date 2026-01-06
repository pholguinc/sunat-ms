export class ModulesPermissionsEntity {
    constructor(
        public readonly id: string,
        public name: string,
        public isActive: boolean,
        public createdAt: Date,
        public updatedAt: Date | null,
    ) {}
}