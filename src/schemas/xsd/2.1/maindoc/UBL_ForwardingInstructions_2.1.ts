// Auto-generated from UBL-ForwardingInstructions-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:ForwardingInstructions-2

import { Partytype, Shipmenttype, Documentreferencetype, Exchangeratetype, Signaturetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Carrierassignedidtype, Uuidtype, Issuedatetype, Issuetimetype, Nametype, Descriptiontype, Notetype, Documentstatuscodetype, Shippingorderidtype, Toorderindicatortype, Advaloremindicatortype, Declaredcarriagevalueamounttype, Otherinstructiontype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Forwardinginstructionstype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  carrierassignedid?: Carrierassignedidtype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  name?: Nametype;
  description?: Descriptiontype[];
  note?: Notetype[];
  documentstatuscode?: Documentstatuscodetype;
  shippingorderid?: Shippingorderidtype;
  toorderindicator?: Toorderindicatortype;
  advaloremindicator?: Advaloremindicatortype;
  declaredcarriagevalueamount?: Declaredcarriagevalueamounttype;
  otherinstruction?: Otherinstructiontype[];
  consignorparty?: Partytype;
  carrierparty?: Partytype;
  freightforwarderparty?: Partytype;
  shipment: Shipmenttype;
  documentreference?: Documentreferencetype[];
  exchangerate?: Exchangeratetype[];
  signature?: Signaturetype[];
}


export class ForwardinginstructionstypeClass implements Forwardinginstructionstype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  carrierassignedid?: Carrierassignedidtype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  name?: Nametype;
  description?: Descriptiontype[];
  note?: Notetype[];
  documentstatuscode?: Documentstatuscodetype;
  shippingorderid?: Shippingorderidtype;
  toorderindicator?: Toorderindicatortype;
  advaloremindicator?: Advaloremindicatortype;
  declaredcarriagevalueamount?: Declaredcarriagevalueamounttype;
  otherinstruction?: Otherinstructiontype[];
  consignorparty?: Partytype;
  carrierparty?: Partytype;
  freightforwarderparty?: Partytype;
  shipment: Shipmenttype;
  documentreference?: Documentreferencetype[];
  exchangerate?: Exchangeratetype[];
  signature?: Signaturetype[];

  constructor(data: Partial<Forwardinginstructionstype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.carrierassignedid = data.carrierassignedid;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.name = data.name;
    this.description = data.description;
    this.note = data.note;
    this.documentstatuscode = data.documentstatuscode;
    this.shippingorderid = data.shippingorderid;
    this.toorderindicator = data.toorderindicator;
    this.advaloremindicator = data.advaloremindicator;
    this.declaredcarriagevalueamount = data.declaredcarriagevalueamount;
    this.otherinstruction = data.otherinstruction;
    this.consignorparty = data.consignorparty;
    this.carrierparty = data.carrierparty;
    this.freightforwarderparty = data.freightforwarderparty;
    this.shipment = data.shipment ?? {} as Shipmenttype;
    this.documentreference = data.documentreference;
    this.exchangerate = data.exchangerate;
    this.signature = data.signature;
  }

  toJSON(): Forwardinginstructionstype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      carrierassignedid: this.carrierassignedid,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      name: this.name,
      description: this.description,
      note: this.note,
      documentstatuscode: this.documentstatuscode,
      shippingorderid: this.shippingorderid,
      toorderindicator: this.toorderindicator,
      advaloremindicator: this.advaloremindicator,
      declaredcarriagevalueamount: this.declaredcarriagevalueamount,
      otherinstruction: this.otherinstruction,
      consignorparty: this.consignorparty,
      carrierparty: this.carrierparty,
      freightforwarderparty: this.freightforwarderparty,
      shipment: this.shipment,
      documentreference: this.documentreference,
      exchangerate: this.exchangerate,
      signature: this.signature,
    };
  }

  static fromJSON(json: Forwardinginstructionstype): ForwardinginstructionstypeClass {
    return new ForwardinginstructionstypeClass(json);
  }
}

export interface Forwardinginstructions {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  carrierassignedid?: Carrierassignedidtype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  name?: Nametype;
  description?: Descriptiontype[];
  note?: Notetype[];
  documentstatuscode?: Documentstatuscodetype;
  shippingorderid?: Shippingorderidtype;
  toorderindicator?: Toorderindicatortype;
  advaloremindicator?: Advaloremindicatortype;
  declaredcarriagevalueamount?: Declaredcarriagevalueamounttype;
  otherinstruction?: Otherinstructiontype[];
  consignorparty?: Partytype;
  carrierparty?: Partytype;
  freightforwarderparty?: Partytype;
  shipment: Shipmenttype;
  documentreference?: Documentreferencetype[];
  exchangerate?: Exchangeratetype[];
  signature?: Signaturetype[];
}


export class ForwardinginstructionsClass implements Forwardinginstructions {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  carrierassignedid?: Carrierassignedidtype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  name?: Nametype;
  description?: Descriptiontype[];
  note?: Notetype[];
  documentstatuscode?: Documentstatuscodetype;
  shippingorderid?: Shippingorderidtype;
  toorderindicator?: Toorderindicatortype;
  advaloremindicator?: Advaloremindicatortype;
  declaredcarriagevalueamount?: Declaredcarriagevalueamounttype;
  otherinstruction?: Otherinstructiontype[];
  consignorparty?: Partytype;
  carrierparty?: Partytype;
  freightforwarderparty?: Partytype;
  shipment: Shipmenttype;
  documentreference?: Documentreferencetype[];
  exchangerate?: Exchangeratetype[];
  signature?: Signaturetype[];

  constructor(data: Partial<Forwardinginstructions> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.carrierassignedid = data.carrierassignedid;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.name = data.name;
    this.description = data.description;
    this.note = data.note;
    this.documentstatuscode = data.documentstatuscode;
    this.shippingorderid = data.shippingorderid;
    this.toorderindicator = data.toorderindicator;
    this.advaloremindicator = data.advaloremindicator;
    this.declaredcarriagevalueamount = data.declaredcarriagevalueamount;
    this.otherinstruction = data.otherinstruction;
    this.consignorparty = data.consignorparty;
    this.carrierparty = data.carrierparty;
    this.freightforwarderparty = data.freightforwarderparty;
    this.shipment = data.shipment ?? {} as Shipmenttype;
    this.documentreference = data.documentreference;
    this.exchangerate = data.exchangerate;
    this.signature = data.signature;
  }

  toJSON(): Forwardinginstructions {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      carrierassignedid: this.carrierassignedid,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      name: this.name,
      description: this.description,
      note: this.note,
      documentstatuscode: this.documentstatuscode,
      shippingorderid: this.shippingorderid,
      toorderindicator: this.toorderindicator,
      advaloremindicator: this.advaloremindicator,
      declaredcarriagevalueamount: this.declaredcarriagevalueamount,
      otherinstruction: this.otherinstruction,
      consignorparty: this.consignorparty,
      carrierparty: this.carrierparty,
      freightforwarderparty: this.freightforwarderparty,
      shipment: this.shipment,
      documentreference: this.documentreference,
      exchangerate: this.exchangerate,
      signature: this.signature,
    };
  }

  static fromJSON(json: Forwardinginstructions): ForwardinginstructionsClass {
    return new ForwardinginstructionsClass(json);
  }
}
