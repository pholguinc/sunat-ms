// Auto-generated from UBL-DocumentStatusRequest-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:DocumentStatusRequest-2

import { Documentreferencetype, Signaturetype, Partytype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Trackingidtype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Documentstatusrequesttype {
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
  trackingid?: Trackingidtype;
  requesteddocumentreference?: Documentreferencetype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
}


export class DocumentstatusrequesttypeClass implements Documentstatusrequesttype {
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
  trackingid?: Trackingidtype;
  requesteddocumentreference?: Documentreferencetype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;

  constructor(data: Partial<Documentstatusrequesttype> = {}) {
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
    this.trackingid = data.trackingid;
    this.requesteddocumentreference = data.requesteddocumentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
  }

  toJSON(): Documentstatusrequesttype {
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
      trackingid: this.trackingid,
      requesteddocumentreference: this.requesteddocumentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
    };
  }

  static fromJSON(json: Documentstatusrequesttype): DocumentstatusrequesttypeClass {
    return new DocumentstatusrequesttypeClass(json);
  }
}

export interface Documentstatusrequest {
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
  trackingid?: Trackingidtype;
  requesteddocumentreference?: Documentreferencetype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
}


export class DocumentstatusrequestClass implements Documentstatusrequest {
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
  trackingid?: Trackingidtype;
  requesteddocumentreference?: Documentreferencetype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;

  constructor(data: Partial<Documentstatusrequest> = {}) {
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
    this.trackingid = data.trackingid;
    this.requesteddocumentreference = data.requesteddocumentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
  }

  toJSON(): Documentstatusrequest {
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
      trackingid: this.trackingid,
      requesteddocumentreference: this.requesteddocumentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
    };
  }

  static fromJSON(json: Documentstatusrequest): DocumentstatusrequestClass {
    return new DocumentstatusrequestClass(json);
  }
}
