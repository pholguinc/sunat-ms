// Auto-generated from UBL-SelfBilledCreditNote-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:SelfBilledCreditNote-2

import { Periodtype, Responsetype, Orderreferencetype, Billingreferencetype, Documentreferencetype, Signaturetype, Customerpartytype, Supplierpartytype, Partytype, Deliverytype, Deliverytermstype, Paymentmeanstype, Paymenttermstype, Allowancechargetype, Exchangeratetype, Taxtotaltype, Monetarytotaltype, Creditnotelinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Taxpointdatetype, Notetype, Documentcurrencycodetype, Taxcurrencycodetype, Pricingcurrencycodetype, Paymentcurrencycodetype, Paymentalternativecurrencycodetype, Accountingcostcodetype, Accountingcosttype, Linecountnumerictype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Selfbilledcreditnotetype {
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
  note?: Notetype[];
  documentcurrencycode: Documentcurrencycodetype;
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
  contractdocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingcustomerparty: Customerpartytype;
  accountingsupplierparty: Supplierpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  allowancecharge?: Allowancechargetype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal: Monetarytotaltype;
  creditnoteline: Creditnotelinetype[];
}


export class SelfbilledcreditnotetypeClass implements Selfbilledcreditnotetype {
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
  note?: Notetype[];
  documentcurrencycode: Documentcurrencycodetype;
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
  contractdocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingcustomerparty: Customerpartytype;
  accountingsupplierparty: Supplierpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  allowancecharge?: Allowancechargetype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal: Monetarytotaltype;
  creditnoteline: Creditnotelinetype[];

  constructor(data: Partial<Selfbilledcreditnotetype> = {}) {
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
    this.note = data.note;
    this.documentcurrencycode = data.documentcurrencycode ?? {} as Documentcurrencycodetype;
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
    this.contractdocumentreference = data.contractdocumentreference;
    this.statementdocumentreference = data.statementdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.accountingcustomerparty = data.accountingcustomerparty ?? {} as Customerpartytype;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.payeeparty = data.payeeparty;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.taxrepresentativeparty = data.taxrepresentativeparty;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.paymentmeans = data.paymentmeans;
    this.paymentterms = data.paymentterms;
    this.allowancecharge = data.allowancecharge;
    this.taxexchangerate = data.taxexchangerate;
    this.pricingexchangerate = data.pricingexchangerate;
    this.paymentexchangerate = data.paymentexchangerate;
    this.paymentalternativeexchangerate = data.paymentalternativeexchangerate;
    this.taxtotal = data.taxtotal;
    this.legalmonetarytotal = data.legalmonetarytotal ?? {} as Monetarytotaltype;
    this.creditnoteline = data.creditnoteline ?? [];
  }

  toJSON(): Selfbilledcreditnotetype {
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
      discrepancyresponse: this.discrepancyresponse,
      orderreference: this.orderreference,
      billingreference: this.billingreference,
      despatchdocumentreference: this.despatchdocumentreference,
      receiptdocumentreference: this.receiptdocumentreference,
      contractdocumentreference: this.contractdocumentreference,
      statementdocumentreference: this.statementdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      accountingcustomerparty: this.accountingcustomerparty,
      accountingsupplierparty: this.accountingsupplierparty,
      payeeparty: this.payeeparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      taxrepresentativeparty: this.taxrepresentativeparty,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      paymentmeans: this.paymentmeans,
      paymentterms: this.paymentterms,
      allowancecharge: this.allowancecharge,
      taxexchangerate: this.taxexchangerate,
      pricingexchangerate: this.pricingexchangerate,
      paymentexchangerate: this.paymentexchangerate,
      paymentalternativeexchangerate: this.paymentalternativeexchangerate,
      taxtotal: this.taxtotal,
      legalmonetarytotal: this.legalmonetarytotal,
      creditnoteline: this.creditnoteline,
    };
  }

  static fromJSON(json: Selfbilledcreditnotetype): SelfbilledcreditnotetypeClass {
    return new SelfbilledcreditnotetypeClass(json);
  }
}

export interface Selfbilledcreditnote {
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
  note?: Notetype[];
  documentcurrencycode: Documentcurrencycodetype;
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
  contractdocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingcustomerparty: Customerpartytype;
  accountingsupplierparty: Supplierpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  allowancecharge?: Allowancechargetype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal: Monetarytotaltype;
  creditnoteline: Creditnotelinetype[];
}


export class SelfbilledcreditnoteClass implements Selfbilledcreditnote {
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
  note?: Notetype[];
  documentcurrencycode: Documentcurrencycodetype;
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
  contractdocumentreference?: Documentreferencetype[];
  statementdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingcustomerparty: Customerpartytype;
  accountingsupplierparty: Supplierpartytype;
  payeeparty?: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  taxrepresentativeparty?: Partytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  allowancecharge?: Allowancechargetype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  paymentalternativeexchangerate?: Exchangeratetype;
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal: Monetarytotaltype;
  creditnoteline: Creditnotelinetype[];

  constructor(data: Partial<Selfbilledcreditnote> = {}) {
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
    this.note = data.note;
    this.documentcurrencycode = data.documentcurrencycode ?? {} as Documentcurrencycodetype;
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
    this.contractdocumentreference = data.contractdocumentreference;
    this.statementdocumentreference = data.statementdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.accountingcustomerparty = data.accountingcustomerparty ?? {} as Customerpartytype;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.payeeparty = data.payeeparty;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.taxrepresentativeparty = data.taxrepresentativeparty;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.paymentmeans = data.paymentmeans;
    this.paymentterms = data.paymentterms;
    this.allowancecharge = data.allowancecharge;
    this.taxexchangerate = data.taxexchangerate;
    this.pricingexchangerate = data.pricingexchangerate;
    this.paymentexchangerate = data.paymentexchangerate;
    this.paymentalternativeexchangerate = data.paymentalternativeexchangerate;
    this.taxtotal = data.taxtotal;
    this.legalmonetarytotal = data.legalmonetarytotal ?? {} as Monetarytotaltype;
    this.creditnoteline = data.creditnoteline ?? [];
  }

  toJSON(): Selfbilledcreditnote {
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
      discrepancyresponse: this.discrepancyresponse,
      orderreference: this.orderreference,
      billingreference: this.billingreference,
      despatchdocumentreference: this.despatchdocumentreference,
      receiptdocumentreference: this.receiptdocumentreference,
      contractdocumentreference: this.contractdocumentreference,
      statementdocumentreference: this.statementdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      accountingcustomerparty: this.accountingcustomerparty,
      accountingsupplierparty: this.accountingsupplierparty,
      payeeparty: this.payeeparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      taxrepresentativeparty: this.taxrepresentativeparty,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      paymentmeans: this.paymentmeans,
      paymentterms: this.paymentterms,
      allowancecharge: this.allowancecharge,
      taxexchangerate: this.taxexchangerate,
      pricingexchangerate: this.pricingexchangerate,
      paymentexchangerate: this.paymentexchangerate,
      paymentalternativeexchangerate: this.paymentalternativeexchangerate,
      taxtotal: this.taxtotal,
      legalmonetarytotal: this.legalmonetarytotal,
      creditnoteline: this.creditnoteline,
    };
  }

  static fromJSON(json: Selfbilledcreditnote): SelfbilledcreditnoteClass {
    return new SelfbilledcreditnoteClass(json);
  }
}
