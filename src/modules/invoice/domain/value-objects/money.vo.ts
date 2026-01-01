export class Money {
  private constructor(
    public readonly amount: number,
    public readonly currency: string,
  ) {}

  static create(amount: number, currency: string = 'PEN'): Money {
    if (amount < 0) {
      throw new Error('El monto no puede ser negativo');
    }
    return new Money(Math.round(amount * 100) / 100, currency);
  }

  add(other: Money): Money {
    if (this.currency !== other.currency) {
      throw new Error('No se pueden sumar montos con diferente moneda');
    }
    return Money.create(this.amount + other.amount, this.currency);
  }
}
