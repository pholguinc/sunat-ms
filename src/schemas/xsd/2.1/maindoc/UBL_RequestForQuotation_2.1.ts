// Auto-generated from UBL-RequestForQuotation-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:RequestForQuotation-2

import { Periodtype, Documentreferencetype, Signaturetype, Customerpartytype, Supplierpartytype, Deliverytype, Deliverytermstype, Countrytype, Contracttype, Requestforquotationlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Submissionduedatetype, Notetype, Pricingcurrencycodetype, Linecountnumerictype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Requestforquotationtype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime: Issuetimetype;
  submissionduedate?: Submissionduedatetype;
  note?: Notetype[];
  pricingcurrencycode?: Pricingcurrencycodetype;
  linecountnumeric?: Linecountnumerictype;
  requestedvalidityperiod?: Periodtype;
  cataloguedocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  originatorcustomerparty?: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  destinationcountry?: Countrytype;
  contract?: Contracttype[];
  requestforquotationline: Requestforquotationlinetype[];
}


export class RequestforquotationtypeClass implements Requestforquotationtype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime: Issuetimetype;
  submissionduedate?: Submissionduedatetype;
  note?: Notetype[];
  pricingcurrencycode?: Pricingcurrencycodetype;
  linecountnumeric?: Linecountnumerictype;
  requestedvalidityperiod?: Periodtype;
  cataloguedocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  originatorcustomerparty?: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  destinationcountry?: Countrytype;
  contract?: Contracttype[];
  requestforquotationline: Requestforquotationlinetype[];

  constructor(data: Partial<Requestforquotationtype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime ?? {} as Issuetimetype;
    this.submissionduedate = data.submissionduedate;
    this.note = data.note;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.linecountnumeric = data.linecountnumeric;
    this.requestedvalidityperiod = data.requestedvalidityperiod;
    this.cataloguedocumentreference = data.cataloguedocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.destinationcountry = data.destinationcountry;
    this.contract = data.contract;
    this.requestforquotationline = data.requestforquotationline ?? [];
  }

  toJSON(): Requestforquotationtype {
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
      submissionduedate: this.submissionduedate,
      note: this.note,
      pricingcurrencycode: this.pricingcurrencycode,
      linecountnumeric: this.linecountnumeric,
      requestedvalidityperiod: this.requestedvalidityperiod,
      cataloguedocumentreference: this.cataloguedocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      originatorcustomerparty: this.originatorcustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      buyercustomerparty: this.buyercustomerparty,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      destinationcountry: this.destinationcountry,
      contract: this.contract,
      requestforquotationline: this.requestforquotationline,
    };
  }

  static fromJSON(json: Requestforquotationtype): RequestforquotationtypeClass {
    return new RequestforquotationtypeClass(json);
  }
}

export interface Requestforquotation {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime: Issuetimetype;
  submissionduedate?: Submissionduedatetype;
  note?: Notetype[];
  pricingcurrencycode?: Pricingcurrencycodetype;
  linecountnumeric?: Linecountnumerictype;
  requestedvalidityperiod?: Periodtype;
  cataloguedocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  originatorcustomerparty?: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  destinationcountry?: Countrytype;
  contract?: Contracttype[];
  requestforquotationline: Requestforquotationlinetype[];
}


export class RequestforquotationClass implements Requestforquotation {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime: Issuetimetype;
  submissionduedate?: Submissionduedatetype;
  note?: Notetype[];
  pricingcurrencycode?: Pricingcurrencycodetype;
  linecountnumeric?: Linecountnumerictype;
  requestedvalidityperiod?: Periodtype;
  cataloguedocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  originatorcustomerparty?: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
  destinationcountry?: Countrytype;
  contract?: Contracttype[];
  requestforquotationline: Requestforquotationlinetype[];

  constructor(data: Partial<Requestforquotation> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime ?? {} as Issuetimetype;
    this.submissionduedate = data.submissionduedate;
    this.note = data.note;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.linecountnumeric = data.linecountnumeric;
    this.requestedvalidityperiod = data.requestedvalidityperiod;
    this.cataloguedocumentreference = data.cataloguedocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.destinationcountry = data.destinationcountry;
    this.contract = data.contract;
    this.requestforquotationline = data.requestforquotationline ?? [];
  }

  toJSON(): Requestforquotation {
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
      submissionduedate: this.submissionduedate,
      note: this.note,
      pricingcurrencycode: this.pricingcurrencycode,
      linecountnumeric: this.linecountnumeric,
      requestedvalidityperiod: this.requestedvalidityperiod,
      cataloguedocumentreference: this.cataloguedocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      originatorcustomerparty: this.originatorcustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      buyercustomerparty: this.buyercustomerparty,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      destinationcountry: this.destinationcountry,
      contract: this.contract,
      requestforquotationline: this.requestforquotationline,
    };
  }

  static fromJSON(json: Requestforquotation): RequestforquotationClass {
    return new RequestforquotationClass(json);
  }
}
