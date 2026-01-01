export interface ISunatSend {
  send(
    invoiceDocumentId: string,
    signedXml: string,
    fileName: string,
  ): Promise<string>;
}
