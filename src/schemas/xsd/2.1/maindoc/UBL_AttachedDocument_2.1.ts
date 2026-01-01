// Auto-generated from UBL-AttachedDocument-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:AttachedDocument-2

import {
  Signaturetype,
  Partytype,
  Attachmenttype,
  Linereferencetype,
} from '../common/UBL_CommonAggregateComponents_2.1';
import {
  Ublversionidtype,
  Customizationidtype,
  Profileidtype,
  Profileexecutionidtype,
  Idtype,
  Uuidtype,
  Issuedatetype,
  Issuetimetype,
  Notetype,
  Documenttypecodetype,
  Documenttypetype,
  Parentdocumentidtype,
  Parentdocumenttypecodetype,
  Parentdocumentversionidtype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Attacheddocumenttype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  documenttypecode?: Documenttypecodetype;
  documenttype?: Documenttypetype;
  parentdocumentid: Parentdocumentidtype;
  parentdocumenttypecode?: Parentdocumenttypecodetype;
  parentdocumentversionid?: Parentdocumentversionidtype;
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  attachment: Attachmenttype;
  parentdocumentlinereference?: Linereferencetype[];
}

export class AttacheddocumenttypeClass implements Attacheddocumenttype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  documenttypecode?: Documenttypecodetype;
  documenttype?: Documenttypetype;
  parentdocumentid: Parentdocumentidtype;
  parentdocumenttypecode?: Parentdocumenttypecodetype;
  parentdocumentversionid?: Parentdocumentversionidtype;
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  attachment: Attachmenttype;
  parentdocumentlinereference?: Linereferencetype[];

  constructor(data: Partial<Attacheddocumenttype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.documenttypecode = data.documenttypecode;
    this.documenttype = data.documenttype;
    this.parentdocumentid =
      data.parentdocumentid ?? ({} as Parentdocumentidtype);
    this.parentdocumenttypecode = data.parentdocumenttypecode;
    this.parentdocumentversionid = data.parentdocumentversionid;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? ({} as Partytype);
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.attachment = data.attachment ?? ({} as Attachmenttype);
    this.parentdocumentlinereference = data.parentdocumentlinereference;
  }

  toJSON(): Attacheddocumenttype {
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
      note: this.note,
      documenttypecode: this.documenttypecode,
      documenttype: this.documenttype,
      parentdocumentid: this.parentdocumentid,
      parentdocumenttypecode: this.parentdocumenttypecode,
      parentdocumentversionid: this.parentdocumentversionid,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      attachment: this.attachment,
      parentdocumentlinereference: this.parentdocumentlinereference,
    };
  }

  static fromJSON(json: Attacheddocumenttype): AttacheddocumenttypeClass {
    return new AttacheddocumenttypeClass(json);
  }
}

export interface Attacheddocument {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  documenttypecode?: Documenttypecodetype;
  documenttype?: Documenttypetype;
  parentdocumentid: Parentdocumentidtype;
  parentdocumenttypecode?: Parentdocumenttypecodetype;
  parentdocumentversionid?: Parentdocumentversionidtype;
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  attachment: Attachmenttype;
  parentdocumentlinereference?: Linereferencetype[];
}

export class AttacheddocumentClass implements Attacheddocument {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  documenttypecode?: Documenttypecodetype;
  documenttype?: Documenttypetype;
  parentdocumentid: Parentdocumentidtype;
  parentdocumenttypecode?: Parentdocumenttypecodetype;
  parentdocumentversionid?: Parentdocumentversionidtype;
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  attachment: Attachmenttype;
  parentdocumentlinereference?: Linereferencetype[];

  constructor(data: Partial<Attacheddocument> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.documenttypecode = data.documenttypecode;
    this.documenttype = data.documenttype;
    this.parentdocumentid =
      data.parentdocumentid ?? ({} as Parentdocumentidtype);
    this.parentdocumenttypecode = data.parentdocumenttypecode;
    this.parentdocumentversionid = data.parentdocumentversionid;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? ({} as Partytype);
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.attachment = data.attachment ?? ({} as Attachmenttype);
    this.parentdocumentlinereference = data.parentdocumentlinereference;
  }

  toJSON(): Attacheddocument {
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
      note: this.note,
      documenttypecode: this.documenttypecode,
      documenttype: this.documenttype,
      parentdocumentid: this.parentdocumentid,
      parentdocumenttypecode: this.parentdocumenttypecode,
      parentdocumentversionid: this.parentdocumentversionid,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      attachment: this.attachment,
      parentdocumentlinereference: this.parentdocumentlinereference,
    };
  }

  static fromJSON(json: Attacheddocument): AttacheddocumentClass {
    return new AttacheddocumentClass(json);
  }
}
