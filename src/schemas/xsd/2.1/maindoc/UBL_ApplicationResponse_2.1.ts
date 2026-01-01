// Auto-generated from UBL-ApplicationResponse-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:ApplicationResponse-2

import { Signaturetype, Partytype, Documentresponsetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Uuidtype, Issuedatetype, Issuetimetype, Responsedatetype, Responsetimetype, Notetype, Versionidtype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Applicationresponsetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  responsedate?: Responsedatetype;
  responsetime?: Responsetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  documentresponse?: Documentresponsetype[];
}


export class ApplicationresponsetypeClass implements Applicationresponsetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  responsedate?: Responsedatetype;
  responsetime?: Responsetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  documentresponse?: Documentresponsetype[];

  constructor(data: Partial<Applicationresponsetype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.responsedate = data.responsedate;
    this.responsetime = data.responsetime;
    this.note = data.note;
    this.versionid = data.versionid;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.documentresponse = data.documentresponse;
  }

  toJSON(): Applicationresponsetype {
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
      responsedate: this.responsedate,
      responsetime: this.responsetime,
      note: this.note,
      versionid: this.versionid,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      documentresponse: this.documentresponse,
    };
  }

  static fromJSON(json: Applicationresponsetype): ApplicationresponsetypeClass {
    return new ApplicationresponsetypeClass(json);
  }
}

export interface Applicationresponse {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  responsedate?: Responsedatetype;
  responsetime?: Responsetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  documentresponse?: Documentresponsetype[];
}


export class ApplicationresponseClass implements Applicationresponse {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  responsedate?: Responsedatetype;
  responsetime?: Responsetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  documentresponse?: Documentresponsetype[];

  constructor(data: Partial<Applicationresponse> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.responsedate = data.responsedate;
    this.responsetime = data.responsetime;
    this.note = data.note;
    this.versionid = data.versionid;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.documentresponse = data.documentresponse;
  }

  toJSON(): Applicationresponse {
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
      responsedate: this.responsedate,
      responsetime: this.responsetime,
      note: this.note,
      versionid: this.versionid,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      documentresponse: this.documentresponse,
    };
  }

  static fromJSON(json: Applicationresponse): ApplicationresponseClass {
    return new ApplicationresponseClass(json);
  }
}
