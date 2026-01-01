export class SeriesEntity {
    constructor(
        public id: string,
        public branchId: string,
        public receiptTypeId: string,
        public serie: string,
        public correlative: number,
        public isActive: boolean,
        public createdAt: Date,
        public updatedAt?: Date | null,
    ) { }
}