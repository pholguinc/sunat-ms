import { SeriesEntity } from "../entities/series.entity";

export class SeriesFactory {
  static createFromPrisma(dto: any): SeriesEntity {
    return new SeriesEntity(
      dto.id,
      dto.serie,
      dto.correlative,
      dto.isActive,
      dto.createdAt,
      dto.updatedAt,
      dto.branch?.company ? {
        id: dto.branch.company.id,
        nombreComercial: dto.branch.company.nombreComercial,
        razonSocial: dto.branch.company.razonSocial,
        ruc: dto.branch.company.numeroDocumento,
      } : undefined,
      dto.branch ? {
        id: dto.branch.id,
        name: dto.branch.name,
        address: dto.branch.address,
        phone: dto.branch.phone,
        email: dto.branch.email,
        companyId: dto.branch.companyId,
        isActive: dto.branch.isActive,
      } : undefined,
      dto.receiptType ? {
        id: dto.receiptType.id,
        name: dto.receiptType.name,
        code: dto.receiptType.code,
      } : undefined,
    );
  }
}