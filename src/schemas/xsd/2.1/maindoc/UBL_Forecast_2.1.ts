// Auto-generated from UBL-Forecast-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:Forecast-2

import { Periodtype, Documentreferencetype, Signaturetype, Partytype, Customerpartytype, Supplierpartytype, Forecastlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Versionidtype, Basedonconsensusindicatortype, Forecastpurposecodetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Forecasttype {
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
  versionid?: Versionidtype;
  basedonconsensusindicator?: Basedonconsensusindicatortype;
  forecastpurposecode: Forecastpurposecodetype;
  forecastperiod: Periodtype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  forecastline: Forecastlinetype[];
}


export class ForecasttypeClass implements Forecasttype {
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
  versionid?: Versionidtype;
  basedonconsensusindicator?: Basedonconsensusindicatortype;
  forecastpurposecode: Forecastpurposecodetype;
  forecastperiod: Periodtype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  forecastline: Forecastlinetype[];

  constructor(data: Partial<Forecasttype> = {}) {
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
    this.versionid = data.versionid;
    this.basedonconsensusindicator = data.basedonconsensusindicator;
    this.forecastpurposecode = data.forecastpurposecode ?? {} as Forecastpurposecodetype;
    this.forecastperiod = data.forecastperiod ?? {} as Periodtype;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.forecastline = data.forecastline ?? [];
  }

  toJSON(): Forecasttype {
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
      versionid: this.versionid,
      basedonconsensusindicator: this.basedonconsensusindicator,
      forecastpurposecode: this.forecastpurposecode,
      forecastperiod: this.forecastperiod,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      forecastline: this.forecastline,
    };
  }

  static fromJSON(json: Forecasttype): ForecasttypeClass {
    return new ForecasttypeClass(json);
  }
}

export interface Forecast {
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
  versionid?: Versionidtype;
  basedonconsensusindicator?: Basedonconsensusindicatortype;
  forecastpurposecode: Forecastpurposecodetype;
  forecastperiod: Periodtype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  forecastline: Forecastlinetype[];
}


export class ForecastClass implements Forecast {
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
  versionid?: Versionidtype;
  basedonconsensusindicator?: Basedonconsensusindicatortype;
  forecastpurposecode: Forecastpurposecodetype;
  forecastperiod: Periodtype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  forecastline: Forecastlinetype[];

  constructor(data: Partial<Forecast> = {}) {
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
    this.versionid = data.versionid;
    this.basedonconsensusindicator = data.basedonconsensusindicator;
    this.forecastpurposecode = data.forecastpurposecode ?? {} as Forecastpurposecodetype;
    this.forecastperiod = data.forecastperiod ?? {} as Periodtype;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.forecastline = data.forecastline ?? [];
  }

  toJSON(): Forecast {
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
      versionid: this.versionid,
      basedonconsensusindicator: this.basedonconsensusindicator,
      forecastpurposecode: this.forecastpurposecode,
      forecastperiod: this.forecastperiod,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      forecastline: this.forecastline,
    };
  }

  static fromJSON(json: Forecast): ForecastClass {
    return new ForecastClass(json);
  }
}
