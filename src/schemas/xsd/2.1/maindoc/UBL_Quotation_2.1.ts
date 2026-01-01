// Auto-generated from UBL-Quotation-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:Quotation-2

import { Periodtype, Documentreferencetype, Contracttype, Signaturetype, Supplierpartytype, Customerpartytype, Deliverytype, Deliverytermstype, Paymentmeanstype, Transactionconditionstype, Allowancechargetype, Countrytype, Taxtotaltype, Monetarytotaltype, Quotationlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Pricingcurrencycodetype, Linecountnumerictype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Quotationtype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  pricingcurrencycode?: Pricingcurrencycodetype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype;
  requestforquotationdocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  originatorcustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype;
  transactionconditions?: Transactionconditionstype;
  allowancecharge?: Allowancechargetype[];
  destinationcountry?: Countrytype;
  taxtotal?: Taxtotaltype[];
  quotedmonetarytotal: Monetarytotaltype;
  quotationline: Quotationlinetype[];
}


export class QuotationtypeClass implements Quotationtype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  pricingcurrencycode?: Pricingcurrencycodetype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype;
  requestforquotationdocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  originatorcustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype;
  transactionconditions?: Transactionconditionstype;
  allowancecharge?: Allowancechargetype[];
  destinationcountry?: Countrytype;
  taxtotal?: Taxtotaltype[];
  quotedmonetarytotal: Monetarytotaltype;
  quotationline: Quotationlinetype[];

  constructor(data: Partial<Quotationtype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.linecountnumeric = data.linecountnumeric;
    this.validityperiod = data.validityperiod;
    this.requestforquotationdocumentreference = data.requestforquotationdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.contract = data.contract;
    this.signature = data.signature;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.paymentmeans = data.paymentmeans;
    this.transactionconditions = data.transactionconditions;
    this.allowancecharge = data.allowancecharge;
    this.destinationcountry = data.destinationcountry;
    this.taxtotal = data.taxtotal;
    this.quotedmonetarytotal = data.quotedmonetarytotal ?? {} as Monetarytotaltype;
    this.quotationline = data.quotationline ?? [];
  }

  toJSON(): Quotationtype {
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
      pricingcurrencycode: this.pricingcurrencycode,
      linecountnumeric: this.linecountnumeric,
      validityperiod: this.validityperiod,
      requestforquotationdocumentreference: this.requestforquotationdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      contract: this.contract,
      signature: this.signature,
      sellersupplierparty: this.sellersupplierparty,
      buyercustomerparty: this.buyercustomerparty,
      originatorcustomerparty: this.originatorcustomerparty,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      paymentmeans: this.paymentmeans,
      transactionconditions: this.transactionconditions,
      allowancecharge: this.allowancecharge,
      destinationcountry: this.destinationcountry,
      taxtotal: this.taxtotal,
      quotedmonetarytotal: this.quotedmonetarytotal,
      quotationline: this.quotationline,
    };
  }

  static fromJSON(json: Quotationtype): QuotationtypeClass {
    return new QuotationtypeClass(json);
  }
}

export interface Quotation {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  pricingcurrencycode?: Pricingcurrencycodetype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype;
  requestforquotationdocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  originatorcustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype;
  transactionconditions?: Transactionconditionstype;
  allowancecharge?: Allowancechargetype[];
  destinationcountry?: Countrytype;
  taxtotal?: Taxtotaltype[];
  quotedmonetarytotal: Monetarytotaltype;
  quotationline: Quotationlinetype[];
}


export class QuotationClass implements Quotation {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  pricingcurrencycode?: Pricingcurrencycodetype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype;
  requestforquotationdocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  originatorcustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype;
  transactionconditions?: Transactionconditionstype;
  allowancecharge?: Allowancechargetype[];
  destinationcountry?: Countrytype;
  taxtotal?: Taxtotaltype[];
  quotedmonetarytotal: Monetarytotaltype;
  quotationline: Quotationlinetype[];

  constructor(data: Partial<Quotation> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.linecountnumeric = data.linecountnumeric;
    this.validityperiod = data.validityperiod;
    this.requestforquotationdocumentreference = data.requestforquotationdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.contract = data.contract;
    this.signature = data.signature;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.paymentmeans = data.paymentmeans;
    this.transactionconditions = data.transactionconditions;
    this.allowancecharge = data.allowancecharge;
    this.destinationcountry = data.destinationcountry;
    this.taxtotal = data.taxtotal;
    this.quotedmonetarytotal = data.quotedmonetarytotal ?? {} as Monetarytotaltype;
    this.quotationline = data.quotationline ?? [];
  }

  toJSON(): Quotation {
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
      pricingcurrencycode: this.pricingcurrencycode,
      linecountnumeric: this.linecountnumeric,
      validityperiod: this.validityperiod,
      requestforquotationdocumentreference: this.requestforquotationdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      contract: this.contract,
      signature: this.signature,
      sellersupplierparty: this.sellersupplierparty,
      buyercustomerparty: this.buyercustomerparty,
      originatorcustomerparty: this.originatorcustomerparty,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      paymentmeans: this.paymentmeans,
      transactionconditions: this.transactionconditions,
      allowancecharge: this.allowancecharge,
      destinationcountry: this.destinationcountry,
      taxtotal: this.taxtotal,
      quotedmonetarytotal: this.quotedmonetarytotal,
      quotationline: this.quotationline,
    };
  }

  static fromJSON(json: Quotation): QuotationClass {
    return new QuotationClass(json);
  }
}
