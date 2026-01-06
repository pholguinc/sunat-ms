import { VoidedReasonsPaginatedRequestDto } from "src/modules/voided-reasons/application/dtos/requests/voided-reasons-paginated-request.dto";
import { VoidedReasonsEntity } from "src/modules/voided-reasons/domain/entities/voided-reasons.entity";

export interface VoidedReasonsPaginatedResult {
    items: VoidedReasonsEntity[];
    totalItems: number;
    currentPage: number;
    totalPages: number;
}

export abstract class VoidedReasonsRepositoryPort {
    abstract findAll(request: VoidedReasonsPaginatedRequestDto): Promise<VoidedReasonsPaginatedResult>;

    abstract findByName(name: string): Promise<VoidedReasonsEntity | null>;
}