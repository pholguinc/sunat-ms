// Auto-generated from UBL-DocumentStatus-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:DocumentStatus-2

import { Signaturetype, Partytype, Documentresponsetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Documentstatustype {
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
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  documentresponse?: Documentresponsetype;
  additionaldocumentresponse?: Documentresponsetype[];
}


export class DocumentstatustypeClass implements Documentstatustype {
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
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  documentresponse?: Documentresponsetype;
  additionaldocumentresponse?: Documentresponsetype[];

  constructor(data: Partial<Documentstatustype> = {}) {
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
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.documentresponse = data.documentresponse;
    this.additionaldocumentresponse = data.additionaldocumentresponse;
  }

  toJSON(): Documentstatustype {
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
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      documentresponse: this.documentresponse,
      additionaldocumentresponse: this.additionaldocumentresponse,
    };
  }

  static fromJSON(json: Documentstatustype): DocumentstatustypeClass {
    return new DocumentstatustypeClass(json);
  }
}

export interface Documentstatus {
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
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  documentresponse?: Documentresponsetype;
  additionaldocumentresponse?: Documentresponsetype[];
}


export class DocumentstatusClass implements Documentstatus {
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
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  documentresponse?: Documentresponsetype;
  additionaldocumentresponse?: Documentresponsetype[];

  constructor(data: Partial<Documentstatus> = {}) {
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
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.documentresponse = data.documentresponse;
    this.additionaldocumentresponse = data.additionaldocumentresponse;
  }

  toJSON(): Documentstatus {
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
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      documentresponse: this.documentresponse,
      additionaldocumentresponse: this.additionaldocumentresponse,
    };
  }

  static fromJSON(json: Documentstatus): DocumentstatusClass {
    return new DocumentstatusClass(json);
  }
}
