import { Injectable } from "@nestjs/common";
import { DocumentNumber } from "../../value-objects/document-number.vo";
import { InvoiceLineEntity } from "../../entities/invoice-line.entity";
import { TaxCalculation } from "../../value-objects/tax-calculation.vo";
import { UBLInvoiceFactory } from "../../factories/ubl-invoice.factory";
import { UBLXMLSerializer } from "src/utils/serializers/ublxml.serializer";
import { UBLBillFactory } from "../../factories/ubl-bill.factory";
import { Leyenda } from "../../interfaces/leyenda.interface";
import { PaymentTypeEnum } from "src/utils/enums/invoice.enums";
import { UBLPaymentInstallment } from "../../types/ubl.types";

@Injectable()
export class InvoiceXmlGeneratorService {
  generate(
    documentNumber: DocumentNumber,
    branch: any,
    customer: any,
    items: InvoiceLineEntity[],
    taxRate: number,
    documentType: string,
    operationType: string,
    paymentType?: PaymentTypeEnum,
    paymentInstallments?: UBLPaymentInstallment[],
    leyendas?: Leyenda[],
  ): string {
    const taxCalculation = TaxCalculation.fromItems(items, taxRate);

    let ublInvoice: any;

    if (documentType === '03') {
      ublInvoice = UBLBillFactory.createFromRequest(
        documentNumber,
        taxCalculation,
        branch,
        customer,
        items,
        taxRate,
        leyendas,
      );
    } else {
      ublInvoice = UBLInvoiceFactory.createFromRequest(
        documentNumber,
        taxCalculation,
        branch,
        customer,
        items,
        taxRate,
        operationType,
        paymentType,
        paymentInstallments,
        leyendas,
      );
    }



    const xml = UBLXMLSerializer.toXML(ublInvoice);

    return xml;
  }
}
