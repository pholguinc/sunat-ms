// Auto-generated from UBL-RetailEvent-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:RetailEvent-2

import { Periodtype, Documentreferencetype, Signaturetype, Partytype, Customerpartytype, Supplierpartytype, Eventcommenttype, Promotionaleventtype, Miscellaneouseventtype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Retaileventnametype, Retaileventstatuscodetype, Sellereventidtype, Buyereventidtype, Descriptiontype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Retaileventtype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  retaileventname?: Retaileventnametype;
  retaileventstatuscode: Retaileventstatuscodetype;
  sellereventid?: Sellereventidtype;
  buyereventid?: Buyereventidtype;
  description?: Descriptiontype[];
  period: Periodtype;
  originaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  eventcomment?: Eventcommenttype[];
  promotionalevent?: Promotionaleventtype;
  miscellaneousevent?: Miscellaneouseventtype;
}


export class RetaileventtypeClass implements Retaileventtype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  retaileventname?: Retaileventnametype;
  retaileventstatuscode: Retaileventstatuscodetype;
  sellereventid?: Sellereventidtype;
  buyereventid?: Buyereventidtype;
  description?: Descriptiontype[];
  period: Periodtype;
  originaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  eventcomment?: Eventcommenttype[];
  promotionalevent?: Promotionaleventtype;
  miscellaneousevent?: Miscellaneouseventtype;

  constructor(data: Partial<Retaileventtype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.retaileventname = data.retaileventname;
    this.retaileventstatuscode = data.retaileventstatuscode ?? {} as Retaileventstatuscodetype;
    this.sellereventid = data.sellereventid;
    this.buyereventid = data.buyereventid;
    this.description = data.description;
    this.period = data.period ?? {} as Periodtype;
    this.originaldocumentreference = data.originaldocumentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.eventcomment = data.eventcomment;
    this.promotionalevent = data.promotionalevent;
    this.miscellaneousevent = data.miscellaneousevent;
  }

  toJSON(): Retaileventtype {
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
      retaileventname: this.retaileventname,
      retaileventstatuscode: this.retaileventstatuscode,
      sellereventid: this.sellereventid,
      buyereventid: this.buyereventid,
      description: this.description,
      period: this.period,
      originaldocumentreference: this.originaldocumentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      eventcomment: this.eventcomment,
      promotionalevent: this.promotionalevent,
      miscellaneousevent: this.miscellaneousevent,
    };
  }

  static fromJSON(json: Retaileventtype): RetaileventtypeClass {
    return new RetaileventtypeClass(json);
  }
}

export interface Retailevent {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  retaileventname?: Retaileventnametype;
  retaileventstatuscode: Retaileventstatuscodetype;
  sellereventid?: Sellereventidtype;
  buyereventid?: Buyereventidtype;
  description?: Descriptiontype[];
  period: Periodtype;
  originaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  eventcomment?: Eventcommenttype[];
  promotionalevent?: Promotionaleventtype;
  miscellaneousevent?: Miscellaneouseventtype;
}


export class RetaileventClass implements Retailevent {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  retaileventname?: Retaileventnametype;
  retaileventstatuscode: Retaileventstatuscodetype;
  sellereventid?: Sellereventidtype;
  buyereventid?: Buyereventidtype;
  description?: Descriptiontype[];
  period: Periodtype;
  originaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  eventcomment?: Eventcommenttype[];
  promotionalevent?: Promotionaleventtype;
  miscellaneousevent?: Miscellaneouseventtype;

  constructor(data: Partial<Retailevent> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.retaileventname = data.retaileventname;
    this.retaileventstatuscode = data.retaileventstatuscode ?? {} as Retaileventstatuscodetype;
    this.sellereventid = data.sellereventid;
    this.buyereventid = data.buyereventid;
    this.description = data.description;
    this.period = data.period ?? {} as Periodtype;
    this.originaldocumentreference = data.originaldocumentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.eventcomment = data.eventcomment;
    this.promotionalevent = data.promotionalevent;
    this.miscellaneousevent = data.miscellaneousevent;
  }

  toJSON(): Retailevent {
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
      retaileventname: this.retaileventname,
      retaileventstatuscode: this.retaileventstatuscode,
      sellereventid: this.sellereventid,
      buyereventid: this.buyereventid,
      description: this.description,
      period: this.period,
      originaldocumentreference: this.originaldocumentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      eventcomment: this.eventcomment,
      promotionalevent: this.promotionalevent,
      miscellaneousevent: this.miscellaneousevent,
    };
  }

  static fromJSON(json: Retailevent): RetaileventClass {
    return new RetaileventClass(json);
  }
}
