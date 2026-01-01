export abstract class SunatClientPort {
  abstract sendInvoice(soapContent: string, url: string): Promise<string>;
}
