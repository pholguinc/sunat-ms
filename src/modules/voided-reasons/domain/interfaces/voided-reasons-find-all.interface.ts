import { VoidedReasonsPaginatedRequestDto } from "../../application/dtos/requests/voided-reasons-paginated-request.dto";
import { VoidedReasonsEntity } from "../entities/voided-reasons.entity";

export interface VoidedReasonsFindAllInterface {
    execute(request: VoidedReasonsPaginatedRequestDto): Promise<VoidedReasonsEntity>;
}