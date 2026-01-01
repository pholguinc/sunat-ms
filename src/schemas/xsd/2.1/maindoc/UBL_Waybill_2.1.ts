// Auto-generated from UBL-Waybill-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:Waybill-2

import {
  Shipmenttype,
  Documentreferencetype,
  Exchangeratetype,
  Documentdistributiontype,
  Signaturetype,
} from '../common/UBL_CommonAggregateComponents_2.1';
import {
  Advaloremindicatortype,
  Carrierassignedidtype,
  Customizationidtype,
  Declaredcarriagevalueamounttype,
  Descriptiontype,
  Idtype,
  Issuedatetype,
  Issuetimetype,
  Nametype,
  Notetype,
  Otherinstructiontype,
  Partytype,
  Profileexecutionidtype,
  Profileidtype,
  Shippingorderidtype,
  Ublversionidtype,
  Uuidtype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Waybilltype {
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
  shippingorderid?: Shippingorderidtype;
  advaloremindicator?: Advaloremindicatortype;
  declaredcarriagevalueamount?: Declaredcarriagevalueamounttype;
  otherinstruction?: Otherinstructiontype[];
  consignorparty?: Partytype;
  carrierparty?: Partytype;
  freightforwarderparty?: Partytype;
  shipment: Shipmenttype;
  documentreference?: Documentreferencetype[];
  exchangerate?: Exchangeratetype[];
  documentdistribution?: Documentdistributiontype[];
  signature?: Signaturetype[];
}

export class WaybilltypeClass implements Waybilltype {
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
  shippingorderid?: Shippingorderidtype;
  advaloremindicator?: Advaloremindicatortype;
  declaredcarriagevalueamount?: Declaredcarriagevalueamounttype;
  otherinstruction?: Otherinstructiontype[];
  consignorparty?: Partytype;
  carrierparty?: Partytype;
  freightforwarderparty?: Partytype;
  shipment: Shipmenttype;
  documentreference?: Documentreferencetype[];
  exchangerate?: Exchangeratetype[];
  documentdistribution?: Documentdistributiontype[];
  signature?: Signaturetype[];

  constructor(data: Partial<Waybilltype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.carrierassignedid = data.carrierassignedid;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.name = data.name;
    this.description = data.description;
    this.note = data.note;
    this.shippingorderid = data.shippingorderid;
    this.advaloremindicator = data.advaloremindicator;
    this.declaredcarriagevalueamount = data.declaredcarriagevalueamount;
    this.otherinstruction = data.otherinstruction;
    this.consignorparty = data.consignorparty;
    this.carrierparty = data.carrierparty;
    this.freightforwarderparty = data.freightforwarderparty;
    this.shipment = data.shipment ?? ({} as Shipmenttype);
    this.documentreference = data.documentreference;
    this.exchangerate = data.exchangerate;
    this.documentdistribution = data.documentdistribution;
    this.signature = data.signature;
  }

  toJSON(): Waybilltype {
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
      shippingorderid: this.shippingorderid,
      advaloremindicator: this.advaloremindicator,
      declaredcarriagevalueamount: this.declaredcarriagevalueamount,
      otherinstruction: this.otherinstruction,
      consignorparty: this.consignorparty,
      carrierparty: this.carrierparty,
      freightforwarderparty: this.freightforwarderparty,
      shipment: this.shipment,
      documentreference: this.documentreference,
      exchangerate: this.exchangerate,
      documentdistribution: this.documentdistribution,
      signature: this.signature,
    };
  }

  static fromJSON(json: Waybilltype): WaybilltypeClass {
    return new WaybilltypeClass(json);
  }
}

export interface Waybill {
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
  shippingorderid?: Shippingorderidtype;
  advaloremindicator?: Advaloremindicatortype;
  declaredcarriagevalueamount?: Declaredcarriagevalueamounttype;
  otherinstruction?: Otherinstructiontype[];
  consignorparty?: Partytype;
  carrierparty?: Partytype;
  freightforwarderparty?: Partytype;
  shipment: Shipmenttype;
  documentreference?: Documentreferencetype[];
  exchangerate?: Exchangeratetype[];
  documentdistribution?: Documentdistributiontype[];
  signature?: Signaturetype[];
}

export class WaybillClass implements Waybill {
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
  shippingorderid?: Shippingorderidtype;
  advaloremindicator?: Advaloremindicatortype;
  declaredcarriagevalueamount?: Declaredcarriagevalueamounttype;
  otherinstruction?: Otherinstructiontype[];
  consignorparty?: Partytype;
  carrierparty?: Partytype;
  freightforwarderparty?: Partytype;
  shipment: Shipmenttype;
  documentreference?: Documentreferencetype[];
  exchangerate?: Exchangeratetype[];
  documentdistribution?: Documentdistributiontype[];
  signature?: Signaturetype[];

  constructor(data: Partial<Waybill> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.carrierassignedid = data.carrierassignedid;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.name = data.name;
    this.description = data.description;
    this.note = data.note;
    this.shippingorderid = data.shippingorderid;
    this.advaloremindicator = data.advaloremindicator;
    this.declaredcarriagevalueamount = data.declaredcarriagevalueamount;
    this.otherinstruction = data.otherinstruction;
    this.consignorparty = data.consignorparty;
    this.carrierparty = data.carrierparty;
    this.freightforwarderparty = data.freightforwarderparty;
    this.shipment = data.shipment ?? ({} as Shipmenttype);
    this.documentreference = data.documentreference;
    this.exchangerate = data.exchangerate;
    this.documentdistribution = data.documentdistribution;
    this.signature = data.signature;
  }

  toJSON(): Waybill {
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
      shippingorderid: this.shippingorderid,
      advaloremindicator: this.advaloremindicator,
      declaredcarriagevalueamount: this.declaredcarriagevalueamount,
      otherinstruction: this.otherinstruction,
      consignorparty: this.consignorparty,
      carrierparty: this.carrierparty,
      freightforwarderparty: this.freightforwarderparty,
      shipment: this.shipment,
      documentreference: this.documentreference,
      exchangerate: this.exchangerate,
      documentdistribution: this.documentdistribution,
      signature: this.signature,
    };
  }

  static fromJSON(json: Waybill): WaybillClass {
    return new WaybillClass(json);
  }
}
