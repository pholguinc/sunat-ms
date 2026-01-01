// Auto-generated from UBL-TransportProgressStatus-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:TransportProgressStatus-2

import { Signaturetype, Partytype, Documentreferencetype, Transportmeanstype, Transportscheduletype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Statusavailableindicatortype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Transportprogressstatustype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime: Issuetimetype;
  note?: Notetype[];
  statusavailableindicator?: Statusavailableindicatortype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  sourceissuerparty?: Partytype;
  transportprogressstatusrequestdocumentreference?: Documentreferencetype;
  transportmeans: Transportmeanstype;
  transportschedule?: Transportscheduletype[];
}


export class TransportprogressstatustypeClass implements Transportprogressstatustype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime: Issuetimetype;
  note?: Notetype[];
  statusavailableindicator?: Statusavailableindicatortype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  sourceissuerparty?: Partytype;
  transportprogressstatusrequestdocumentreference?: Documentreferencetype;
  transportmeans: Transportmeanstype;
  transportschedule?: Transportscheduletype[];

  constructor(data: Partial<Transportprogressstatustype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime ?? {} as Issuetimetype;
    this.note = data.note;
    this.statusavailableindicator = data.statusavailableindicator;
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.sourceissuerparty = data.sourceissuerparty;
    this.transportprogressstatusrequestdocumentreference = data.transportprogressstatusrequestdocumentreference;
    this.transportmeans = data.transportmeans ?? {} as Transportmeanstype;
    this.transportschedule = data.transportschedule;
  }

  toJSON(): Transportprogressstatustype {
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
      statusavailableindicator: this.statusavailableindicator,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      sourceissuerparty: this.sourceissuerparty,
      transportprogressstatusrequestdocumentreference: this.transportprogressstatusrequestdocumentreference,
      transportmeans: this.transportmeans,
      transportschedule: this.transportschedule,
    };
  }

  static fromJSON(json: Transportprogressstatustype): TransportprogressstatustypeClass {
    return new TransportprogressstatustypeClass(json);
  }
}

export interface Transportprogressstatus {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime: Issuetimetype;
  note?: Notetype[];
  statusavailableindicator?: Statusavailableindicatortype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  sourceissuerparty?: Partytype;
  transportprogressstatusrequestdocumentreference?: Documentreferencetype;
  transportmeans: Transportmeanstype;
  transportschedule?: Transportscheduletype[];
}


export class TransportprogressstatusClass implements Transportprogressstatus {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime: Issuetimetype;
  note?: Notetype[];
  statusavailableindicator?: Statusavailableindicatortype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  sourceissuerparty?: Partytype;
  transportprogressstatusrequestdocumentreference?: Documentreferencetype;
  transportmeans: Transportmeanstype;
  transportschedule?: Transportscheduletype[];

  constructor(data: Partial<Transportprogressstatus> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime ?? {} as Issuetimetype;
    this.note = data.note;
    this.statusavailableindicator = data.statusavailableindicator;
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.sourceissuerparty = data.sourceissuerparty;
    this.transportprogressstatusrequestdocumentreference = data.transportprogressstatusrequestdocumentreference;
    this.transportmeans = data.transportmeans ?? {} as Transportmeanstype;
    this.transportschedule = data.transportschedule;
  }

  toJSON(): Transportprogressstatus {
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
      statusavailableindicator: this.statusavailableindicator,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      sourceissuerparty: this.sourceissuerparty,
      transportprogressstatusrequestdocumentreference: this.transportprogressstatusrequestdocumentreference,
      transportmeans: this.transportmeans,
      transportschedule: this.transportschedule,
    };
  }

  static fromJSON(json: Transportprogressstatus): TransportprogressstatusClass {
    return new TransportprogressstatusClass(json);
  }
}
