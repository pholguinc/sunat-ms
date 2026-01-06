export class SeriesEntity {
    constructor(
        public id: string,
        public serie: string,
        public correlative: number,
        public isActive: boolean,
        public createdAt: Date,
        public updatedAt?: Date | null,
        public company?: {
            id: string;
            nombreComercial: string;
            razonSocial: string;
            ruc: string;
        },
        public branch?: {
            id: string;
            name: string;
            address: string;
            phone: string;
            email: string;
            companyId: string;
            isActive: boolean;
        },
        public receiptType?: {
            id: string;
            name: string;
            code: string;
        }
    ) { }
}