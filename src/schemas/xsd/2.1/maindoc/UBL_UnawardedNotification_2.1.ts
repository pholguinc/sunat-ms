// Auto-generated from UBL-UnawardedNotification-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:UnawardedNotification-2

import { Signaturetype, Partytype, Documentreferencetype, Tenderresulttype, Appealtermstype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Contractfolderidtype, Issuedatetype, Issuetimetype, Contractnametype, Notetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Unawardednotificationtype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  contractname?: Contractnametype[];
  note?: Notetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  minutesdocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  tenderresult: Tenderresulttype[];
  appealterms?: Appealtermstype;
}


export class UnawardednotificationtypeClass implements Unawardednotificationtype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  contractname?: Contractnametype[];
  note?: Notetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  minutesdocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  tenderresult: Tenderresulttype[];
  appealterms?: Appealtermstype;

  constructor(data: Partial<Unawardednotificationtype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.contractfolderid = data.contractfolderid ?? {} as Contractfolderidtype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.contractname = data.contractname;
    this.note = data.note;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.minutesdocumentreference = data.minutesdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.tenderresult = data.tenderresult ?? [];
    this.appealterms = data.appealterms;
  }

  toJSON(): Unawardednotificationtype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      contractfolderid: this.contractfolderid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      contractname: this.contractname,
      note: this.note,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      minutesdocumentreference: this.minutesdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      tenderresult: this.tenderresult,
      appealterms: this.appealterms,
    };
  }

  static fromJSON(json: Unawardednotificationtype): UnawardednotificationtypeClass {
    return new UnawardednotificationtypeClass(json);
  }
}

export interface Unawardednotification {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  contractname?: Contractnametype[];
  note?: Notetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  minutesdocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  tenderresult: Tenderresulttype[];
  appealterms?: Appealtermstype;
}


export class UnawardednotificationClass implements Unawardednotification {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  contractname?: Contractnametype[];
  note?: Notetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  minutesdocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  tenderresult: Tenderresulttype[];
  appealterms?: Appealtermstype;

  constructor(data: Partial<Unawardednotification> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.contractfolderid = data.contractfolderid ?? {} as Contractfolderidtype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.contractname = data.contractname;
    this.note = data.note;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.minutesdocumentreference = data.minutesdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.tenderresult = data.tenderresult ?? [];
    this.appealterms = data.appealterms;
  }

  toJSON(): Unawardednotification {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      contractfolderid: this.contractfolderid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      contractname: this.contractname,
      note: this.note,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      minutesdocumentreference: this.minutesdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      tenderresult: this.tenderresult,
      appealterms: this.appealterms,
    };
  }

  static fromJSON(json: Unawardednotification): UnawardednotificationClass {
    return new UnawardednotificationClass(json);
  }
}
