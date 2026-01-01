// Auto-generated from UBL-InstructionForReturns-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:InstructionForReturns-2

import { Documentreferencetype, Signaturetype, Supplierpartytype, Customerpartytype, Partytype, Shipmenttype, Instructionforreturnslinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Instructionforreturnstype {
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
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  retailercustomerparty: Customerpartytype;
  manufacturerparty?: Partytype;
  shipment?: Shipmenttype;
  instructionforreturnsline: Instructionforreturnslinetype[];
}


export class InstructionforreturnstypeClass implements Instructionforreturnstype {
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
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  retailercustomerparty: Customerpartytype;
  manufacturerparty?: Partytype;
  shipment?: Shipmenttype;
  instructionforreturnsline: Instructionforreturnslinetype[];

  constructor(data: Partial<Instructionforreturnstype> = {}) {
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
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.retailercustomerparty = data.retailercustomerparty ?? {} as Customerpartytype;
    this.manufacturerparty = data.manufacturerparty;
    this.shipment = data.shipment;
    this.instructionforreturnsline = data.instructionforreturnsline ?? [];
  }

  toJSON(): Instructionforreturnstype {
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
      documentreference: this.documentreference,
      signature: this.signature,
      sellersupplierparty: this.sellersupplierparty,
      retailercustomerparty: this.retailercustomerparty,
      manufacturerparty: this.manufacturerparty,
      shipment: this.shipment,
      instructionforreturnsline: this.instructionforreturnsline,
    };
  }

  static fromJSON(json: Instructionforreturnstype): InstructionforreturnstypeClass {
    return new InstructionforreturnstypeClass(json);
  }
}

export interface Instructionforreturns {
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
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  retailercustomerparty: Customerpartytype;
  manufacturerparty?: Partytype;
  shipment?: Shipmenttype;
  instructionforreturnsline: Instructionforreturnslinetype[];
}


export class InstructionforreturnsClass implements Instructionforreturns {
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
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  retailercustomerparty: Customerpartytype;
  manufacturerparty?: Partytype;
  shipment?: Shipmenttype;
  instructionforreturnsline: Instructionforreturnslinetype[];

  constructor(data: Partial<Instructionforreturns> = {}) {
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
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.retailercustomerparty = data.retailercustomerparty ?? {} as Customerpartytype;
    this.manufacturerparty = data.manufacturerparty;
    this.shipment = data.shipment;
    this.instructionforreturnsline = data.instructionforreturnsline ?? [];
  }

  toJSON(): Instructionforreturns {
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
      documentreference: this.documentreference,
      signature: this.signature,
      sellersupplierparty: this.sellersupplierparty,
      retailercustomerparty: this.retailercustomerparty,
      manufacturerparty: this.manufacturerparty,
      shipment: this.shipment,
      instructionforreturnsline: this.instructionforreturnsline,
    };
  }

  static fromJSON(json: Instructionforreturns): InstructionforreturnsClass {
    return new InstructionforreturnsClass(json);
  }
}
