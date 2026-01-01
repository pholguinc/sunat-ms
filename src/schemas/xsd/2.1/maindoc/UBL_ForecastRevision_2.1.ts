// Auto-generated from UBL-ForecastRevision-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:ForecastRevision-2

import { Periodtype, Documentreferencetype, Signaturetype, Partytype, Customerpartytype, Supplierpartytype, Forecastrevisionlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Sequencenumberidtype, Revisionstatuscodetype, Purposecodetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Forecastrevisiontype {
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
  sequencenumberid: Sequencenumberidtype;
  revisionstatuscode?: Revisionstatuscodetype;
  purposecode?: Purposecodetype;
  forecastperiod: Periodtype;
  originaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  forecastrevisionline: Forecastrevisionlinetype[];
}


export class ForecastrevisiontypeClass implements Forecastrevisiontype {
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
  sequencenumberid: Sequencenumberidtype;
  revisionstatuscode?: Revisionstatuscodetype;
  purposecode?: Purposecodetype;
  forecastperiod: Periodtype;
  originaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  forecastrevisionline: Forecastrevisionlinetype[];

  constructor(data: Partial<Forecastrevisiontype> = {}) {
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
    this.sequencenumberid = data.sequencenumberid ?? {} as Sequencenumberidtype;
    this.revisionstatuscode = data.revisionstatuscode;
    this.purposecode = data.purposecode;
    this.forecastperiod = data.forecastperiod ?? {} as Periodtype;
    this.originaldocumentreference = data.originaldocumentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.forecastrevisionline = data.forecastrevisionline ?? [];
  }

  toJSON(): Forecastrevisiontype {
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
      sequencenumberid: this.sequencenumberid,
      revisionstatuscode: this.revisionstatuscode,
      purposecode: this.purposecode,
      forecastperiod: this.forecastperiod,
      originaldocumentreference: this.originaldocumentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      forecastrevisionline: this.forecastrevisionline,
    };
  }

  static fromJSON(json: Forecastrevisiontype): ForecastrevisiontypeClass {
    return new ForecastrevisiontypeClass(json);
  }
}

export interface Forecastrevision {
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
  sequencenumberid: Sequencenumberidtype;
  revisionstatuscode?: Revisionstatuscodetype;
  purposecode?: Purposecodetype;
  forecastperiod: Periodtype;
  originaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  forecastrevisionline: Forecastrevisionlinetype[];
}


export class ForecastrevisionClass implements Forecastrevision {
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
  sequencenumberid: Sequencenumberidtype;
  revisionstatuscode?: Revisionstatuscodetype;
  purposecode?: Purposecodetype;
  forecastperiod: Periodtype;
  originaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  forecastrevisionline: Forecastrevisionlinetype[];

  constructor(data: Partial<Forecastrevision> = {}) {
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
    this.sequencenumberid = data.sequencenumberid ?? {} as Sequencenumberidtype;
    this.revisionstatuscode = data.revisionstatuscode;
    this.purposecode = data.purposecode;
    this.forecastperiod = data.forecastperiod ?? {} as Periodtype;
    this.originaldocumentreference = data.originaldocumentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.forecastrevisionline = data.forecastrevisionline ?? [];
  }

  toJSON(): Forecastrevision {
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
      sequencenumberid: this.sequencenumberid,
      revisionstatuscode: this.revisionstatuscode,
      purposecode: this.purposecode,
      forecastperiod: this.forecastperiod,
      originaldocumentreference: this.originaldocumentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      forecastrevisionline: this.forecastrevisionline,
    };
  }

  static fromJSON(json: Forecastrevision): ForecastrevisionClass {
    return new ForecastrevisionClass(json);
  }
}
