// Auto-generated from UBL-TradeItemLocationProfile-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:TradeItemLocationProfile-2

import {
  Periodtype,
  Documentreferencetype,
  Signaturetype,
  Partytype,
  Customerpartytype,
  Supplierpartytype,
  Itemmanagementprofiletype,
} from '../common/UBL_CommonAggregateComponents_2.1';
import {
  Ublversionidtype,
  Customizationidtype,
  Profileidtype,
  Profileexecutionidtype,
  Idtype,
  Copyindicatortype,
  Uuidtype,
  Issuedatetype,
  Issuetimetype,
  Notetype,
  Profilestatuscodetype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Tradeitemlocationprofiletype {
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
  profilestatuscode?: Profilestatuscodetype;
  period: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  itemmanagementprofile: Itemmanagementprofiletype[];
}

export class TradeitemlocationprofiletypeClass
  implements Tradeitemlocationprofiletype
{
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
  profilestatuscode?: Profilestatuscodetype;
  period: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  itemmanagementprofile: Itemmanagementprofiletype[];

  constructor(data: Partial<Tradeitemlocationprofiletype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.profilestatuscode = data.profilestatuscode;
    this.period = data.period ?? ({} as Periodtype);
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? ({} as Partytype);
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.itemmanagementprofile = data.itemmanagementprofile ?? [];
  }

  toJSON(): Tradeitemlocationprofiletype {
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
      profilestatuscode: this.profilestatuscode,
      period: this.period,
      documentreference: this.documentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      itemmanagementprofile: this.itemmanagementprofile,
    };
  }

  static fromJSON(
    json: Tradeitemlocationprofiletype,
  ): TradeitemlocationprofiletypeClass {
    return new TradeitemlocationprofiletypeClass(json);
  }
}

export interface Tradeitemlocationprofile {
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
  profilestatuscode?: Profilestatuscodetype;
  period: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  itemmanagementprofile: Itemmanagementprofiletype[];
}

export class TradeitemlocationprofileClass implements Tradeitemlocationprofile {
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
  profilestatuscode?: Profilestatuscodetype;
  period: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  itemmanagementprofile: Itemmanagementprofiletype[];

  constructor(data: Partial<Tradeitemlocationprofile> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.profilestatuscode = data.profilestatuscode;
    this.period = data.period ?? ({} as Periodtype);
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? ({} as Partytype);
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.itemmanagementprofile = data.itemmanagementprofile ?? [];
  }

  toJSON(): Tradeitemlocationprofile {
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
      profilestatuscode: this.profilestatuscode,
      period: this.period,
      documentreference: this.documentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      itemmanagementprofile: this.itemmanagementprofile,
    };
  }

  static fromJSON(
    json: Tradeitemlocationprofile,
  ): TradeitemlocationprofileClass {
    return new TradeitemlocationprofileClass(json);
  }
}
