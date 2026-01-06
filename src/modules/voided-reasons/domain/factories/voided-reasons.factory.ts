import { VoidedReasonsEntity } from "../entities/voided-reasons.entity";

export class VoidedReasonsFactory {
    static createFromPrisma(data: VoidedReasonsEntity): VoidedReasonsEntity {
        return new VoidedReasonsEntity(
            data.id,
            data.codigo,
            data.nombre,
            data.descripcion,
            data.ejemplo,
            data.categoria,
            data.requiereJustificacion,
            data.activo,
            data.orden,
            data.createdAt,
            data.updatedAt,
        );
    }
}