import { SeriesEntity } from "../entities/series.entity";

export class SeriesFactory {
  static createFromPrisma(dto: any): SeriesEntity {
    return new SeriesEntity(
      dto.id,
      dto.branchId,
      dto.receiptTypeId,
      dto.serie,
      dto.correlative,
      dto.isActive,
      dto.createdAt,
      dto.updatedAt,
    );
  }
}