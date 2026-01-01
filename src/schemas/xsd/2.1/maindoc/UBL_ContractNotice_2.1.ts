// Auto-generated from UBL-ContractNotice-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:ContractNotice-2

import { Periodtype, Signaturetype, Contractingpartytype, Customerpartytype, Partytype, Tenderingtermstype, Tenderingprocesstype, Procurementprojecttype, Procurementprojectlottype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Contractfolderidtype, Issuedatetype, Issuetimetype, Notetype, Requestedpublicationdatetype, Regulatorydomaintype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Contractnoticetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  requestedpublicationdate?: Requestedpublicationdatetype;
  regulatorydomain?: Regulatorydomaintype[];
  frequencyperiod?: Periodtype;
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype[];
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];
}


export class ContractnoticetypeClass implements Contractnoticetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  requestedpublicationdate?: Requestedpublicationdatetype;
  regulatorydomain?: Regulatorydomaintype[];
  frequencyperiod?: Periodtype;
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype[];
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];

  constructor(data: Partial<Contractnoticetype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.contractfolderid = data.contractfolderid ?? {} as Contractfolderidtype;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.requestedpublicationdate = data.requestedpublicationdate;
    this.regulatorydomain = data.regulatorydomain;
    this.frequencyperiod = data.frequencyperiod;
    this.signature = data.signature;
    this.contractingparty = data.contractingparty ?? {} as Contractingpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.receiverparty = data.receiverparty;
    this.tenderingterms = data.tenderingterms;
    this.tenderingprocess = data.tenderingprocess;
    this.procurementproject = data.procurementproject ?? {} as Procurementprojecttype;
    this.procurementprojectlot = data.procurementprojectlot;
  }

  toJSON(): Contractnoticetype {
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
      requestedpublicationdate: this.requestedpublicationdate,
      regulatorydomain: this.regulatorydomain,
      frequencyperiod: this.frequencyperiod,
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

  static fromJSON(json: Contractnoticetype): ContractnoticetypeClass {
    return new ContractnoticetypeClass(json);
  }
}

export interface Contractnotice {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  requestedpublicationdate?: Requestedpublicationdatetype;
  regulatorydomain?: Regulatorydomaintype[];
  frequencyperiod?: Periodtype;
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype[];
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];
}


export class ContractnoticeClass implements Contractnotice {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  contractfolderid: Contractfolderidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  requestedpublicationdate?: Requestedpublicationdatetype;
  regulatorydomain?: Regulatorydomaintype[];
  frequencyperiod?: Periodtype;
  signature?: Signaturetype[];
  contractingparty: Contractingpartytype;
  originatorcustomerparty?: Customerpartytype[];
  receiverparty?: Partytype;
  tenderingterms?: Tenderingtermstype;
  tenderingprocess?: Tenderingprocesstype;
  procurementproject: Procurementprojecttype;
  procurementprojectlot?: Procurementprojectlottype[];

  constructor(data: Partial<Contractnotice> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.contractfolderid = data.contractfolderid ?? {} as Contractfolderidtype;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.requestedpublicationdate = data.requestedpublicationdate;
    this.regulatorydomain = data.regulatorydomain;
    this.frequencyperiod = data.frequencyperiod;
    this.signature = data.signature;
    this.contractingparty = data.contractingparty ?? {} as Contractingpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.receiverparty = data.receiverparty;
    this.tenderingterms = data.tenderingterms;
    this.tenderingprocess = data.tenderingprocess;
    this.procurementproject = data.procurementproject ?? {} as Procurementprojecttype;
    this.procurementprojectlot = data.procurementprojectlot;
  }

  toJSON(): Contractnotice {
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
      requestedpublicationdate: this.requestedpublicationdate,
      regulatorydomain: this.regulatorydomain,
      frequencyperiod: this.frequencyperiod,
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

  static fromJSON(json: Contractnotice): ContractnoticeClass {
    return new ContractnoticeClass(json);
  }
}
