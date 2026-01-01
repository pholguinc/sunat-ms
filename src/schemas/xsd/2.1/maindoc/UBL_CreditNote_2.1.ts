// Auto-generated from UBL-CreditNote-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2

import { Periodtype, Responsetype, Orderreferencetype, Billingreferencetype, Documentreferencetype, Signaturetype, Supplierpartytype, Customerpartytype, Partytype, Deliverytype, Deliverytermstype, Paymentmeanstype, Paymenttermstype, Exchangeratetype, Allowancechargetype, Taxtotaltype, Monetarytotaltype, Creditnotelinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Taxpointdatetype, Creditnotetypecodetype, Notetype, Documentcurrencycodetype, Taxcurrencycodetype, Pricingcurrencycodetype, Paymentcurrencycodetype, Paymentalternativecurrencycodetype, Accountingcostcodetype, Accountingcosttype, Linecountnumerictype, Buyerreferencetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Creditnotetype {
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
  creditnotetypecode?: Creditnotetypecodetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  paymentcurrencycode?: Paymentcurrencycodetype;
  paymentalternativecurrencycode?: Paymentalternativecurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  buyerreference?: Buyerreferencetype;
  invoiceperiod?: Periodtype[];
  discrepancyresponse?: Responsetype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  allowancecharge?: Allowancechargetype[];
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal: Monetarytotaltype;
  creditnoteline: Creditnotelinetype[];
}


export class CreditnotetypeClass implements Creditnotetype {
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
  creditnotetypecode?: Creditnotetypecodetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  paymentcurrencycode?: Paymentcurrencycodetype;
  paymentalternativecurrencycode?: Paymentalternativecurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  buyerreference?: Buyerreferencetype;
  invoiceperiod?: Periodtype[];
  discrepancyresponse?: Responsetype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  allowancecharge?: Allowancechargetype[];
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal: Monetarytotaltype;
  creditnoteline: Creditnotelinetype[];

  constructor(data: Partial<Creditnotetype> = {}) {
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
    this.creditnotetypecode = data.creditnotetypecode;
    this.note = data.note;
    this.documentcurrencycode = data.documentcurrencycode;
    this.taxcurrencycode = data.taxcurrencycode;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.paymentcurrencycode = data.paymentcurrencycode;
    this.paymentalternativecurrencycode = data.paymentalternativecurrencycode;
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.linecountnumeric = data.linecountnumeric;
    this.buyerreference = data.buyerreference;
    this.invoiceperiod = data.invoiceperiod;
    this.discrepancyresponse = data.discrepancyresponse;
    this.orderreference = data.orderreference;
    this.billingreference = data.billingreference;
    this.despatchdocumentreference = data.despatchdocumentreference;
    this.receiptdocumentreference = data.receiptdocumentreference;
    this.contractdocumentreference = data.contractdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.statementdocumentreference = data.statementdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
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
    this.taxexchangerate = data.taxexchangerate;
    this.pricingexchangerate = data.pricingexchangerate;
    this.paymentexchangerate = data.paymentexchangerate;
    this.paymentalternativeexchangerate = data.paymentalternativeexchangerate;
    this.allowancecharge = data.allowancecharge;
    this.taxtotal = data.taxtotal;
    this.legalmonetarytotal = data.legalmonetarytotal ?? {} as Monetarytotaltype;
    this.creditnoteline = data.creditnoteline ?? [];
  }

  toJSON(): Creditnotetype {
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
      creditnotetypecode: this.creditnotetypecode,
      note: this.note,
      documentcurrencycode: this.documentcurrencycode,
      taxcurrencycode: this.taxcurrencycode,
      pricingcurrencycode: this.pricingcurrencycode,
      paymentcurrencycode: this.paymentcurrencycode,
      paymentalternativecurrencycode: this.paymentalternativecurrencycode,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      linecountnumeric: this.linecountnumeric,
      buyerreference: this.buyerreference,
      invoiceperiod: this.invoiceperiod,
      discrepancyresponse: this.discrepancyresponse,
      orderreference: this.orderreference,
      billingreference: this.billingreference,
      despatchdocumentreference: this.despatchdocumentreference,
      receiptdocumentreference: this.receiptdocumentreference,
      contractdocumentreference: this.contractdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      statementdocumentreference: this.statementdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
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
      taxexchangerate: this.taxexchangerate,
      pricingexchangerate: this.pricingexchangerate,
      paymentexchangerate: this.paymentexchangerate,
      paymentalternativeexchangerate: this.paymentalternativeexchangerate,
      allowancecharge: this.allowancecharge,
      taxtotal: this.taxtotal,
      legalmonetarytotal: this.legalmonetarytotal,
      creditnoteline: this.creditnoteline,
    };
  }

  static fromJSON(json: Creditnotetype): CreditnotetypeClass {
    return new CreditnotetypeClass(json);
  }
}

export interface Creditnote {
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
  creditnotetypecode?: Creditnotetypecodetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  paymentcurrencycode?: Paymentcurrencycodetype;
  paymentalternativecurrencycode?: Paymentalternativecurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  buyerreference?: Buyerreferencetype;
  invoiceperiod?: Periodtype[];
  discrepancyresponse?: Responsetype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  allowancecharge?: Allowancechargetype[];
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal: Monetarytotaltype;
  creditnoteline: Creditnotelinetype[];
}


export class CreditnoteClass implements Creditnote {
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
  creditnotetypecode?: Creditnotetypecodetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  paymentcurrencycode?: Paymentcurrencycodetype;
  paymentalternativecurrencycode?: Paymentalternativecurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  buyerreference?: Buyerreferencetype;
  invoiceperiod?: Periodtype[];
  discrepancyresponse?: Responsetype[];
  orderreference?: Orderreferencetype;
  billingreference?: Billingreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  contractdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  allowancecharge?: Allowancechargetype[];
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal: Monetarytotaltype;
  creditnoteline: Creditnotelinetype[];

  constructor(data: Partial<Creditnote> = {}) {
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
    this.creditnotetypecode = data.creditnotetypecode;
    this.note = data.note;
    this.documentcurrencycode = data.documentcurrencycode;
    this.taxcurrencycode = data.taxcurrencycode;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.paymentcurrencycode = data.paymentcurrencycode;
    this.paymentalternativecurrencycode = data.paymentalternativecurrencycode;
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.linecountnumeric = data.linecountnumeric;
    this.buyerreference = data.buyerreference;
    this.invoiceperiod = data.invoiceperiod;
    this.discrepancyresponse = data.discrepancyresponse;
    this.orderreference = data.orderreference;
    this.billingreference = data.billingreference;
    this.despatchdocumentreference = data.despatchdocumentreference;
    this.receiptdocumentreference = data.receiptdocumentreference;
    this.contractdocumentreference = data.contractdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.statementdocumentreference = data.statementdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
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
    this.taxexchangerate = data.taxexchangerate;
    this.pricingexchangerate = data.pricingexchangerate;
    this.paymentexchangerate = data.paymentexchangerate;
    this.paymentalternativeexchangerate = data.paymentalternativeexchangerate;
    this.allowancecharge = data.allowancecharge;
    this.taxtotal = data.taxtotal;
    this.legalmonetarytotal = data.legalmonetarytotal ?? {} as Monetarytotaltype;
    this.creditnoteline = data.creditnoteline ?? [];
  }

  toJSON(): Creditnote {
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
      creditnotetypecode: this.creditnotetypecode,
      note: this.note,
      documentcurrencycode: this.documentcurrencycode,
      taxcurrencycode: this.taxcurrencycode,
      pricingcurrencycode: this.pricingcurrencycode,
      paymentcurrencycode: this.paymentcurrencycode,
      paymentalternativecurrencycode: this.paymentalternativecurrencycode,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      linecountnumeric: this.linecountnumeric,
      buyerreference: this.buyerreference,
      invoiceperiod: this.invoiceperiod,
      discrepancyresponse: this.discrepancyresponse,
      orderreference: this.orderreference,
      billingreference: this.billingreference,
      despatchdocumentreference: this.despatchdocumentreference,
      receiptdocumentreference: this.receiptdocumentreference,
      contractdocumentreference: this.contractdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      statementdocumentreference: this.statementdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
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
      taxexchangerate: this.taxexchangerate,
      pricingexchangerate: this.pricingexchangerate,
      paymentexchangerate: this.paymentexchangerate,
      paymentalternativeexchangerate: this.paymentalternativeexchangerate,
      allowancecharge: this.allowancecharge,
      taxtotal: this.taxtotal,
      legalmonetarytotal: this.legalmonetarytotal,
      creditnoteline: this.creditnoteline,
    };
  }

  static fromJSON(json: Creditnote): CreditnoteClass {
    return new CreditnoteClass(json);
  }
}
