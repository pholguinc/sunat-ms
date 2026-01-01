// Auto-generated from UBL-CallForTenders-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:CallForTenders-2

import {
  Documentreferencetype,
  Signaturetype,
  Contractingpartytype,
  Customerpartytype,
  Partytype,
  Tenderingtermstype,
  Tenderingprocesstype,
  Procurementprojecttype,
  Procurementprojectlottype,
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
  Approvaldatetype,
  Issuedatetype,
  Issuetimetype,
  Notetype,
  Versionidtype,
  Previousversionidtype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Callfortenderstype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  approvaldate?: Approvaldatetype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  previousversionid?: Previousversionidtype;
  legaldocumentreference?: Documentreferencetype;
  technicaldocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype[];
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];
}

export class CallfortenderstypeClass implements Callfortenderstype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  approvaldate?: Approvaldatetype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  previousversionid?: Previousversionidtype;
  legaldocumentreference?: Documentreferencetype;
  technicaldocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype[];
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];

  constructor(data: Partial<Callfortenderstype> = {}) {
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
    this.approvaldate = data.approvaldate;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.versionid = data.versionid;
    this.previousversionid = data.previousversionid;
    this.legaldocumentreference = data.legaldocumentreference;
    this.technicaldocumentreference = data.technicaldocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.contractingparty =
      data.contractingparty ?? ({} as Contractingpartytype);
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.receiverparty = data.receiverparty;
    this.tenderingterms = data.tenderingterms;
    this.tenderingprocess = data.tenderingprocess;
    this.procurementproject =
      data.procurementproject ?? ({} as Procurementprojecttype);
    this.procurementprojectlot = data.procurementprojectlot;
  }

  toJSON(): Callfortenderstype {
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
      approvaldate: this.approvaldate,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      note: this.note,
      versionid: this.versionid,
      previousversionid: this.previousversionid,
      legaldocumentreference: this.legaldocumentreference,
      technicaldocumentreference: this.technicaldocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      contractingparty: this.contractingparty,
      originatorcustomerparty: this.originatorcustomerparty,
      receiverparty: this.receiverparty,
      tenderingterms: this.tenderingterms,
      tenderingprocess: this.tenderingprocess,
      procurementproject: this.procurementproject,
      procurementprojectlot: this.procurementprojectlot,
    };
  }

  static fromJSON(json: Callfortenderstype): CallfortenderstypeClass {
    return new CallfortenderstypeClass(json);
  }
}

export interface Callfortenders {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  approvaldate?: Approvaldatetype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  previousversionid?: Previousversionidtype;
  legaldocumentreference?: Documentreferencetype;
  technicaldocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype[];
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];
}

export class CallfortendersClass implements Callfortenders {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  approvaldate?: Approvaldatetype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  previousversionid?: Previousversionidtype;
  legaldocumentreference?: Documentreferencetype;
  technicaldocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype[];
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];

  constructor(data: Partial<Callfortenders> = {}) {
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
    this.approvaldate = data.approvaldate;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.versionid = data.versionid;
    this.previousversionid = data.previousversionid;
    this.legaldocumentreference = data.legaldocumentreference;
    this.technicaldocumentreference = data.technicaldocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.contractingparty =
      data.contractingparty ?? ({} as Contractingpartytype);
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.receiverparty = data.receiverparty;
    this.tenderingterms = data.tenderingterms;
    this.tenderingprocess = data.tenderingprocess;
    this.procurementproject =
      data.procurementproject ?? ({} as Procurementprojecttype);
    this.procurementprojectlot = data.procurementprojectlot;
  }

  toJSON(): Callfortenders {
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
      approvaldate: this.approvaldate,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      note: this.note,
      versionid: this.versionid,
      previousversionid: this.previousversionid,
      legaldocumentreference: this.legaldocumentreference,
      technicaldocumentreference: this.technicaldocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      contractingparty: this.contractingparty,
      originatorcustomerparty: this.originatorcustomerparty,
      receiverparty: this.receiverparty,
      tenderingterms: this.tenderingterms,
      tenderingprocess: this.tenderingprocess,
      procurementproject: this.procurementproject,
      procurementprojectlot: this.procurementprojectlot,
    };
  }

  static fromJSON(json: Callfortenders): CallfortendersClass {
    return new CallfortendersClass(json);
  }
}
