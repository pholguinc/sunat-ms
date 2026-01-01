// Auto-generated from UBL-InventoryReport-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:InventoryReport-2

import { Periodtype, Documentreferencetype, Signaturetype, Customerpartytype, Partytype, Supplierpartytype, Inventoryreportlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Documentcurrencycodetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Inventoryreporttype {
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
  retailercustomerparty: Customerpartytype;
  inventoryreportingparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  inventoryreportline: Inventoryreportlinetype[];
}


export class InventoryreporttypeClass implements Inventoryreporttype {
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
  retailercustomerparty: Customerpartytype;
  inventoryreportingparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  inventoryreportline: Inventoryreportlinetype[];

  constructor(data: Partial<Inventoryreporttype> = {}) {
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
    this.retailercustomerparty = data.retailercustomerparty ?? {} as Customerpartytype;
    this.inventoryreportingparty = data.inventoryreportingparty ?? {} as Partytype;
    this.sellersupplierparty = data.sellersupplierparty;
    this.inventoryreportline = data.inventoryreportline ?? [];
  }

  toJSON(): Inventoryreporttype {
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
      retailercustomerparty: this.retailercustomerparty,
      inventoryreportingparty: this.inventoryreportingparty,
      sellersupplierparty: this.sellersupplierparty,
      inventoryreportline: this.inventoryreportline,
    };
  }

  static fromJSON(json: Inventoryreporttype): InventoryreporttypeClass {
    return new InventoryreporttypeClass(json);
  }
}

export interface Inventoryreport {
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
  retailercustomerparty: Customerpartytype;
  inventoryreportingparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  inventoryreportline: Inventoryreportlinetype[];
}


export class InventoryreportClass implements Inventoryreport {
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
  retailercustomerparty: Customerpartytype;
  inventoryreportingparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  inventoryreportline: Inventoryreportlinetype[];

  constructor(data: Partial<Inventoryreport> = {}) {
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
    this.retailercustomerparty = data.retailercustomerparty ?? {} as Customerpartytype;
    this.inventoryreportingparty = data.inventoryreportingparty ?? {} as Partytype;
    this.sellersupplierparty = data.sellersupplierparty;
    this.inventoryreportline = data.inventoryreportline ?? [];
  }

  toJSON(): Inventoryreport {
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
      retailercustomerparty: this.retailercustomerparty,
      inventoryreportingparty: this.inventoryreportingparty,
      sellersupplierparty: this.sellersupplierparty,
      inventoryreportline: this.inventoryreportline,
    };
  }

  static fromJSON(json: Inventoryreport): InventoryreportClass {
    return new InventoryreportClass(json);
  }
}
