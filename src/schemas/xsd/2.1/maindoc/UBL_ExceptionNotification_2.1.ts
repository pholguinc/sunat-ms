// Auto-generated from UBL-ExceptionNotification-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:ExceptionNotification-2

import { Periodtype, Documentreferencetype, Signaturetype, Partytype, Customerpartytype, Supplierpartytype, Exceptionnotificationlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Exceptionnotificationtype {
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
  exceptionobservationperiod: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  exceptionnotificationline: Exceptionnotificationlinetype[];
}


export class ExceptionnotificationtypeClass implements Exceptionnotificationtype {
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
  exceptionobservationperiod: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  exceptionnotificationline: Exceptionnotificationlinetype[];

  constructor(data: Partial<Exceptionnotificationtype> = {}) {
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
    this.exceptionobservationperiod = data.exceptionobservationperiod ?? {} as Periodtype;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.exceptionnotificationline = data.exceptionnotificationline ?? [];
  }

  toJSON(): Exceptionnotificationtype {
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
      exceptionobservationperiod: this.exceptionobservationperiod,
      documentreference: this.documentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      exceptionnotificationline: this.exceptionnotificationline,
    };
  }

  static fromJSON(json: Exceptionnotificationtype): ExceptionnotificationtypeClass {
    return new ExceptionnotificationtypeClass(json);
  }
}

export interface Exceptionnotification {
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
  exceptionobservationperiod: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  exceptionnotificationline: Exceptionnotificationlinetype[];
}


export class ExceptionnotificationClass implements Exceptionnotification {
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
  exceptionobservationperiod: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  exceptionnotificationline: Exceptionnotificationlinetype[];

  constructor(data: Partial<Exceptionnotification> = {}) {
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
    this.exceptionobservationperiod = data.exceptionobservationperiod ?? {} as Periodtype;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.exceptionnotificationline = data.exceptionnotificationline ?? [];
  }

  toJSON(): Exceptionnotification {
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
      exceptionobservationperiod: this.exceptionobservationperiod,
      documentreference: this.documentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      exceptionnotificationline: this.exceptionnotificationline,
    };
  }

  static fromJSON(json: Exceptionnotification): ExceptionnotificationClass {
    return new ExceptionnotificationClass(json);
  }
}
