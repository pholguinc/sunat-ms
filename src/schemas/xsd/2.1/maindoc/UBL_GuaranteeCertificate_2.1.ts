// Auto-generated from UBL-GuaranteeCertificate-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:GuaranteeCertificate-2

import { Periodtype, Regulationtype, Documentreferencetype, Immobilizedsecuritytype, Signaturetype, Partytype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Contractfolderidtype, Issuedatetype, Issuetimetype, Guaranteetypecodetype, Purposetype, Liabilityamounttype, Constitutioncodetype, Notetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Guaranteecertificatetype {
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
  guaranteetypecode?: Guaranteetypecodetype;
  purpose?: Purposetype[];
  liabilityamount: Liabilityamounttype;
  constitutioncode?: Constitutioncodetype;
  note?: Notetype[];
  applicableperiod?: Periodtype;
  applicableregulation?: Regulationtype[];
  guaranteedocumentreference?: Documentreferencetype[];
  immobilizedsecurity?: Immobilizedsecuritytype[];
  signature: Signaturetype[];
  guarantorparty: Partytype;
  interestedparty: Partytype;
  beneficiaryparty?: Partytype;
}


export class GuaranteecertificatetypeClass implements Guaranteecertificatetype {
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
  guaranteetypecode?: Guaranteetypecodetype;
  purpose?: Purposetype[];
  liabilityamount: Liabilityamounttype;
  constitutioncode?: Constitutioncodetype;
  note?: Notetype[];
  applicableperiod?: Periodtype;
  applicableregulation?: Regulationtype[];
  guaranteedocumentreference?: Documentreferencetype[];
  immobilizedsecurity?: Immobilizedsecuritytype[];
  signature: Signaturetype[];
  guarantorparty: Partytype;
  interestedparty: Partytype;
  beneficiaryparty?: Partytype;

  constructor(data: Partial<Guaranteecertificatetype> = {}) {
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
    this.guaranteetypecode = data.guaranteetypecode;
    this.purpose = data.purpose;
    this.liabilityamount = data.liabilityamount ?? {} as Liabilityamounttype;
    this.constitutioncode = data.constitutioncode;
    this.note = data.note;
    this.applicableperiod = data.applicableperiod;
    this.applicableregulation = data.applicableregulation;
    this.guaranteedocumentreference = data.guaranteedocumentreference;
    this.immobilizedsecurity = data.immobilizedsecurity;
    this.signature = data.signature ?? [];
    this.guarantorparty = data.guarantorparty ?? {} as Partytype;
    this.interestedparty = data.interestedparty ?? {} as Partytype;
    this.beneficiaryparty = data.beneficiaryparty;
  }

  toJSON(): Guaranteecertificatetype {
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
      guaranteetypecode: this.guaranteetypecode,
      purpose: this.purpose,
      liabilityamount: this.liabilityamount,
      constitutioncode: this.constitutioncode,
      note: this.note,
      applicableperiod: this.applicableperiod,
      applicableregulation: this.applicableregulation,
      guaranteedocumentreference: this.guaranteedocumentreference,
      immobilizedsecurity: this.immobilizedsecurity,
      signature: this.signature,
      guarantorparty: this.guarantorparty,
      interestedparty: this.interestedparty,
      beneficiaryparty: this.beneficiaryparty,
    };
  }

  static fromJSON(json: Guaranteecertificatetype): GuaranteecertificatetypeClass {
    return new GuaranteecertificatetypeClass(json);
  }
}

export interface Guaranteecertificate {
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
  guaranteetypecode?: Guaranteetypecodetype;
  purpose?: Purposetype[];
  liabilityamount: Liabilityamounttype;
  constitutioncode?: Constitutioncodetype;
  note?: Notetype[];
  applicableperiod?: Periodtype;
  applicableregulation?: Regulationtype[];
  guaranteedocumentreference?: Documentreferencetype[];
  immobilizedsecurity?: Immobilizedsecuritytype[];
  signature: Signaturetype[];
  guarantorparty: Partytype;
  interestedparty: Partytype;
  beneficiaryparty?: Partytype;
}


export class GuaranteecertificateClass implements Guaranteecertificate {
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
  guaranteetypecode?: Guaranteetypecodetype;
  purpose?: Purposetype[];
  liabilityamount: Liabilityamounttype;
  constitutioncode?: Constitutioncodetype;
  note?: Notetype[];
  applicableperiod?: Periodtype;
  applicableregulation?: Regulationtype[];
  guaranteedocumentreference?: Documentreferencetype[];
  immobilizedsecurity?: Immobilizedsecuritytype[];
  signature: Signaturetype[];
  guarantorparty: Partytype;
  interestedparty: Partytype;
  beneficiaryparty?: Partytype;

  constructor(data: Partial<Guaranteecertificate> = {}) {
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
    this.guaranteetypecode = data.guaranteetypecode;
    this.purpose = data.purpose;
    this.liabilityamount = data.liabilityamount ?? {} as Liabilityamounttype;
    this.constitutioncode = data.constitutioncode;
    this.note = data.note;
    this.applicableperiod = data.applicableperiod;
    this.applicableregulation = data.applicableregulation;
    this.guaranteedocumentreference = data.guaranteedocumentreference;
    this.immobilizedsecurity = data.immobilizedsecurity;
    this.signature = data.signature ?? [];
    this.guarantorparty = data.guarantorparty ?? {} as Partytype;
    this.interestedparty = data.interestedparty ?? {} as Partytype;
    this.beneficiaryparty = data.beneficiaryparty;
  }

  toJSON(): Guaranteecertificate {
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
      guaranteetypecode: this.guaranteetypecode,
      purpose: this.purpose,
      liabilityamount: this.liabilityamount,
      constitutioncode: this.constitutioncode,
      note: this.note,
      applicableperiod: this.applicableperiod,
      applicableregulation: this.applicableregulation,
      guaranteedocumentreference: this.guaranteedocumentreference,
      immobilizedsecurity: this.immobilizedsecurity,
      signature: this.signature,
      guarantorparty: this.guarantorparty,
      interestedparty: this.interestedparty,
      beneficiaryparty: this.beneficiaryparty,
    };
  }

  static fromJSON(json: Guaranteecertificate): GuaranteecertificateClass {
    return new GuaranteecertificateClass(json);
  }
}
