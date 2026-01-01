// Auto-generated from UBL-PackingList-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:PackingList-2

import { Partytype, Shipmenttype, Documentreferencetype, Documentdistributiontype, Signaturetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Uuidtype, Issuedatetype, Issuetimetype, Nametype, Descriptiontype, Notetype, Versionidtype, Otherinstructiontype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Packinglisttype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  name?: Nametype;
  description?: Descriptiontype[];
  note?: Notetype[];
  versionid?: Versionidtype;
  otherinstruction?: Otherinstructiontype;
  consignorparty?: Partytype;
  carrierparty?: Partytype;
  freightforwarderparty?: Partytype;
  shipment: Shipmenttype;
  documentreference?: Documentreferencetype[];
  documentdistribution?: Documentdistributiontype[];
  signature?: Signaturetype[];
}


export class PackinglisttypeClass implements Packinglisttype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  name?: Nametype;
  description?: Descriptiontype[];
  note?: Notetype[];
  versionid?: Versionidtype;
  otherinstruction?: Otherinstructiontype;
  consignorparty?: Partytype;
  carrierparty?: Partytype;
  freightforwarderparty?: Partytype;
  shipment: Shipmenttype;
  documentreference?: Documentreferencetype[];
  documentdistribution?: Documentdistributiontype[];
  signature?: Signaturetype[];

  constructor(data: Partial<Packinglisttype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.name = data.name;
    this.description = data.description;
    this.note = data.note;
    this.versionid = data.versionid;
    this.otherinstruction = data.otherinstruction;
    this.consignorparty = data.consignorparty;
    this.carrierparty = data.carrierparty;
    this.freightforwarderparty = data.freightforwarderparty;
    this.shipment = data.shipment ?? {} as Shipmenttype;
    this.documentreference = data.documentreference;
    this.documentdistribution = data.documentdistribution;
    this.signature = data.signature;
  }

  toJSON(): Packinglisttype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      name: this.name,
      description: this.description,
      note: this.note,
      versionid: this.versionid,
      otherinstruction: this.otherinstruction,
      consignorparty: this.consignorparty,
      carrierparty: this.carrierparty,
      freightforwarderparty: this.freightforwarderparty,
      shipment: this.shipment,
      documentreference: this.documentreference,
      documentdistribution: this.documentdistribution,
      signature: this.signature,
    };
  }

  static fromJSON(json: Packinglisttype): PackinglisttypeClass {
    return new PackinglisttypeClass(json);
  }
}

export interface Packinglist {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  name?: Nametype;
  description?: Descriptiontype[];
  note?: Notetype[];
  versionid?: Versionidtype;
  otherinstruction?: Otherinstructiontype;
  consignorparty?: Partytype;
  carrierparty?: Partytype;
  freightforwarderparty?: Partytype;
  shipment: Shipmenttype;
  documentreference?: Documentreferencetype[];
  documentdistribution?: Documentdistributiontype[];
  signature?: Signaturetype[];
}


export class PackinglistClass implements Packinglist {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  name?: Nametype;
  description?: Descriptiontype[];
  note?: Notetype[];
  versionid?: Versionidtype;
  otherinstruction?: Otherinstructiontype;
  consignorparty?: Partytype;
  carrierparty?: Partytype;
  freightforwarderparty?: Partytype;
  shipment: Shipmenttype;
  documentreference?: Documentreferencetype[];
  documentdistribution?: Documentdistributiontype[];
  signature?: Signaturetype[];

  constructor(data: Partial<Packinglist> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.name = data.name;
    this.description = data.description;
    this.note = data.note;
    this.versionid = data.versionid;
    this.otherinstruction = data.otherinstruction;
    this.consignorparty = data.consignorparty;
    this.carrierparty = data.carrierparty;
    this.freightforwarderparty = data.freightforwarderparty;
    this.shipment = data.shipment ?? {} as Shipmenttype;
    this.documentreference = data.documentreference;
    this.documentdistribution = data.documentdistribution;
    this.signature = data.signature;
  }

  toJSON(): Packinglist {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      name: this.name,
      description: this.description,
      note: this.note,
      versionid: this.versionid,
      otherinstruction: this.otherinstruction,
      consignorparty: this.consignorparty,
      carrierparty: this.carrierparty,
      freightforwarderparty: this.freightforwarderparty,
      shipment: this.shipment,
      documentreference: this.documentreference,
      documentdistribution: this.documentdistribution,
      signature: this.signature,
    };
  }

  static fromJSON(json: Packinglist): PackinglistClass {
    return new PackinglistClass(json);
  }
}
