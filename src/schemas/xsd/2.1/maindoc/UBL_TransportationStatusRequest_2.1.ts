// Auto-generated from UBL-TransportationStatusRequest-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:TransportationStatusRequest-2

import { Partytype, Documentreferencetype, Consignmenttype, Signaturetype, Locationtype, Periodtype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Carrierassignedidtype, Uuidtype, Issuedatetype, Issuetimetype, Nametype, Descriptiontype, Notetype, Shippingorderidtype, Otherinstructiontype, Transportationstatustypecodetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Transportationstatusrequesttype {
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
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportexecutionplandocumentreference?: Documentreferencetype;
  consignment?: Consignmenttype[];
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  requestedstatuslocation?: Locationtype[];
  requestedstatusperiod?: Periodtype[];
}


export class TransportationstatusrequesttypeClass implements Transportationstatusrequesttype {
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
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportexecutionplandocumentreference?: Documentreferencetype;
  consignment?: Consignmenttype[];
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  requestedstatuslocation?: Locationtype[];
  requestedstatusperiod?: Periodtype[];

  constructor(data: Partial<Transportationstatusrequesttype> = {}) {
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
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.transportexecutionplandocumentreference = data.transportexecutionplandocumentreference;
    this.consignment = data.consignment;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.requestedstatuslocation = data.requestedstatuslocation;
    this.requestedstatusperiod = data.requestedstatusperiod;
  }

  toJSON(): Transportationstatusrequesttype {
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
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      transportexecutionplandocumentreference: this.transportexecutionplandocumentreference,
      consignment: this.consignment,
      documentreference: this.documentreference,
      signature: this.signature,
      requestedstatuslocation: this.requestedstatuslocation,
      requestedstatusperiod: this.requestedstatusperiod,
    };
  }

  static fromJSON(json: Transportationstatusrequesttype): TransportationstatusrequesttypeClass {
    return new TransportationstatusrequesttypeClass(json);
  }
}

export interface Transportationstatusrequest {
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
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportexecutionplandocumentreference?: Documentreferencetype;
  consignment?: Consignmenttype[];
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  requestedstatuslocation?: Locationtype[];
  requestedstatusperiod?: Periodtype[];
}


export class TransportationstatusrequestClass implements Transportationstatusrequest {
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
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportexecutionplandocumentreference?: Documentreferencetype;
  consignment?: Consignmenttype[];
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  requestedstatuslocation?: Locationtype[];
  requestedstatusperiod?: Periodtype[];

  constructor(data: Partial<Transportationstatusrequest> = {}) {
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
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.transportexecutionplandocumentreference = data.transportexecutionplandocumentreference;
    this.consignment = data.consignment;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.requestedstatuslocation = data.requestedstatuslocation;
    this.requestedstatusperiod = data.requestedstatusperiod;
  }

  toJSON(): Transportationstatusrequest {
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
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      transportexecutionplandocumentreference: this.transportexecutionplandocumentreference,
      consignment: this.consignment,
      documentreference: this.documentreference,
      signature: this.signature,
      requestedstatuslocation: this.requestedstatuslocation,
      requestedstatusperiod: this.requestedstatusperiod,
    };
  }

  static fromJSON(json: Transportationstatusrequest): TransportationstatusrequestClass {
    return new TransportationstatusrequestClass(json);
  }
}
