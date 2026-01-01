// Auto-generated from UBL-TransportationStatus-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:TransportationStatus-2

import { Consignmenttype, Transporteventtype, Documentreferencetype, Signaturetype, Partytype, Locationtype, Periodtype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Carrierassignedidtype, Uuidtype, Issuedatetype, Issuetimetype, Nametype, Descriptiontype, Notetype, Shippingorderidtype, Otherinstructiontype, Transportationstatustypecodetype, Transportexecutionstatuscodetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Transportationstatustype {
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
  otherinstruction?: Otherinstructiontype;
  transportationstatustypecode?: Transportationstatustypecodetype;
  transportexecutionstatuscode?: Transportexecutionstatuscodetype;
  consignment?: Consignmenttype[];
  transportevent?: Transporteventtype[];
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportationstatusrequestdocumentreference?: Documentreferencetype;
  transportexecutionplandocumentreference?: Documentreferencetype;
  updatedpickuptransportevent?: Transporteventtype;
  updateddeliverytransportevent?: Transporteventtype;
  statuslocation?: Locationtype[];
  statusperiod?: Periodtype[];
}


export class TransportationstatustypeClass implements Transportationstatustype {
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
  otherinstruction?: Otherinstructiontype;
  transportationstatustypecode?: Transportationstatustypecodetype;
  transportexecutionstatuscode?: Transportexecutionstatuscodetype;
  consignment?: Consignmenttype[];
  transportevent?: Transporteventtype[];
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportationstatusrequestdocumentreference?: Documentreferencetype;
  transportexecutionplandocumentreference?: Documentreferencetype;
  updatedpickuptransportevent?: Transporteventtype;
  updateddeliverytransportevent?: Transporteventtype;
  statuslocation?: Locationtype[];
  statusperiod?: Periodtype[];

  constructor(data: Partial<Transportationstatustype> = {}) {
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
    this.shippingorderid = data.shippingorderid;
    this.otherinstruction = data.otherinstruction;
    this.transportationstatustypecode = data.transportationstatustypecode;
    this.transportexecutionstatuscode = data.transportexecutionstatuscode;
    this.consignment = data.consignment;
    this.transportevent = data.transportevent;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.transportationstatusrequestdocumentreference = data.transportationstatusrequestdocumentreference;
    this.transportexecutionplandocumentreference = data.transportexecutionplandocumentreference;
    this.updatedpickuptransportevent = data.updatedpickuptransportevent;
    this.updateddeliverytransportevent = data.updateddeliverytransportevent;
    this.statuslocation = data.statuslocation;
    this.statusperiod = data.statusperiod;
  }

  toJSON(): Transportationstatustype {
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
      otherinstruction: this.otherinstruction,
      transportationstatustypecode: this.transportationstatustypecode,
      transportexecutionstatuscode: this.transportexecutionstatuscode,
      consignment: this.consignment,
      transportevent: this.transportevent,
      documentreference: this.documentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      transportationstatusrequestdocumentreference: this.transportationstatusrequestdocumentreference,
      transportexecutionplandocumentreference: this.transportexecutionplandocumentreference,
      updatedpickuptransportevent: this.updatedpickuptransportevent,
      updateddeliverytransportevent: this.updateddeliverytransportevent,
      statuslocation: this.statuslocation,
      statusperiod: this.statusperiod,
    };
  }

  static fromJSON(json: Transportationstatustype): TransportationstatustypeClass {
    return new TransportationstatustypeClass(json);
  }
}

export interface Transportationstatus {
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
  otherinstruction?: Otherinstructiontype;
  transportationstatustypecode?: Transportationstatustypecodetype;
  transportexecutionstatuscode?: Transportexecutionstatuscodetype;
  consignment?: Consignmenttype[];
  transportevent?: Transporteventtype[];
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportationstatusrequestdocumentreference?: Documentreferencetype;
  transportexecutionplandocumentreference?: Documentreferencetype;
  updatedpickuptransportevent?: Transporteventtype;
  updateddeliverytransportevent?: Transporteventtype;
  statuslocation?: Locationtype[];
  statusperiod?: Periodtype[];
}


export class TransportationstatusClass implements Transportationstatus {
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
  otherinstruction?: Otherinstructiontype;
  transportationstatustypecode?: Transportationstatustypecodetype;
  transportexecutionstatuscode?: Transportexecutionstatuscodetype;
  consignment?: Consignmenttype[];
  transportevent?: Transporteventtype[];
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportationstatusrequestdocumentreference?: Documentreferencetype;
  transportexecutionplandocumentreference?: Documentreferencetype;
  updatedpickuptransportevent?: Transporteventtype;
  updateddeliverytransportevent?: Transporteventtype;
  statuslocation?: Locationtype[];
  statusperiod?: Periodtype[];

  constructor(data: Partial<Transportationstatus> = {}) {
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
    this.shippingorderid = data.shippingorderid;
    this.otherinstruction = data.otherinstruction;
    this.transportationstatustypecode = data.transportationstatustypecode;
    this.transportexecutionstatuscode = data.transportexecutionstatuscode;
    this.consignment = data.consignment;
    this.transportevent = data.transportevent;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.transportationstatusrequestdocumentreference = data.transportationstatusrequestdocumentreference;
    this.transportexecutionplandocumentreference = data.transportexecutionplandocumentreference;
    this.updatedpickuptransportevent = data.updatedpickuptransportevent;
    this.updateddeliverytransportevent = data.updateddeliverytransportevent;
    this.statuslocation = data.statuslocation;
    this.statusperiod = data.statusperiod;
  }

  toJSON(): Transportationstatus {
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
      otherinstruction: this.otherinstruction,
      transportationstatustypecode: this.transportationstatustypecode,
      transportexecutionstatuscode: this.transportexecutionstatuscode,
      consignment: this.consignment,
      transportevent: this.transportevent,
      documentreference: this.documentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      transportationstatusrequestdocumentreference: this.transportationstatusrequestdocumentreference,
      transportexecutionplandocumentreference: this.transportexecutionplandocumentreference,
      updatedpickuptransportevent: this.updatedpickuptransportevent,
      updateddeliverytransportevent: this.updateddeliverytransportevent,
      statuslocation: this.statuslocation,
      statusperiod: this.statusperiod,
    };
  }

  static fromJSON(json: Transportationstatus): TransportationstatusClass {
    return new TransportationstatusClass(json);
  }
}
