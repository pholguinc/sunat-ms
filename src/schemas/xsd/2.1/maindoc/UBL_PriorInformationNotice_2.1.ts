// Auto-generated from UBL-PriorInformationNotice-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:PriorInformationNotice-2

import { Documentreferencetype, Signaturetype, Contractingpartytype, Customerpartytype, Partytype, Tenderingtermstype, Tenderingprocesstype, Procurementprojecttype, Procurementprojectlottype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Contractfolderidtype, Issuedatetype, Issuetimetype, Notetype, Planneddatetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Priorinformationnoticetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid?: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  planneddate?: Planneddatetype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype[];
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject?: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];
}


export class PriorinformationnoticetypeClass implements Priorinformationnoticetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid?: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  planneddate?: Planneddatetype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype[];
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject?: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];

  constructor(data: Partial<Priorinformationnoticetype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.contractfolderid = data.contractfolderid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.planneddate = data.planneddate;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.contractingparty = data.contractingparty ?? {} as Contractingpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.receiverparty = data.receiverparty;
    this.tenderingterms = data.tenderingterms;
    this.tenderingprocess = data.tenderingprocess;
    this.procurementproject = data.procurementproject;
    this.procurementprojectlot = data.procurementprojectlot;
  }

  toJSON(): Priorinformationnoticetype {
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
      planneddate: this.planneddate,
      documentreference: this.documentreference,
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

  static fromJSON(json: Priorinformationnoticetype): PriorinformationnoticetypeClass {
    return new PriorinformationnoticetypeClass(json);
  }
}

export interface Priorinformationnotice {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid?: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  planneddate?: Planneddatetype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype[];
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject?: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];
}


export class PriorinformationnoticeClass implements Priorinformationnotice {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid?: Contractfolderidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  planneddate?: Planneddatetype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype[];
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject?: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];

  constructor(data: Partial<Priorinformationnotice> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.contractfolderid = data.contractfolderid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.planneddate = data.planneddate;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.contractingparty = data.contractingparty ?? {} as Contractingpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.receiverparty = data.receiverparty;
    this.tenderingterms = data.tenderingterms;
    this.tenderingprocess = data.tenderingprocess;
    this.procurementproject = data.procurementproject;
    this.procurementprojectlot = data.procurementprojectlot;
  }

  toJSON(): Priorinformationnotice {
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
      planneddate: this.planneddate,
      documentreference: this.documentreference,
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

  static fromJSON(json: Priorinformationnotice): PriorinformationnoticeClass {
    return new PriorinformationnoticeClass(json);
  }
}
