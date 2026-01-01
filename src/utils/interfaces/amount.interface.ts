export interface IAmount {
    cantidad?: number;
    precio_base: number;
    codigo_de_tributo: number;
    percent: number;
    icbper: number;
    descuento?: number;
}