export class VoidedReasonsEntity {
    id: string;
    codigo: string;
    nombre: string;
    descripcion: string;
    ejemplo: string | null;
    categoria: string;
    requiereJustificacion: boolean;
    activo: boolean;
    orden: number;
    createdAt: Date;
    updatedAt: Date | null;

    constructor(
        id: string,
        codigo: string,
        nombre: string,
        descripcion: string,
        ejemplo: string | null,
        categoria: string,
        requiereJustificacion: boolean,
        activo: boolean,
        orden: number,
        createdAt: Date,
        updatedAt: Date | null,
    ) {
        this.id = id;
        this.codigo = codigo;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.ejemplo = ejemplo;
        this.categoria = categoria;
        this.requiereJustificacion = requiereJustificacion;
        this.activo = activo;
        this.orden = orden;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}