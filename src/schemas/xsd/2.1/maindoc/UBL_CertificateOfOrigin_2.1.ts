// Auto-generated from UBL-CertificateOfOrigin-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:CertificateOfOrigin-2

import { Signaturetype, Partytype, Endorserpartytype, Certificateoforiginapplicationtype, Endorsementtype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Uuidtype, Issuedatetype, Issuetimetype, Descriptiontype, Notetype, Versionidtype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Certificateoforigintype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  description?: Descriptiontype[];
  note?: Notetype[];
  versionid?: Versionidtype;
  signature?: Signaturetype[];
  exporterparty?: Partytype;
  importerparty?: Partytype;
  endorserparty?: Endorserpartytype[];
  certificateoforiginapplication: Certificateoforiginapplicationtype;
  issuerendorsement: Endorsementtype;
  embassyendorsement?: Endorsementtype;
  insuranceendorsement?: Endorsementtype;
}


export class CertificateoforigintypeClass implements Certificateoforigintype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  description?: Descriptiontype[];
  note?: Notetype[];
  versionid?: Versionidtype;
  signature?: Signaturetype[];
  exporterparty?: Partytype;
  importerparty?: Partytype;
  endorserparty?: Endorserpartytype[];
  certificateoforiginapplication: Certificateoforiginapplicationtype;
  issuerendorsement: Endorsementtype;
  embassyendorsement?: Endorsementtype;
  insuranceendorsement?: Endorsementtype;

  constructor(data: Partial<Certificateoforigintype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.description = data.description;
    this.note = data.note;
    this.versionid = data.versionid;
    this.signature = data.signature;
    this.exporterparty = data.exporterparty;
    this.importerparty = data.importerparty;
    this.endorserparty = data.endorserparty;
    this.certificateoforiginapplication = data.certificateoforiginapplication ?? {} as Certificateoforiginapplicationtype;
    this.issuerendorsement = data.issuerendorsement ?? {} as Endorsementtype;
    this.embassyendorsement = data.embassyendorsement;
    this.insuranceendorsement = data.insuranceendorsement;
  }

  toJSON(): Certificateoforigintype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      description: this.description,
      note: this.note,
      versionid: this.versionid,
      signature: this.signature,
      exporterparty: this.exporterparty,
      importerparty: this.importerparty,
      endorserparty: this.endorserparty,
      certificateoforiginapplication: this.certificateoforiginapplication,
      issuerendorsement: this.issuerendorsement,
      embassyendorsement: this.embassyendorsement,
      insuranceendorsement: this.insuranceendorsement,
    };
  }

  static fromJSON(json: Certificateoforigintype): CertificateoforigintypeClass {
    return new CertificateoforigintypeClass(json);
  }
}

export interface Certificateoforigin {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  description?: Descriptiontype[];
  note?: Notetype[];
  versionid?: Versionidtype;
  signature?: Signaturetype[];
  exporterparty?: Partytype;
  importerparty?: Partytype;
  endorserparty?: Endorserpartytype[];
  certificateoforiginapplication: Certificateoforiginapplicationtype;
  issuerendorsement: Endorsementtype;
  embassyendorsement?: Endorsementtype;
  insuranceendorsement?: Endorsementtype;
}


export class CertificateoforiginClass implements Certificateoforigin {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  description?: Descriptiontype[];
  note?: Notetype[];
  versionid?: Versionidtype;
  signature?: Signaturetype[];
  exporterparty?: Partytype;
  importerparty?: Partytype;
  endorserparty?: Endorserpartytype[];
  certificateoforiginapplication: Certificateoforiginapplicationtype;
  issuerendorsement: Endorsementtype;
  embassyendorsement?: Endorsementtype;
  insuranceendorsement?: Endorsementtype;

  constructor(data: Partial<Certificateoforigin> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.description = data.description;
    this.note = data.note;
    this.versionid = data.versionid;
    this.signature = data.signature;
    this.exporterparty = data.exporterparty;
    this.importerparty = data.importerparty;
    this.endorserparty = data.endorserparty;
    this.certificateoforiginapplication = data.certificateoforiginapplication ?? {} as Certificateoforiginapplicationtype;
    this.issuerendorsement = data.issuerendorsement ?? {} as Endorsementtype;
    this.embassyendorsement = data.embassyendorsement;
    this.insuranceendorsement = data.insuranceendorsement;
  }

  toJSON(): Certificateoforigin {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      description: this.description,
      note: this.note,
      versionid: this.versionid,
      signature: this.signature,
      exporterparty: this.exporterparty,
      importerparty: this.importerparty,
      endorserparty: this.endorserparty,
      certificateoforiginapplication: this.certificateoforiginapplication,
      issuerendorsement: this.issuerendorsement,
      embassyendorsement: this.embassyendorsement,
      insuranceendorsement: this.insuranceendorsement,
    };
  }

  static fromJSON(json: Certificateoforigin): CertificateoforiginClass {
    return new CertificateoforiginClass(json);
  }
}
