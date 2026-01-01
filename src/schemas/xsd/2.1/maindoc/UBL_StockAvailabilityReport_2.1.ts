// Auto-generated from UBL-StockAvailabilityReport-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:StockAvailabilityReport-2

import { Periodtype, Documentreferencetype, Signaturetype, Supplierpartytype, Customerpartytype, Partytype, Stockavailabilityreportlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Documentcurrencycodetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Stockavailabilityreporttype {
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
  documentcurrencycode?: Documentcurrencycodetype;
  inventoryperiod?: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  retailercustomerparty?: Customerpartytype;
  inventoryreportingparty: Partytype;
  stockavailabilityreportline: Stockavailabilityreportlinetype[];
}


export class StockavailabilityreporttypeClass implements Stockavailabilityreporttype {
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
  documentcurrencycode?: Documentcurrencycodetype;
  inventoryperiod?: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  retailercustomerparty?: Customerpartytype;
  inventoryreportingparty: Partytype;
  stockavailabilityreportline: Stockavailabilityreportlinetype[];

  constructor(data: Partial<Stockavailabilityreporttype> = {}) {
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
    this.documentcurrencycode = data.documentcurrencycode;
    this.inventoryperiod = data.inventoryperiod;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.retailercustomerparty = data.retailercustomerparty;
    this.inventoryreportingparty = data.inventoryreportingparty ?? {} as Partytype;
    this.stockavailabilityreportline = data.stockavailabilityreportline ?? [];
  }

  toJSON(): Stockavailabilityreporttype {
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
      documentcurrencycode: this.documentcurrencycode,
      inventoryperiod: this.inventoryperiod,
      documentreference: this.documentreference,
      signature: this.signature,
      sellersupplierparty: this.sellersupplierparty,
      retailercustomerparty: this.retailercustomerparty,
      inventoryreportingparty: this.inventoryreportingparty,
      stockavailabilityreportline: this.stockavailabilityreportline,
    };
  }

  static fromJSON(json: Stockavailabilityreporttype): StockavailabilityreporttypeClass {
    return new StockavailabilityreporttypeClass(json);
  }
}

export interface Stockavailabilityreport {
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
  documentcurrencycode?: Documentcurrencycodetype;
  inventoryperiod?: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  retailercustomerparty?: Customerpartytype;
  inventoryreportingparty: Partytype;
  stockavailabilityreportline: Stockavailabilityreportlinetype[];
}


export class StockavailabilityreportClass implements Stockavailabilityreport {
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
  documentcurrencycode?: Documentcurrencycodetype;
  inventoryperiod?: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  retailercustomerparty?: Customerpartytype;
  inventoryreportingparty: Partytype;
  stockavailabilityreportline: Stockavailabilityreportlinetype[];

  constructor(data: Partial<Stockavailabilityreport> = {}) {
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
    this.documentcurrencycode = data.documentcurrencycode;
    this.inventoryperiod = data.inventoryperiod;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.retailercustomerparty = data.retailercustomerparty;
    this.inventoryreportingparty = data.inventoryreportingparty ?? {} as Partytype;
    this.stockavailabilityreportline = data.stockavailabilityreportline ?? [];
  }

  toJSON(): Stockavailabilityreport {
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
      documentcurrencycode: this.documentcurrencycode,
      inventoryperiod: this.inventoryperiod,
      documentreference: this.documentreference,
      signature: this.signature,
      sellersupplierparty: this.sellersupplierparty,
      retailercustomerparty: this.retailercustomerparty,
      inventoryreportingparty: this.inventoryreportingparty,
      stockavailabilityreportline: this.stockavailabilityreportline,
    };
  }

  static fromJSON(json: Stockavailabilityreport): StockavailabilityreportClass {
    return new StockavailabilityreportClass(json);
  }
}
