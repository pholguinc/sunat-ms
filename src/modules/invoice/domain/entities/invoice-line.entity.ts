export class InvoiceLineEntity {
  constructor(
    public readonly producto: string,
    public readonly cantidad: number,
    public readonly unidad: string = 'NIU',
    public readonly mtoPrecioUnitario: number,
    public readonly codigoProducto: string,
    public readonly tipoIgvCodigo: number,
    public readonly valor_igv: number,

  ) { }
}
