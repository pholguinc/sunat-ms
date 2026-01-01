export class DocumentNumber {
  private constructor(
    public readonly serie: string,
    public readonly correlativo: number,
  ) { }

  static create(serie: string, correlativo: number): DocumentNumber {
    if (!serie || serie.length === 0) {
      throw new Error('La serie no puede estar vacía');
    }
    if (correlativo < 0) {
      throw new Error('El correlativo debe ser mayor a 0');
    }
    return new DocumentNumber(serie, correlativo);
  }

  get fullNumber(): string {
    return `${this.serie}-${this.correlativo.toString().padStart(8, '0')}`;
  }
}
