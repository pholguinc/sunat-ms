import { SeriesCreateRequestDto } from "src/modules/series/application/dtos/requests/series-create-request.dto";
import { SeriesEntity } from "src/modules/series/domain/entities/series.entity";
export interface FindAllOptions {
  skip: number;
  take: number;
  search?: string;
  receiptTypeId?: string;
  branchId?: string;
  isActive?: boolean;
  companyId?: string;
}

export abstract class SeriesRepositoryPort {
  abstract create(data: SeriesCreateRequestDto): Promise<SeriesEntity>;
  abstract findBySerieAndDocumentType(
    serie: string,
    receiptTypeId: string,
  ): Promise<SeriesEntity | null>;

  abstract findBySerieAndDocumentTypeAndBranch(
    serie: string,
    receiptTypeId: string,
    branchId: string,
  ): Promise<SeriesEntity | null>;

  abstract findAll(options: FindAllOptions): Promise<[SeriesEntity[], number]>;

}