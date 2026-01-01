// Auto-generated from UBL-ProductActivity-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:ProductActivity-2

import { Periodtype, Documentreferencetype, Signaturetype, Partytype, Activitydatalinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Documentcurrencycodetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Productactivitytype {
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
  documentcurrencycode?: Documentcurrencycodetype;
  activityperiod: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  supplychainactivitydataline: Activitydatalinetype[];
}


export class ProductactivitytypeClass implements Productactivitytype {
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
  documentcurrencycode?: Documentcurrencycodetype;
  activityperiod: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  supplychainactivitydataline: Activitydatalinetype[];

  constructor(data: Partial<Productactivitytype> = {}) {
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
    this.documentcurrencycode = data.documentcurrencycode;
    this.activityperiod = data.activityperiod ?? {} as Periodtype;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.supplychainactivitydataline = data.supplychainactivitydataline ?? [];
  }

  toJSON(): Productactivitytype {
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
      documentcurrencycode: this.documentcurrencycode,
      activityperiod: this.activityperiod,
      documentreference: this.documentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      supplychainactivitydataline: this.supplychainactivitydataline,
    };
  }

  static fromJSON(json: Productactivitytype): ProductactivitytypeClass {
    return new ProductactivitytypeClass(json);
  }
}

export interface Productactivity {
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
  documentcurrencycode?: Documentcurrencycodetype;
  activityperiod: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  supplychainactivitydataline: Activitydatalinetype[];
}


export class ProductactivityClass implements Productactivity {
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
  documentcurrencycode?: Documentcurrencycodetype;
  activityperiod: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  supplychainactivitydataline: Activitydatalinetype[];

  constructor(data: Partial<Productactivity> = {}) {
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
    this.documentcurrencycode = data.documentcurrencycode;
    this.activityperiod = data.activityperiod ?? {} as Periodtype;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.supplychainactivitydataline = data.supplychainactivitydataline ?? [];
  }

  toJSON(): Productactivity {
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
      documentcurrencycode: this.documentcurrencycode,
      activityperiod: this.activityperiod,
      documentreference: this.documentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      supplychainactivitydataline: this.supplychainactivitydataline,
    };
  }

  static fromJSON(json: Productactivity): ProductactivityClass {
    return new ProductactivityClass(json);
  }
}
