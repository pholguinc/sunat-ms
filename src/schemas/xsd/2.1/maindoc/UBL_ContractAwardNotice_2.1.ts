// Auto-generated from UBL-ContractAwardNotice-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:ContractAwardNotice-2

import { Documentreferencetype, Signaturetype, Contractingpartytype, Customerpartytype, Partytype, Tenderingtermstype, Tenderingprocesstype, Procurementprojecttype, Procurementprojectlottype, Tenderresulttype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Contractfolderidtype, Issuedatetype, Issuetimetype, Notetype, Regulatorydomaintype, Publishawardindicatortype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Contractawardnoticetype {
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
  note?: Notetype[];
  regulatorydomain?: Regulatorydomaintype[];
  publishawardindicator?: Publishawardindicatortype;
  previousdocumentreference?: Documentreferencetype[];
  minutesdocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype;
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject?: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];
  tenderresult: Tenderresulttype[];
}


export class ContractawardnoticetypeClass implements Contractawardnoticetype {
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
  note?: Notetype[];
  regulatorydomain?: Regulatorydomaintype[];
  publishawardindicator?: Publishawardindicatortype;
  previousdocumentreference?: Documentreferencetype[];
  minutesdocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype;
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject?: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];
  tenderresult: Tenderresulttype[];

  constructor(data: Partial<Contractawardnoticetype> = {}) {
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
    this.note = data.note;
    this.regulatorydomain = data.regulatorydomain;
    this.publishawardindicator = data.publishawardindicator;
    this.previousdocumentreference = data.previousdocumentreference;
    this.minutesdocumentreference = data.minutesdocumentreference;
    this.signature = data.signature;
    this.contractingparty = data.contractingparty ?? {} as Contractingpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.receiverparty = data.receiverparty;
    this.tenderingterms = data.tenderingterms;
    this.tenderingprocess = data.tenderingprocess;
    this.procurementproject = data.procurementproject;
    this.procurementprojectlot = data.procurementprojectlot;
    this.tenderresult = data.tenderresult ?? [];
  }

  toJSON(): Contractawardnoticetype {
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
      regulatorydomain: this.regulatorydomain,
      publishawardindicator: this.publishawardindicator,
      previousdocumentreference: this.previousdocumentreference,
      minutesdocumentreference: this.minutesdocumentreference,
      signature: this.signature,
      contractingparty: this.contractingparty,
      originatorcustomerparty: this.originatorcustomerparty,
      receiverparty: this.receiverparty,
      tenderingterms: this.tenderingterms,
      tenderingprocess: this.tenderingprocess,
      procurementproject: this.procurementproject,
      procurementprojectlot: this.procurementprojectlot,
      tenderresult: this.tenderresult,
    };
  }

  static fromJSON(json: Contractawardnoticetype): ContractawardnoticetypeClass {
    return new ContractawardnoticetypeClass(json);
  }
}

export interface Contractawardnotice {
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
  note?: Notetype[];
  regulatorydomain?: Regulatorydomaintype[];
  publishawardindicator?: Publishawardindicatortype;
  previousdocumentreference?: Documentreferencetype[];
  minutesdocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype;
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject?: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];
  tenderresult: Tenderresulttype[];
}


export class ContractawardnoticeClass implements Contractawardnotice {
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
  note?: Notetype[];
  regulatorydomain?: Regulatorydomaintype[];
  publishawardindicator?: Publishawardindicatortype;
  previousdocumentreference?: Documentreferencetype[];
  minutesdocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype;
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject?: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];
  tenderresult: Tenderresulttype[];

  constructor(data: Partial<Contractawardnotice> = {}) {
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
    this.note = data.note;
    this.regulatorydomain = data.regulatorydomain;
    this.publishawardindicator = data.publishawardindicator;
    this.previousdocumentreference = data.previousdocumentreference;
    this.minutesdocumentreference = data.minutesdocumentreference;
    this.signature = data.signature;
    this.contractingparty = data.contractingparty ?? {} as Contractingpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.receiverparty = data.receiverparty;
    this.tenderingterms = data.tenderingterms;
    this.tenderingprocess = data.tenderingprocess;
    this.procurementproject = data.procurementproject;
    this.procurementprojectlot = data.procurementprojectlot;
    this.tenderresult = data.tenderresult ?? [];
  }

  toJSON(): Contractawardnotice {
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
      regulatorydomain: this.regulatorydomain,
      publishawardindicator: this.publishawardindicator,
      previousdocumentreference: this.previousdocumentreference,
      minutesdocumentreference: this.minutesdocumentreference,
      signature: this.signature,
      contractingparty: this.contractingparty,
      originatorcustomerparty: this.originatorcustomerparty,
      receiverparty: this.receiverparty,
      tenderingterms: this.tenderingterms,
      tenderingprocess: this.tenderingprocess,
      procurementproject: this.procurementproject,
      procurementprojectlot: this.procurementprojectlot,
      tenderresult: this.tenderresult,
    };
  }

  static fromJSON(json: Contractawardnotice): ContractawardnoticeClass {
    return new ContractawardnoticeClass(json);
  }
}
