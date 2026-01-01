// Auto-generated from UBL-Tender-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:Tender-2

import {
  Periodtype,
  Documentreferencetype,
  Signaturetype,
  Partytype,
  Contractingpartytype,
  Customerpartytype,
  Tenderedprojecttype,
} from '../common/UBL_CommonAggregateComponents_2.1';
import {
  Ublversionidtype,
  Customizationidtype,
  Profileidtype,
  Profileexecutionidtype,
  Idtype,
  Copyindicatortype,
  Uuidtype,
  Tendertypecodetype,
  Contractfolderidtype,
  Issuedatetype,
  Issuetimetype,
  Contractnametype,
  Notetype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Tendertype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  tendertypecode?: Tendertypecodetype;
  contractfolderid: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  contractname?: Contractnametype[];
  note?: Notetype[];
  validityperiod?: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  tendererparty: Partytype;
  tendererqualificationdocumentreference?: Documentreferencetype;
  subcontractorparty?: Partytype[];
  contractingparty?: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype;
  tenderedproject: Tenderedprojecttype[];
}

export class TendertypeClass implements Tendertype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  tendertypecode?: Tendertypecodetype;
  contractfolderid: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  contractname?: Contractnametype[];
  note?: Notetype[];
  validityperiod?: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  tendererparty: Partytype;
  tendererqualificationdocumentreference?: Documentreferencetype;
  subcontractorparty?: Partytype[];
  contractingparty?: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype;
  tenderedproject: Tenderedprojecttype[];

  constructor(data: Partial<Tendertype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.tendertypecode = data.tendertypecode;
    this.contractfolderid =
      data.contractfolderid ?? ({} as Contractfolderidtype);
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.contractname = data.contractname;
    this.note = data.note;
    this.validityperiod = data.validityperiod;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.tendererparty = data.tendererparty ?? ({} as Partytype);
    this.tendererqualificationdocumentreference =
      data.tendererqualificationdocumentreference;
    this.subcontractorparty = data.subcontractorparty;
    this.contractingparty = data.contractingparty;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.tenderedproject = data.tenderedproject ?? [];
  }

  toJSON(): Tendertype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      tendertypecode: this.tendertypecode,
      contractfolderid: this.contractfolderid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      contractname: this.contractname,
      note: this.note,
      validityperiod: this.validityperiod,
      documentreference: this.documentreference,
      signature: this.signature,
      tendererparty: this.tendererparty,
      tendererqualificationdocumentreference:
        this.tendererqualificationdocumentreference,
      subcontractorparty: this.subcontractorparty,
      contractingparty: this.contractingparty,
      originatorcustomerparty: this.originatorcustomerparty,
      tenderedproject: this.tenderedproject,
    };
  }

  static fromJSON(json: Tendertype): TendertypeClass {
    return new TendertypeClass(json);
  }
}

export interface Tender {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  tendertypecode?: Tendertypecodetype;
  contractfolderid: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  contractname?: Contractnametype[];
  note?: Notetype[];
  validityperiod?: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  tendererparty: Partytype;
  tendererqualificationdocumentreference?: Documentreferencetype;
  subcontractorparty?: Partytype[];
  contractingparty?: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype;
  tenderedproject: Tenderedprojecttype[];
}

export class TenderClass implements Tender {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  tendertypecode?: Tendertypecodetype;
  contractfolderid: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  contractname?: Contractnametype[];
  note?: Notetype[];
  validityperiod?: Periodtype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  tendererparty: Partytype;
  tendererqualificationdocumentreference?: Documentreferencetype;
  subcontractorparty?: Partytype[];
  contractingparty?: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype;
  tenderedproject: Tenderedprojecttype[];

  constructor(data: Partial<Tender> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.tendertypecode = data.tendertypecode;
    this.contractfolderid =
      data.contractfolderid ?? ({} as Contractfolderidtype);
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.contractname = data.contractname;
    this.note = data.note;
    this.validityperiod = data.validityperiod;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.tendererparty = data.tendererparty ?? ({} as Partytype);
    this.tendererqualificationdocumentreference =
      data.tendererqualificationdocumentreference;
    this.subcontractorparty = data.subcontractorparty;
    this.contractingparty = data.contractingparty;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.tenderedproject = data.tenderedproject ?? [];
  }

  toJSON(): Tender {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      tendertypecode: this.tendertypecode,
      contractfolderid: this.contractfolderid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      contractname: this.contractname,
      note: this.note,
      validityperiod: this.validityperiod,
      documentreference: this.documentreference,
      signature: this.signature,
      tendererparty: this.tendererparty,
      tendererqualificationdocumentreference:
        this.tendererqualificationdocumentreference,
      subcontractorparty: this.subcontractorparty,
      contractingparty: this.contractingparty,
      originatorcustomerparty: this.originatorcustomerparty,
      tenderedproject: this.tenderedproject,
    };
  }

  static fromJSON(json: Tender): TenderClass {
    return new TenderClass(json);
  }
}
