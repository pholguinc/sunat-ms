// Auto-generated from UBL-DebitNote-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:DebitNote-2

import { Periodtype, Responsetype, Orderreferencetype, Billingreferencetype, Documentreferencetype, Signaturetype, Supplierpartytype, Customerpartytype, Partytype, Paymenttype, Allowancechargetype, Deliverytype, Deliverytermstype, Paymentmeanstype, Paymenttermstype, Exchangeratetype, Taxtotaltype, Monetarytotaltype, Debitnotelinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Taxpointdatetype, Documentcurrencycodetype, Taxcurrencycodetype, Pricingcurrencycodetype, Paymentcurrencycodetype, Paymentalternativecurrencycodetype, Accountingcostcodetype, Accountingcosttype, Linecountnumerictype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Debitnotetype {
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
  discrepancyresponse?: Responsetype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  prepaidpayment?: Paymenttype[];
  allowancecharge?: Allowancechargetype[];
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  taxtotal?: Taxtotaltype[];
  requestedmonetarytotal: Monetarytotaltype;
  debitnoteline: Debitnotelinetype[];
}


export class DebitnotetypeClass implements Debitnotetype {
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
  discrepancyresponse?: Responsetype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  prepaidpayment?: Paymenttype[];
  allowancecharge?: Allowancechargetype[];
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  taxtotal?: Taxtotaltype[];
  requestedmonetarytotal: Monetarytotaltype;
  debitnoteline: Debitnotelinetype[];

  constructor(data: Partial<Debitnotetype> = {}) {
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
    this.discrepancyresponse = data.discrepancyresponse;
    this.orderreference = data.orderreference;
    this.billingreference = data.billingreference;
    this.despatchdocumentreference = data.despatchdocumentreference;
    this.receiptdocumentreference = data.receiptdocumentreference;
    this.statementdocumentreference = data.statementdocumentreference;
    this.contractdocumentreference = data.contractdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.accountingcustomerparty = data.accountingcustomerparty ?? {} as Customerpartytype;
    this.payeeparty = data.payeeparty;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.taxrepresentativeparty = data.taxrepresentativeparty;
    this.prepaidpayment = data.prepaidpayment;
    this.allowancecharge = data.allowancecharge;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.paymentmeans = data.paymentmeans;
    this.paymentterms = data.paymentterms;
    this.taxexchangerate = data.taxexchangerate;
    this.pricingexchangerate = data.pricingexchangerate;
    this.paymentexchangerate = data.paymentexchangerate;
    this.paymentalternativeexchangerate = data.paymentalternativeexchangerate;
    this.taxtotal = data.taxtotal;
    this.requestedmonetarytotal = data.requestedmonetarytotal ?? {} as Monetarytotaltype;
    this.debitnoteline = data.debitnoteline ?? [];
  }

  toJSON(): Debitnotetype {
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
      discrepancyresponse: this.discrepancyresponse,
      orderreference: this.orderreference,
      billingreference: this.billingreference,
      despatchdocumentreference: this.despatchdocumentreference,
      receiptdocumentreference: this.receiptdocumentreference,
      statementdocumentreference: this.statementdocumentreference,
      contractdocumentreference: this.contractdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      accountingsupplierparty: this.accountingsupplierparty,
      accountingcustomerparty: this.accountingcustomerparty,
      payeeparty: this.payeeparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      taxrepresentativeparty: this.taxrepresentativeparty,
      prepaidpayment: this.prepaidpayment,
      allowancecharge: this.allowancecharge,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      paymentmeans: this.paymentmeans,
      paymentterms: this.paymentterms,
      taxexchangerate: this.taxexchangerate,
      pricingexchangerate: this.pricingexchangerate,
      paymentexchangerate: this.paymentexchangerate,
      paymentalternativeexchangerate: this.paymentalternativeexchangerate,
      taxtotal: this.taxtotal,
      requestedmonetarytotal: this.requestedmonetarytotal,
      debitnoteline: this.debitnoteline,
    };
  }

  static fromJSON(json: Debitnotetype): DebitnotetypeClass {
    return new DebitnotetypeClass(json);
  }
}

export interface Debitnote {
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
  discrepancyresponse?: Responsetype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  prepaidpayment?: Paymenttype[];
  allowancecharge?: Allowancechargetype[];
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  taxtotal?: Taxtotaltype[];
  requestedmonetarytotal: Monetarytotaltype;
  debitnoteline: Debitnotelinetype[];
}


export class DebitnoteClass implements Debitnote {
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
  discrepancyresponse?: Responsetype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  prepaidpayment?: Paymenttype[];
  allowancecharge?: Allowancechargetype[];
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  taxtotal?: Taxtotaltype[];
  requestedmonetarytotal: Monetarytotaltype;
  debitnoteline: Debitnotelinetype[];

  constructor(data: Partial<Debitnote> = {}) {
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
    this.discrepancyresponse = data.discrepancyresponse;
    this.orderreference = data.orderreference;
    this.billingreference = data.billingreference;
    this.despatchdocumentreference = data.despatchdocumentreference;
    this.receiptdocumentreference = data.receiptdocumentreference;
    this.statementdocumentreference = data.statementdocumentreference;
    this.contractdocumentreference = data.contractdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.accountingcustomerparty = data.accountingcustomerparty ?? {} as Customerpartytype;
    this.payeeparty = data.payeeparty;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.taxrepresentativeparty = data.taxrepresentativeparty;
    this.prepaidpayment = data.prepaidpayment;
    this.allowancecharge = data.allowancecharge;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.paymentmeans = data.paymentmeans;
    this.paymentterms = data.paymentterms;
    this.taxexchangerate = data.taxexchangerate;
    this.pricingexchangerate = data.pricingexchangerate;
    this.paymentexchangerate = data.paymentexchangerate;
    this.paymentalternativeexchangerate = data.paymentalternativeexchangerate;
    this.taxtotal = data.taxtotal;
    this.requestedmonetarytotal = data.requestedmonetarytotal ?? {} as Monetarytotaltype;
    this.debitnoteline = data.debitnoteline ?? [];
  }

  toJSON(): Debitnote {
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
      discrepancyresponse: this.discrepancyresponse,
      orderreference: this.orderreference,
      billingreference: this.billingreference,
      despatchdocumentreference: this.despatchdocumentreference,
      receiptdocumentreference: this.receiptdocumentreference,
      statementdocumentreference: this.statementdocumentreference,
      contractdocumentreference: this.contractdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      accountingsupplierparty: this.accountingsupplierparty,
      accountingcustomerparty: this.accountingcustomerparty,
      payeeparty: this.payeeparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      taxrepresentativeparty: this.taxrepresentativeparty,
      prepaidpayment: this.prepaidpayment,
      allowancecharge: this.allowancecharge,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      paymentmeans: this.paymentmeans,
      paymentterms: this.paymentterms,
      taxexchangerate: this.taxexchangerate,
      pricingexchangerate: this.pricingexchangerate,
      paymentexchangerate: this.paymentexchangerate,
      paymentalternativeexchangerate: this.paymentalternativeexchangerate,
      taxtotal: this.taxtotal,
      requestedmonetarytotal: this.requestedmonetarytotal,
      debitnoteline: this.debitnoteline,
    };
  }

  static fromJSON(json: Debitnote): DebitnoteClass {
    return new DebitnoteClass(json);
  }
}
