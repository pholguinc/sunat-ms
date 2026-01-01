// Auto-generated from UBL-FreightInvoice-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:FreightInvoice-2

import { Periodtype, Shipmenttype, Orderreferencetype, Billingreferencetype, Documentreferencetype, Signaturetype, Supplierpartytype, Customerpartytype, Partytype, Paymentmeanstype, Paymenttermstype, Paymenttype, Allowancechargetype, Exchangeratetype, Taxtotaltype, Monetarytotaltype, Invoicelinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Invoicetypecodetype, Notetype, Taxpointdatetype, Documentcurrencycodetype, Taxcurrencycodetype, Pricingcurrencycodetype, Paymentcurrencycodetype, Paymentalternativecurrencycodetype, Accountingcostcodetype, Accountingcosttype, Linecountnumerictype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Freightinvoicetype {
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
  invoiceperiod?: Periodtype[];
  shipment: Shipmenttype[];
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
  taxrepresentativeparty?: Partytype;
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


export class FreightinvoicetypeClass implements Freightinvoicetype {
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
  invoiceperiod?: Periodtype[];
  shipment: Shipmenttype[];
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
  taxrepresentativeparty?: Partytype;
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

  constructor(data: Partial<Freightinvoicetype> = {}) {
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
    this.invoiceperiod = data.invoiceperiod;
    this.shipment = data.shipment ?? [];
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
    this.taxrepresentativeparty = data.taxrepresentativeparty;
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

  toJSON(): Freightinvoicetype {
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
      invoiceperiod: this.invoiceperiod,
      shipment: this.shipment,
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
      taxrepresentativeparty: this.taxrepresentativeparty,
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

  static fromJSON(json: Freightinvoicetype): FreightinvoicetypeClass {
    return new FreightinvoicetypeClass(json);
  }
}

export interface Freightinvoice {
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
  invoiceperiod?: Periodtype[];
  shipment: Shipmenttype[];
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
  taxrepresentativeparty?: Partytype;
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


export class FreightinvoiceClass implements Freightinvoice {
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
  invoiceperiod?: Periodtype[];
  shipment: Shipmenttype[];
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
  taxrepresentativeparty?: Partytype;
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

  constructor(data: Partial<Freightinvoice> = {}) {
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
    this.invoiceperiod = data.invoiceperiod;
    this.shipment = data.shipment ?? [];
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
    this.taxrepresentativeparty = data.taxrepresentativeparty;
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

  toJSON(): Freightinvoice {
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
      invoiceperiod: this.invoiceperiod,
      shipment: this.shipment,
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
      taxrepresentativeparty: this.taxrepresentativeparty,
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

  static fromJSON(json: Freightinvoice): FreightinvoiceClass {
    return new FreightinvoiceClass(json);
  }
}
