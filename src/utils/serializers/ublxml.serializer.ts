import { Invoicetype } from 'src/schemas/xsd/2.1/maindoc/UBL_Invoice_2.1';
import { Creditnotetype } from 'src/schemas/xsd/2.1/maindoc/UBL_CreditNote_2.1';
import { create } from 'xmlbuilder2';

type XMLBuilder = ReturnType<typeof create>;

export class UBLXMLSerializer {
  private static readonly NAMESPACES = {
    invoice: 'urn:oasis:names:specification:ubl:schema:xsd:Invoice-2',
    cac: 'urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2',
    cbc: 'urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2',
    ext: 'urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2',
    xsi: 'http://www.w3.org/2001/XMLSchema-instance',
  };

  /**
   * Convierte un objeto Invoice a string XML
   */
  static toXML(invoice: Invoicetype): string {
    const root: XMLBuilder = create({ version: '1.0', encoding: 'UTF-8' }).ele(
      'Invoice',
      {
        xmlns: this.NAMESPACES.invoice,
        'xmlns:cac': this.NAMESPACES.cac,
        'xmlns:cbc': this.NAMESPACES.cbc,
        'xmlns:ext': this.NAMESPACES.ext,
        'xmlns:xsi': this.NAMESPACES.xsi,
      },
    );

    // Extensiones
    if (invoice.ublextensions)
      this.appendExtensions(root, invoice.ublextensions);

    // Elementos básicos
    this.appendBasicElement(root, 'cbc:UBLVersionID', invoice.ublversionid);
    this.appendBasicElement(
      root,
      'cbc:CustomizationID',
      invoice.customizationid,
    );
    this.appendBasicElement(root, 'cbc:ProfileID', invoice.profileid);
    this.appendBasicElement(
      root,
      'cbc:ProfileExecutionID',
      invoice.profileexecutionid,
    );
    this.appendBasicElement(root, 'cbc:ID', invoice.id, false);
    this.appendBasicElement(root, 'cbc:CopyIndicator', invoice.copyindicator);
    this.appendBasicElement(root, 'cbc:UUID', invoice.uuid);
    this.appendBasicElement(root, 'cbc:IssueDate', invoice.issuedate, false);
    this.appendBasicElement(root, 'cbc:IssueTime', invoice.issuetime, false);
    this.appendBasicElement(root, 'cbc:DueDate', invoice.duedate, false);
    this.appendBasicElement(
      root,
      'cbc:InvoiceTypeCode',
      invoice.invoicetypecode,
      false,
    );

    if (invoice.note)
      invoice.note.forEach((note) =>
        this.appendBasicElement(root, 'cbc:Note', note),
      );

    this.appendBasicElement(root, 'cbc:TaxPointDate', invoice.taxpointdate);
    this.appendBasicElement(
      root,
      'cbc:DocumentCurrencyCode',
      invoice.documentcurrencycode,
    );
    this.appendBasicElement(
      root,
      'cbc:TaxCurrencyCode',
      invoice.taxcurrencycode,
    );
    this.appendBasicElement(
      root,
      'cbc:PricingCurrencyCode',
      invoice.pricingcurrencycode,
    );
    this.appendBasicElement(
      root,
      'cbc:PaymentCurrencyCode',
      invoice.paymentcurrencycode,
    );
    this.appendBasicElement(
      root,
      'cbc:PaymentAlternativeCurrencyCode',
      invoice.paymentalternativecurrencycode,
    );
    this.appendBasicElement(
      root,
      'cbc:AccountingCostCode',
      invoice.accountingcostcode,
    );
    this.appendBasicElement(root, 'cbc:AccountingCost', invoice.accountingcost);
    this.appendBasicElement(
      root,
      'cbc:LineCountNumeric',
      invoice.linecountnumeric,
      false,
    );

    if (invoice.signature) {
      invoice.signature.forEach((sig) =>
        this.appendComplexElement(root, 'cac:Signature', sig),
      );
    }
    this.appendBasicElement(root, 'cbc:BuyerReference', invoice.buyerreference);

    // Elementos complejos
    if (invoice.invoiceperiod)
      invoice.invoiceperiod.forEach((period) =>
        this.appendComplexElement(root, 'cac:InvoicePeriod', period),
      );

    this.appendComplexElement(
      root,
      'cac:OrderReference',
      invoice.orderreference,
    );

    if (invoice.billingreference)
      invoice.billingreference.forEach((ref) =>
        this.appendComplexElement(root, 'cac:BillingReference', ref),
      );

    this.appendDocumentReferences(
      root,
      'cac:DespatchDocumentReference',
      invoice.despatchdocumentreference,
    );
    this.appendDocumentReferences(
      root,
      'cac:ReceiptDocumentReference',
      invoice.receiptdocumentreference,
    );
    this.appendDocumentReferences(
      root,
      'cac:StatementDocumentReference',
      invoice.statementdocumentreference,
    );
    this.appendDocumentReferences(
      root,
      'cac:OriginatorDocumentReference',
      invoice.originatordocumentreference,
    );
    this.appendDocumentReferences(
      root,
      'cac:ContractDocumentReference',
      invoice.contractdocumentreference,
    );
    this.appendDocumentReferences(
      root,
      'cac:AdditionalDocumentReference',
      invoice.additionaldocumentreference,
    );

    this.appendComplexElement(
      root,
      'cac:AccountingSupplierParty',
      invoice.accountingsupplierparty,
      true,
    );
    this.appendComplexElement(
      root,
      'cac:AccountingCustomerParty',
      invoice.accountingcustomerparty,
      true,
    );

    this.appendComplexElement(root, 'cac:PayeeParty', invoice.payeeparty);
    this.appendComplexElement(
      root,
      'cac:BuyerCustomerParty',
      invoice.buyercustomerparty,
    );
    this.appendComplexElement(
      root,
      'cac:SellerSupplierParty',
      invoice.sellersupplierparty,
    );
    this.appendComplexElement(
      root,
      'cac:TaxRepresentativeParty',
      invoice.taxrepresentativeparty,
    );

    if (invoice.delivery)
      invoice.delivery.forEach((del) =>
        this.appendComplexElement(root, 'cac:Delivery', del),
      );

    this.appendComplexElement(root, 'cac:DeliveryTerms', invoice.deliveryterms);

    if (invoice.paymentmeans)
      invoice.paymentmeans.forEach((pm) =>
        this.appendComplexElement(root, 'cac:PaymentMeans', pm),
      );
    if (invoice.paymentterms)
      invoice.paymentterms.forEach((pt) =>
        this.appendComplexElement(root, 'cac:PaymentTerms', pt),
      );
    if (invoice.prepaidpayment)
      invoice.prepaidpayment.forEach((pp) =>
        this.appendComplexElement(root, 'cac:PrepaidPayment', pp),
      );
    if (invoice.allowancecharge)
      invoice.allowancecharge.forEach((ac) =>
        this.appendComplexElement(root, 'cac:AllowanceCharge', ac),
      );

    this.appendComplexElement(
      root,
      'cac:TaxExchangeRate',
      invoice.taxexchangerate,
    );
    this.appendComplexElement(
      root,
      'cac:PricingExchangeRate',
      invoice.pricingexchangerate,
    );
    this.appendComplexElement(
      root,
      'cac:PaymentExchangeRate',
      invoice.paymentexchangerate,
    );
    this.appendComplexElement(
      root,
      'cac:PaymentAlternativeExchangeRate',
      invoice.paymentalternativeexchangerate,
    );

    if (invoice.taxtotal)
      invoice.taxtotal.forEach((tt) =>
        this.appendComplexElement(root, 'cac:TaxTotal', tt),
      );
    if (invoice.withholdingtaxtotal)
      invoice.withholdingtaxtotal.forEach((wtt) =>
        this.appendComplexElement(root, 'cac:WithholdingTaxTotal', wtt),
      );

    this.appendComplexElement(
      root,
      'cac:LegalMonetaryTotal',
      invoice.legalmonetarytotal,
      true,
    );

    if (invoice.invoiceline)
      invoice.invoiceline.forEach((line) =>
        this.appendComplexElement(root, 'cac:InvoiceLine', line),
      );

    return root.end({ prettyPrint: true });
  }

  static toCreditNoteXML(creditNote: any): string {
    const root: XMLBuilder = create({ version: '1.0', encoding: 'UTF-8' }).ele(
      'CreditNote',
      {
        xmlns: 'urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2',
        'xmlns:cac': this.NAMESPACES.cac,
        'xmlns:cbc': this.NAMESPACES.cbc,
        'xmlns:ext': this.NAMESPACES.ext,
        'xmlns:xsi': this.NAMESPACES.xsi,
      },
    );

    // Extensiones
    if (creditNote.UBLExtensions)
      this.appendExtensions(root, creditNote.UBLExtensions);

    // Elementos básicos
    this.appendBasicElement(root, 'cbc:UBLVersionID', creditNote.UBLVersionID);
    this.appendBasicElement(root, 'cbc:CustomizationID', creditNote.CustomizationID);
    this.appendBasicElement(root, 'cbc:ProfileID', creditNote.ProfileID);
    this.appendBasicElement(root, 'cbc:ID', creditNote.ID, false);
    this.appendBasicElement(root, 'cbc:IssueDate', creditNote.IssueDate, false);
    this.appendBasicElement(root, 'cbc:IssueTime', creditNote.IssueTime, false);
    this.appendBasicElement(root, 'cbc:DocumentCurrencyCode', creditNote.DocumentCurrencyCode);

    // Discrepancy Response
    if (creditNote.DiscrepancyResponse) {
      creditNote.DiscrepancyResponse.forEach(dr =>
        this.appendComplexElement(root, 'cac:DiscrepancyResponse', dr)
      );
    }

    // Billing Reference
    if (creditNote.BillingReference) {
      creditNote.BillingReference.forEach(br =>
        this.appendComplexElement(root, 'cac:BillingReference', br)
      );
    }

    // Signatures
    if (creditNote.Signature) {
      creditNote.Signature.forEach((sig) =>
        this.appendComplexElement(root, 'cac:Signature', sig),
      );
    }

    // Supplier & Customer
    this.appendComplexElement(root, 'cac:AccountingSupplierParty', creditNote.AccountingSupplierParty, true);
    this.appendComplexElement(root, 'cac:AccountingCustomerParty', creditNote.AccountingCustomerParty, true);

    // Totals
    if (creditNote.TaxTotal) {
      creditNote.TaxTotal.forEach(tt => this.appendComplexElement(root, 'cac:TaxTotal', tt));
    }

    this.appendComplexElement(root, 'cac:LegalMonetaryTotal', creditNote.LegalMonetaryTotal, true);

    // Lines
    if (creditNote.CreditNoteLine) {
      creditNote.CreditNoteLine.forEach(line =>
        this.appendComplexElement(root, 'cac:CreditNoteLine', line)
      );
    }

    return root.end({ prettyPrint: true });
  }

  static toDebitNoteXML(debitNote: any): string {
    const root: XMLBuilder = create({ version: '1.0', encoding: 'UTF-8' }).ele(
      'DebitNote',
      {
        xmlns: 'urn:oasis:names:specification:ubl:schema:xsd:DebitNote-2',
        'xmlns:cac': this.NAMESPACES.cac,
        'xmlns:cbc': this.NAMESPACES.cbc,
        'xmlns:ext': this.NAMESPACES.ext,
        'xmlns:xsi': this.NAMESPACES.xsi,
      },
    );

    // Extensiones
    if (debitNote.UBLExtensions)
      this.appendExtensions(root, debitNote.UBLExtensions);

    // Elementos básicos
    this.appendBasicElement(root, 'cbc:UBLVersionID', debitNote.UBLVersionID);
    this.appendBasicElement(root, 'cbc:CustomizationID', debitNote.CustomizationID);
    this.appendBasicElement(root, 'cbc:ID', debitNote.ID, false);
    this.appendBasicElement(root, 'cbc:IssueDate', debitNote.IssueDate, false);
    this.appendBasicElement(root, 'cbc:IssueTime', debitNote.IssueTime, false);

    // Note (leyendas)
    if (debitNote.note) {
      debitNote.note.forEach(n => this.appendBasicElement(root, 'cbc:Note', n));
    }

    this.appendBasicElement(root, 'cbc:DocumentCurrencyCode', debitNote.DocumentCurrencyCode);

    // Discrepancy Response
    if (debitNote.DiscrepancyResponse) {
      debitNote.DiscrepancyResponse.forEach(dr =>
        this.appendComplexElement(root, 'cac:DiscrepancyResponse', dr)
      );
    }

    // Billing Reference
    if (debitNote.BillingReference) {
      debitNote.BillingReference.forEach(br =>
        this.appendComplexElement(root, 'cac:BillingReference', br)
      );
    }

    // Signatures
    if (debitNote.Signature) {
      debitNote.Signature.forEach((sig) =>
        this.appendComplexElement(root, 'cac:Signature', sig),
      );
    }

    // Supplier & Customer
    this.appendComplexElement(root, 'cac:AccountingSupplierParty', debitNote.AccountingSupplierParty, true);
    this.appendComplexElement(root, 'cac:AccountingCustomerParty', debitNote.AccountingCustomerParty, true);

    // Totals
    if (debitNote.TaxTotal) {
      debitNote.TaxTotal.forEach(tt => this.appendComplexElement(root, 'cac:TaxTotal', tt));
    }

    this.appendComplexElement(root, 'cac:RequestedMonetaryTotal', debitNote.RequestedMonetaryTotal, true);

    // Lines
    if (debitNote.DebitNoteLine) {
      debitNote.DebitNoteLine.forEach(line =>
        this.appendComplexElement(root, 'cac:DebitNoteLine', line)
      );
    }

    return root.end({ prettyPrint: true });
  }

  private static appendExtensions(parent: XMLBuilder, extensions: any): void {
    const extEl = parent.ele('ext:UBLExtensions');
    const extList = extensions.ublextension || extensions.UBLExtension;
    if (extList?.length) {
      extList.forEach((ext: any) => {
        const extItem = extEl.ele('ext:UBLExtension');
        if (ext.id || ext.ID) this.appendBasicElement(extItem, 'cbc:ID', ext.id || ext.ID);
        if (ext.name || ext.Name) this.appendBasicElement(extItem, 'cbc:Name', ext.name || ext.Name);
        if (ext.extensioncontent || ext.ExtensionContent) extItem.ele('ext:ExtensionContent');
      });
    }
  }

  private static appendBasicElement(
    parent: XMLBuilder,
    tagName: string,
    value: any,
    includeValueAsAttribute = false,
  ) {
    if (!value) return;

    const el = parent.ele(tagName);

    // 🔹 Etiquetas que deben escribir el valor como texto, no atributo
    const forceTextTags = ['cbc:PaymentMeansID', 'cbc:ID', 'cbc:Note'];
    const shouldForceText = forceTextTags.includes(tagName);

    if (typeof value === 'object') {
      const keys = Object.keys(value);

      // Si solo tiene "value"
      if (keys.length === 1 && keys[0] === 'value') {
        el.txt(String(value.value));
        return;
      }

      // Si tiene "value" y otros atributos
      if ('value' in value) {
        if (shouldForceText || !includeValueAsAttribute) {
          el.txt(String(value.value));
        } else {
          el.att('value', String(value.value));
        }
      }

      // Agregar atributos adicionales
      Object.entries(value).forEach(([k, v]) => {
        if (v === undefined || v === null) return;
        if (k === 'value') return;
        el.att(k, String(v));
      });
    } else {
      el.txt(String(value));
    }
  }

  // appendComplexElement: conservar prefijo 'cac:' en todos los elementos
  private static appendComplexElement(
    parent: XMLBuilder,
    tagName: string,
    value: any,
    required = false,
  ) {
    if (!value) {
      if (required) console.warn(`Required element ${tagName} is missing`);
      return;
    }
    const el = parent.ele(tagName);
    this.appendObjectProperties(el, value);
  }

  private static appendDocumentReferences(
    parent: XMLBuilder,
    tagName: string,
    refs?: any[],
  ) {
    if (!refs) return;
    refs.forEach((ref) => this.appendComplexElement(parent, tagName, ref));
  }

  private static appendObjectProperties(parent: XMLBuilder, obj: any) {
    if (!obj || typeof obj !== 'object') return;

    Object.entries(obj).forEach(([key, value]) => {
      if (value === undefined || value === null) return;

      const isBasic = this.isBasicComponent(key);

      if (Array.isArray(value)) {
        value.forEach((item) => {
          if (item && typeof item === 'object') {
            // ⚡ Caso: objeto con value + atributos
            if ('value' in item) {
              const el = parent.ele(`cbc:${this.pascalCase(key)}`);
              Object.entries(item).forEach(([k, v]) => {
                if (k === 'value') el.txt(String(v));
                else if (v !== undefined && v !== null) el.att(k, String(v));
              });
            } else {
              this.appendComplexElement(
                parent,
                `cac:${this.pascalCase(key)}`,
                item,
              );
            }
          } else {
            this.appendBasicElement(
              parent,
              `cbc:${this.pascalCase(key)}`,
              item,
            );
          }
        });
      } else if (typeof value === 'object') {
        if ('value' in value) {
          const el = parent.ele(`cbc:${this.pascalCase(key)}`);
          Object.entries(value).forEach(([k, v]) => {
            if (k === 'value') el.txt(String(v));
            else if (v !== undefined && v !== null) el.att(k, String(v));
          });
        } else {
          this.appendComplexElement(
            parent,
            `cac:${this.pascalCase(key)}`,
            value,
          );
        }
      } else {
        this.appendBasicElement(parent, `cbc:${this.pascalCase(key)}`, value);
      }
    });
  }

  private static isBasicComponent(name: string): boolean {
    const basicTypes = [
      'id',
      'uuid',
      'issuedate',
      'issuetime',
      'duedate',
      'note',
      'documentcurrencycode',
      'taxcurrencycode',
      'linecountnumeric',
      'ublversionid',
      'customizationid',
      'profileid',
      'name',
      'value',
    ];
    return basicTypes.includes(name.toLowerCase());
  }

  // Mapeo de nombres que necesitan conversión especial a Pascal Case correcto
  private static readonly SPECIAL_NAMES: Record<string, string> = {
    paymentduedate: 'PaymentDueDate',
    paymentmeansid: 'PaymentMeansID',
    paymentmeansidtype: 'PaymentMeansID',
    // Credit Note Specifics
    referenceid: 'ReferenceID',
    responsecode: 'ResponseCode',
    billingreference: 'BillingReference',
    invoicedocumentreference: 'InvoiceDocumentReference',
    documenttypecode: 'DocumentTypeCode',
    pricingreference: 'PricingReference',
    alternativeconditionprice: 'AlternativeConditionPrice',
    originalitempricereference: 'OriginalItemPriceReference',
    creditedquantity: 'CreditedQuantity',
    lineextensionamount: 'LineExtensionAmount',
    taxtotal: 'TaxTotal',
    taxsubtotal: 'TaxSubtotal',
    taxcategory: 'TaxCategory',
    taxscheme: 'TaxScheme',
    taxamount: 'TaxAmount',
    taxableamount: 'TaxableAmount',
    taxtypecode: 'TaxTypeCode',
    taxexemptionreasoncode: 'TaxExemptionReasonCode',
    price: 'Price',
    priceamount: 'PriceAmount',
    pricetypecode: 'PriceTypeCode',
    sellersitemidentification: 'SellersItemIdentification',
    item: 'Item',
    description: 'Description',
    // Debit Note Specifics
    debitedquantity: 'DebitedQuantity',
    requestedmonetarytotal: 'RequestedMonetaryTotal',
    payableamount: 'PayableAmount',
  };

  private static pascalCase(str: string): string {
    // Primero buscar en mapeo especial
    const specialName = this.SPECIAL_NAMES[str.toLowerCase()];
    if (specialName) return specialName;

    // Caso por defecto: solo capitalizar primera letra
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
}
