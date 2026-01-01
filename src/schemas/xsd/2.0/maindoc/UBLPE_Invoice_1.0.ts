// Auto-generated from UBLPE-Invoice-1.0.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:Invoice-2

import { Periodtype, Billingreferencetype, Signaturetype, Supplierpartytype, Customerpartytype, Partytype, Deliverytype, Deliverytermstype, Paymentmeanstype, Paymenttermstype, Paymenttype, Allowancechargetype, Exchangeratetype, Taxtotaltype, Monetarytotaltype, Invoicelinetype } from "../common/UBL_CommonAggregateComponents_2.0";
import { Ublversionidtype, Customizationidtype, Profileidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Invoicetypecodetype, Notetype, Taxpointdatetype, Documentcurrencycodetype, Taxcurrencycodetype, Pricingcurrencycodetype, Paymentcurrencycodetype, Paymentalternativecurrencycodetype, Accountingcostcodetype, Accountingcosttype, Linecountnumerictype, Expirydatetype } from "../common/UBL_CommonBasicComponents_2.0";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.0";
import { Orderreferencetype, Documentreferencetype } from "../common/UBLPE_SunatAggregateComponents_1.0";

export interface Invoicetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  invoicetypecode?: Invoicetypecodetype;
  note?: Notetype[];
  taxpointdate?: Taxpointdatetype;
  documentcurrencycode?: Documentcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  paymentcurrencycode?: Paymentcurrencycodetype;
  paymentalternativecurrencycode?: Paymentalternativecurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  expirydate?: Expirydatetype;
  invoiceperiod?: Periodtype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  prepaidpayment?: Paymenttype[];
  allowancecharge?: Allowancechargetype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal: Monetarytotaltype;
  invoiceline: Invoicelinetype[];
}


export class InvoicetypeClass implements Invoicetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  invoicetypecode?: Invoicetypecodetype;
  note?: Notetype[];
  taxpointdate?: Taxpointdatetype;
  documentcurrencycode?: Documentcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  paymentcurrencycode?: Paymentcurrencycodetype;
  paymentalternativecurrencycode?: Paymentalternativecurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  expirydate?: Expirydatetype;
  invoiceperiod?: Periodtype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  prepaidpayment?: Paymenttype[];
  allowancecharge?: Allowancechargetype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal: Monetarytotaltype;
  invoiceline: Invoicelinetype[];

  constructor(data: Partial<Invoicetype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.invoicetypecode = data.invoicetypecode;
    this.note = data.note;
    this.taxpointdate = data.taxpointdate;
    this.documentcurrencycode = data.documentcurrencycode;
    this.taxcurrencycode = data.taxcurrencycode;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.paymentcurrencycode = data.paymentcurrencycode;
    this.paymentalternativecurrencycode = data.paymentalternativecurrencycode;
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.linecountnumeric = data.linecountnumeric;
    this.expirydate = data.expirydate;
    this.invoiceperiod = data.invoiceperiod;
    this.orderreference = data.orderreference;
    this.billingreference = data.billingreference;
    this.despatchdocumentreference = data.despatchdocumentreference;
    this.receiptdocumentreference = data.receiptdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
    this.contractdocumentreference = data.contractdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.accountingcustomerparty = data.accountingcustomerparty ?? {} as Customerpartytype;
    this.payeeparty = data.payeeparty;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.taxrepresentativeparty = data.taxrepresentativeparty;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.paymentmeans = data.paymentmeans;
    this.paymentterms = data.paymentterms;
    this.prepaidpayment = data.prepaidpayment;
    this.allowancecharge = data.allowancecharge;
    this.taxexchangerate = data.taxexchangerate;
    this.pricingexchangerate = data.pricingexchangerate;
    this.paymentexchangerate = data.paymentexchangerate;
    this.paymentalternativeexchangerate = data.paymentalternativeexchangerate;
    this.taxtotal = data.taxtotal;
    this.legalmonetarytotal = data.legalmonetarytotal ?? {} as Monetarytotaltype;
    this.invoiceline = data.invoiceline ?? [];
  }

  toJSON(): Invoicetype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      id: this.id,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      invoicetypecode: this.invoicetypecode,
      note: this.note,
      taxpointdate: this.taxpointdate,
      documentcurrencycode: this.documentcurrencycode,
      taxcurrencycode: this.taxcurrencycode,
      pricingcurrencycode: this.pricingcurrencycode,
      paymentcurrencycode: this.paymentcurrencycode,
      paymentalternativecurrencycode: this.paymentalternativecurrencycode,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      linecountnumeric: this.linecountnumeric,
      expirydate: this.expirydate,
      invoiceperiod: this.invoiceperiod,
      orderreference: this.orderreference,
      billingreference: this.billingreference,
      despatchdocumentreference: this.despatchdocumentreference,
      receiptdocumentreference: this.receiptdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
      contractdocumentreference: this.contractdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      accountingsupplierparty: this.accountingsupplierparty,
      accountingcustomerparty: this.accountingcustomerparty,
      payeeparty: this.payeeparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      taxrepresentativeparty: this.taxrepresentativeparty,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      paymentmeans: this.paymentmeans,
      paymentterms: this.paymentterms,
      prepaidpayment: this.prepaidpayment,
      allowancecharge: this.allowancecharge,
      taxexchangerate: this.taxexchangerate,
      pricingexchangerate: this.pricingexchangerate,
      paymentexchangerate: this.paymentexchangerate,
      paymentalternativeexchangerate: this.paymentalternativeexchangerate,
      taxtotal: this.taxtotal,
      legalmonetarytotal: this.legalmonetarytotal,
      invoiceline: this.invoiceline,
    };
  }

  static fromJSON(json: Invoicetype): InvoicetypeClass {
    return new InvoicetypeClass(json);
  }
}

export interface Invoice {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  invoicetypecode?: Invoicetypecodetype;
  note?: Notetype[];
  taxpointdate?: Taxpointdatetype;
  documentcurrencycode?: Documentcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  paymentcurrencycode?: Paymentcurrencycodetype;
  paymentalternativecurrencycode?: Paymentalternativecurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  expirydate?: Expirydatetype;
  invoiceperiod?: Periodtype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  prepaidpayment?: Paymenttype[];
  allowancecharge?: Allowancechargetype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal: Monetarytotaltype;
  invoiceline: Invoicelinetype[];
}


export class InvoiceClass implements Invoice {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  invoicetypecode?: Invoicetypecodetype;
  note?: Notetype[];
  taxpointdate?: Taxpointdatetype;
  documentcurrencycode?: Documentcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  paymentcurrencycode?: Paymentcurrencycodetype;
  paymentalternativecurrencycode?: Paymentalternativecurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  expirydate?: Expirydatetype;
  invoiceperiod?: Periodtype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  prepaidpayment?: Paymenttype[];
  allowancecharge?: Allowancechargetype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal: Monetarytotaltype;
  invoiceline: Invoicelinetype[];

  constructor(data: Partial<Invoice> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.invoicetypecode = data.invoicetypecode;
    this.note = data.note;
    this.taxpointdate = data.taxpointdate;
    this.documentcurrencycode = data.documentcurrencycode;
    this.taxcurrencycode = data.taxcurrencycode;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.paymentcurrencycode = data.paymentcurrencycode;
    this.paymentalternativecurrencycode = data.paymentalternativecurrencycode;
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.linecountnumeric = data.linecountnumeric;
    this.expirydate = data.expirydate;
    this.invoiceperiod = data.invoiceperiod;
    this.orderreference = data.orderreference;
    this.billingreference = data.billingreference;
    this.despatchdocumentreference = data.despatchdocumentreference;
    this.receiptdocumentreference = data.receiptdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
    this.contractdocumentreference = data.contractdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.accountingcustomerparty = data.accountingcustomerparty ?? {} as Customerpartytype;
    this.payeeparty = data.payeeparty;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.taxrepresentativeparty = data.taxrepresentativeparty;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.paymentmeans = data.paymentmeans;
    this.paymentterms = data.paymentterms;
    this.prepaidpayment = data.prepaidpayment;
    this.allowancecharge = data.allowancecharge;
    this.taxexchangerate = data.taxexchangerate;
    this.pricingexchangerate = data.pricingexchangerate;
    this.paymentexchangerate = data.paymentexchangerate;
    this.paymentalternativeexchangerate = data.paymentalternativeexchangerate;
    this.taxtotal = data.taxtotal;
    this.legalmonetarytotal = data.legalmonetarytotal ?? {} as Monetarytotaltype;
    this.invoiceline = data.invoiceline ?? [];
  }

  toJSON(): Invoice {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      id: this.id,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      invoicetypecode: this.invoicetypecode,
      note: this.note,
      taxpointdate: this.taxpointdate,
      documentcurrencycode: this.documentcurrencycode,
      taxcurrencycode: this.taxcurrencycode,
      pricingcurrencycode: this.pricingcurrencycode,
      paymentcurrencycode: this.paymentcurrencycode,
      paymentalternativecurrencycode: this.paymentalternativecurrencycode,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      linecountnumeric: this.linecountnumeric,
      expirydate: this.expirydate,
      invoiceperiod: this.invoiceperiod,
      orderreference: this.orderreference,
      billingreference: this.billingreference,
      despatchdocumentreference: this.despatchdocumentreference,
      receiptdocumentreference: this.receiptdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
      contractdocumentreference: this.contractdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      accountingsupplierparty: this.accountingsupplierparty,
      accountingcustomerparty: this.accountingcustomerparty,
      payeeparty: this.payeeparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      taxrepresentativeparty: this.taxrepresentativeparty,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      paymentmeans: this.paymentmeans,
      paymentterms: this.paymentterms,
      prepaidpayment: this.prepaidpayment,
      allowancecharge: this.allowancecharge,
      taxexchangerate: this.taxexchangerate,
      pricingexchangerate: this.pricingexchangerate,
      paymentexchangerate: this.paymentexchangerate,
      paymentalternativeexchangerate: this.paymentalternativeexchangerate,
      taxtotal: this.taxtotal,
      legalmonetarytotal: this.legalmonetarytotal,
      invoiceline: this.invoiceline,
    };
  }

  static fromJSON(json: Invoice): InvoiceClass {
    return new InvoiceClass(json);
  }
}
