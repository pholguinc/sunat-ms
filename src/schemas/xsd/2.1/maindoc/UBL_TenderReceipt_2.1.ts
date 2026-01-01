// Auto-generated from UBL-TenderReceipt-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:TenderReceipt-2

import { Documentreferencetype, Signaturetype, Partytype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Contractfolderidtype, Issuedatetype, Issuetimetype, Contractnametype, Notetype, Registereddatetype, Registeredtimetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Tenderreceipttype {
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
  registereddate: Registereddatetype;
  registeredtime: Registeredtimetype;
  tenderdocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
}


export class TenderreceipttypeClass implements Tenderreceipttype {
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
  registereddate: Registereddatetype;
  registeredtime: Registeredtimetype;
  tenderdocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;

  constructor(data: Partial<Tenderreceipttype> = {}) {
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
    this.registereddate = data.registereddate ?? {} as Registereddatetype;
    this.registeredtime = data.registeredtime ?? {} as Registeredtimetype;
    this.tenderdocumentreference = data.tenderdocumentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
  }

  toJSON(): Tenderreceipttype {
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
      registereddate: this.registereddate,
      registeredtime: this.registeredtime,
      tenderdocumentreference: this.tenderdocumentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
    };
  }

  static fromJSON(json: Tenderreceipttype): TenderreceipttypeClass {
    return new TenderreceipttypeClass(json);
  }
}

export interface Tenderreceipt {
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
  registereddate: Registereddatetype;
  registeredtime: Registeredtimetype;
  tenderdocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
}


export class TenderreceiptClass implements Tenderreceipt {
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
  registereddate: Registereddatetype;
  registeredtime: Registeredtimetype;
  tenderdocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;

  constructor(data: Partial<Tenderreceipt> = {}) {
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
    this.registereddate = data.registereddate ?? {} as Registereddatetype;
    this.registeredtime = data.registeredtime ?? {} as Registeredtimetype;
    this.tenderdocumentreference = data.tenderdocumentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
  }

  toJSON(): Tenderreceipt {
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
      registereddate: this.registereddate,
      registeredtime: this.registeredtime,
      tenderdocumentreference: this.tenderdocumentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
    };
  }

  static fromJSON(json: Tenderreceipt): TenderreceiptClass {
    return new TenderreceiptClass(json);
  }
}
