import { InvoiceLineEntity } from "../entities/invoice-line.entity";
import { Money } from "./money.vo";

export class TaxCalculation {
  constructor(
    public readonly subtotal: Money,
    public readonly tax: Money,
    public readonly total: Money,
  ) { }

  static fromItems(
    items: InvoiceLineEntity[],
    taxRate: number = 18,
  ): TaxCalculation {
    let subtotalAmount = 0;

    items.forEach((item) => {
      const precioUnitario = item.mtoPrecioUnitario;
      const precioSinIGV = precioUnitario / (1 + taxRate / 100);
      subtotalAmount += precioSinIGV * item.cantidad;
    });

    const subtotal = Money.create(subtotalAmount);
    const tax = Money.create(subtotalAmount * (taxRate / 100));
    const total = Money.create(subtotalAmount + tax.amount);

    return new TaxCalculation(subtotal, tax, total);
  }
}
