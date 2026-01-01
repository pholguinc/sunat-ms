// Auto-generated from UBL-AwardedNotification-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:AwardedNotification-2

import {
  Partytype,
  Documentreferencetype,
  Tenderresulttype,
  Financialguaranteetype,
  Signaturetype,
} from '../common/UBL_CommonAggregateComponents_2.1';
import {
  Ublversionidtype,
  Customizationidtype,
  Profileidtype,
  Profileexecutionidtype,
  Idtype,
  Copyindicatortype,
  Uuidtype,
  Contractfolderidtype,
  Issuedatetype,
  Issuetimetype,
  Contractnametype,
  Notetype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Awardednotificationtype {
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
  senderparty: Partytype;
  receiverparty: Partytype;
  minutesdocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  tenderresult: Tenderresulttype[];
  finalfinancialguarantee?: Financialguaranteetype[];
  signature?: Signaturetype[];
}

export class AwardednotificationtypeClass implements Awardednotificationtype {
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
  senderparty: Partytype;
  receiverparty: Partytype;
  minutesdocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  tenderresult: Tenderresulttype[];
  finalfinancialguarantee?: Financialguaranteetype[];
  signature?: Signaturetype[];

  constructor(data: Partial<Awardednotificationtype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.contractfolderid =
      data.contractfolderid ?? ({} as Contractfolderidtype);
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.contractname = data.contractname;
    this.note = data.note;
    this.senderparty = data.senderparty ?? ({} as Partytype);
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.minutesdocumentreference = data.minutesdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.tenderresult = data.tenderresult ?? [];
    this.finalfinancialguarantee = data.finalfinancialguarantee;
    this.signature = data.signature;
  }

  toJSON(): Awardednotificationtype {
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
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      minutesdocumentreference: this.minutesdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      tenderresult: this.tenderresult,
      finalfinancialguarantee: this.finalfinancialguarantee,
      signature: this.signature,
    };
  }

  static fromJSON(json: Awardednotificationtype): AwardednotificationtypeClass {
    return new AwardednotificationtypeClass(json);
  }
}

export interface Awardednotification {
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
  senderparty: Partytype;
  receiverparty: Partytype;
  minutesdocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  tenderresult: Tenderresulttype[];
  finalfinancialguarantee?: Financialguaranteetype[];
  signature?: Signaturetype[];
}

export class AwardednotificationClass implements Awardednotification {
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
  senderparty: Partytype;
  receiverparty: Partytype;
  minutesdocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  tenderresult: Tenderresulttype[];
  finalfinancialguarantee?: Financialguaranteetype[];
  signature?: Signaturetype[];

  constructor(data: Partial<Awardednotification> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.contractfolderid =
      data.contractfolderid ?? ({} as Contractfolderidtype);
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.contractname = data.contractname;
    this.note = data.note;
    this.senderparty = data.senderparty ?? ({} as Partytype);
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.minutesdocumentreference = data.minutesdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.tenderresult = data.tenderresult ?? [];
    this.finalfinancialguarantee = data.finalfinancialguarantee;
    this.signature = data.signature;
  }

  toJSON(): Awardednotification {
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
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      minutesdocumentreference: this.minutesdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      tenderresult: this.tenderresult,
      finalfinancialguarantee: this.finalfinancialguarantee,
      signature: this.signature,
    };
  }

  static fromJSON(json: Awardednotification): AwardednotificationClass {
    return new AwardednotificationClass(json);
  }
}
