// Auto-generated from UBL-TendererQualification-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:TendererQualification-2

import {
  Signaturetype,
  Tendererpartyqualificationtype,
  Contractingpartytype,
  Evidencetype,
  Documentreferencetype,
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
  Notetype,
  Versionidtype,
  Previousversionidtype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Tendererqualificationtype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  previousversionid?: Previousversionidtype;
  signature?: Signaturetype[];
  tendererpartyqualification: Tendererpartyqualificationtype[];
  contractingparty?: Contractingpartytype;
  evidence?: Evidencetype[];
  additionaldocumentreference?: Documentreferencetype[];
}

export class TendererqualificationtypeClass
  implements Tendererqualificationtype
{
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  previousversionid?: Previousversionidtype;
  signature?: Signaturetype[];
  tendererpartyqualification: Tendererpartyqualificationtype[];
  contractingparty?: Contractingpartytype;
  evidence?: Evidencetype[];
  additionaldocumentreference?: Documentreferencetype[];

  constructor(data: Partial<Tendererqualificationtype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.contractfolderid =
      data.contractfolderid ?? ({} as Contractfolderidtype);
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.versionid = data.versionid;
    this.previousversionid = data.previousversionid;
    this.signature = data.signature;
    this.tendererpartyqualification = data.tendererpartyqualification ?? [];
    this.contractingparty = data.contractingparty;
    this.evidence = data.evidence;
    this.additionaldocumentreference = data.additionaldocumentreference;
  }

  toJSON(): Tendererqualificationtype {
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
      note: this.note,
      versionid: this.versionid,
      previousversionid: this.previousversionid,
      signature: this.signature,
      tendererpartyqualification: this.tendererpartyqualification,
      contractingparty: this.contractingparty,
      evidence: this.evidence,
      additionaldocumentreference: this.additionaldocumentreference,
    };
  }

  static fromJSON(
    json: Tendererqualificationtype,
  ): TendererqualificationtypeClass {
    return new TendererqualificationtypeClass(json);
  }
}

export interface Tendererqualification {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  previousversionid?: Previousversionidtype;
  signature?: Signaturetype[];
  tendererpartyqualification: Tendererpartyqualificationtype[];
  contractingparty?: Contractingpartytype;
  evidence?: Evidencetype[];
  additionaldocumentreference?: Documentreferencetype[];
}

export class TendererqualificationClass implements Tendererqualification {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  previousversionid?: Previousversionidtype;
  signature?: Signaturetype[];
  tendererpartyqualification: Tendererpartyqualificationtype[];
  contractingparty?: Contractingpartytype;
  evidence?: Evidencetype[];
  additionaldocumentreference?: Documentreferencetype[];

  constructor(data: Partial<Tendererqualification> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.contractfolderid =
      data.contractfolderid ?? ({} as Contractfolderidtype);
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.versionid = data.versionid;
    this.previousversionid = data.previousversionid;
    this.signature = data.signature;
    this.tendererpartyqualification = data.tendererpartyqualification ?? [];
    this.contractingparty = data.contractingparty;
    this.evidence = data.evidence;
    this.additionaldocumentreference = data.additionaldocumentreference;
  }

  toJSON(): Tendererqualification {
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
      note: this.note,
      versionid: this.versionid,
      previousversionid: this.previousversionid,
      signature: this.signature,
      tendererpartyqualification: this.tendererpartyqualification,
      contractingparty: this.contractingparty,
      evidence: this.evidence,
      additionaldocumentreference: this.additionaldocumentreference,
    };
  }

  static fromJSON(json: Tendererqualification): TendererqualificationClass {
    return new TendererqualificationClass(json);
  }
}
