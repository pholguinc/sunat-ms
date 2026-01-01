// Auto-generated from UBL-SelfBilledInvoice-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:SelfBilledInvoice-2

import { Periodtype, Orderreferencetype, Billingreferencetype, Documentreferencetype, Signaturetype, Customerpartytype, Supplierpartytype, Partytype, Deliverytype, Deliverytermstype, Paymentmeanstype, Paymenttermstype, Paymenttype, Allowancechargetype, Exchangeratetype, Taxtotaltype, Monetarytotaltype, Invoicelinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Taxpointdatetype, Invoicetypecodetype, Notetype, Documentcurrencycodetype, Taxcurrencycodetype, Pricingcurrencycodetype, Paymentcurrencycodetype, Paymentalternativecurrencycodetype, Accountingcostcodetype, Accountingcosttype, Linecountnumerictype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Selfbilledinvoicetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  taxpointdate?: Taxpointdatetype;
  invoicetypecode?: Invoicetypecodetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  paymentcurrencycode?: Paymentcurrencycodetype;
  paymentalternativecurrencycode?: Paymentalternativecurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  invoiceperiod?: Periodtype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingcustomerparty: Customerpartytype;
  accountingsupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  payeeparty?: Partytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype;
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


export class SelfbilledinvoicetypeClass implements Selfbilledinvoicetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  taxpointdate?: Taxpointdatetype;
  invoicetypecode?: Invoicetypecodetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  paymentcurrencycode?: Paymentcurrencycodetype;
  paymentalternativecurrencycode?: Paymentalternativecurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  invoiceperiod?: Periodtype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingcustomerparty: Customerpartytype;
  accountingsupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  payeeparty?: Partytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype;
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

  constructor(data: Partial<Selfbilledinvoicetype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.taxpointdate = data.taxpointdate;
    this.invoicetypecode = data.invoicetypecode;
    this.note = data.note;
    this.documentcurrencycode = data.documentcurrencycode;
    this.taxcurrencycode = data.taxcurrencycode;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.paymentcurrencycode = data.paymentcurrencycode;
    this.paymentalternativecurrencycode = data.paymentalternativecurrencycode;
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.linecountnumeric = data.linecountnumeric;
    this.invoiceperiod = data.invoiceperiod;
    this.orderreference = data.orderreference;
    this.billingreference = data.billingreference;
    this.contractdocumentreference = data.contractdocumentreference;
    this.despatchdocumentreference = data.despatchdocumentreference;
    this.receiptdocumentreference = data.receiptdocumentreference;
    this.statementdocumentreference = data.statementdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.accountingcustomerparty = data.accountingcustomerparty ?? {} as Customerpartytype;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.payeeparty = data.payeeparty;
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

  toJSON(): Selfbilledinvoicetype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      taxpointdate: this.taxpointdate,
      invoicetypecode: this.invoicetypecode,
      note: this.note,
      documentcurrencycode: this.documentcurrencycode,
      taxcurrencycode: this.taxcurrencycode,
      pricingcurrencycode: this.pricingcurrencycode,
      paymentcurrencycode: this.paymentcurrencycode,
      paymentalternativecurrencycode: this.paymentalternativecurrencycode,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      linecountnumeric: this.linecountnumeric,
      invoiceperiod: this.invoiceperiod,
      orderreference: this.orderreference,
      billingreference: this.billingreference,
      contractdocumentreference: this.contractdocumentreference,
      despatchdocumentreference: this.despatchdocumentreference,
      receiptdocumentreference: this.receiptdocumentreference,
      statementdocumentreference: this.statementdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      accountingcustomerparty: this.accountingcustomerparty,
      accountingsupplierparty: this.accountingsupplierparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      payeeparty: this.payeeparty,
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

  static fromJSON(json: Selfbilledinvoicetype): SelfbilledinvoicetypeClass {
    return new SelfbilledinvoicetypeClass(json);
  }
}

export interface Selfbilledinvoice {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  taxpointdate?: Taxpointdatetype;
  invoicetypecode?: Invoicetypecodetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  paymentcurrencycode?: Paymentcurrencycodetype;
  paymentalternativecurrencycode?: Paymentalternativecurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  invoiceperiod?: Periodtype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingcustomerparty: Customerpartytype;
  accountingsupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  payeeparty?: Partytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype;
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


export class SelfbilledinvoiceClass implements Selfbilledinvoice {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  taxpointdate?: Taxpointdatetype;
  invoicetypecode?: Invoicetypecodetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  paymentcurrencycode?: Paymentcurrencycodetype;
  paymentalternativecurrencycode?: Paymentalternativecurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  invoiceperiod?: Periodtype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingcustomerparty: Customerpartytype;
  accountingsupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  payeeparty?: Partytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype;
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

  constructor(data: Partial<Selfbilledinvoice> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.taxpointdate = data.taxpointdate;
    this.invoicetypecode = data.invoicetypecode;
    this.note = data.note;
    this.documentcurrencycode = data.documentcurrencycode;
    this.taxcurrencycode = data.taxcurrencycode;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.paymentcurrencycode = data.paymentcurrencycode;
    this.paymentalternativecurrencycode = data.paymentalternativecurrencycode;
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.linecountnumeric = data.linecountnumeric;
    this.invoiceperiod = data.invoiceperiod;
    this.orderreference = data.orderreference;
    this.billingreference = data.billingreference;
    this.contractdocumentreference = data.contractdocumentreference;
    this.despatchdocumentreference = data.despatchdocumentreference;
    this.receiptdocumentreference = data.receiptdocumentreference;
    this.statementdocumentreference = data.statementdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.accountingcustomerparty = data.accountingcustomerparty ?? {} as Customerpartytype;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.payeeparty = data.payeeparty;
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

  toJSON(): Selfbilledinvoice {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      taxpointdate: this.taxpointdate,
      invoicetypecode: this.invoicetypecode,
      note: this.note,
      documentcurrencycode: this.documentcurrencycode,
      taxcurrencycode: this.taxcurrencycode,
      pricingcurrencycode: this.pricingcurrencycode,
      paymentcurrencycode: this.paymentcurrencycode,
      paymentalternativecurrencycode: this.paymentalternativecurrencycode,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      linecountnumeric: this.linecountnumeric,
      invoiceperiod: this.invoiceperiod,
      orderreference: this.orderreference,
      billingreference: this.billingreference,
      contractdocumentreference: this.contractdocumentreference,
      despatchdocumentreference: this.despatchdocumentreference,
      receiptdocumentreference: this.receiptdocumentreference,
      statementdocumentreference: this.statementdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      accountingcustomerparty: this.accountingcustomerparty,
      accountingsupplierparty: this.accountingsupplierparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      payeeparty: this.payeeparty,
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

  static fromJSON(json: Selfbilledinvoice): SelfbilledinvoiceClass {
    return new SelfbilledinvoiceClass(json);
  }
}
