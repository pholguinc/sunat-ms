export interface IInvoiceGenerator {
  execute(request: any): Promise<any>;
}
