export class SeriesAllResponseDto {
  id: string;
  serie: string;
  correlative: number;
  isActive: boolean;

  company?: {
    id: string;
    nombreComercial: string;
    razonSocial: string;
    ruc: string;
  };

  branch?: {
    id: string;
    name: string;
    address: string;
    phone: string;
    email: string;
    companyId: string;
    isActive: boolean;
  };

  receiptType?: {
    id: string;
    name: string;
    code: string;
  };
}
