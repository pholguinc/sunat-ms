// Auto-generated from UBL-XAdESv132-2.1.xsd
// Namespace: http://uri.etsi.org/01903/v1.3.2#

import { Signaturetype } from "./UBL_CommonAggregateComponents_2.1";
import { Canonicalizationmethodtype } from "./UBL_CommonBasicComponents_2.1";
import { Digestmethodtype, X509issuerserialtype, Transformstype } from "./UBL_xmldsig_core_schema_2.1";

export interface Anytype {
  unknown?: any;
}


export class AnytypeClass implements Anytype {
  unknown?: any;

  constructor(data: Partial<Anytype> = {}) {
    this.unknown = data.unknown;
  }

  toJSON(): Anytype {
    return {
      unknown: this.unknown,
    };
  }

  static fromJSON(json: Anytype): AnytypeClass {
    return new AnytypeClass(json);
  }
}

export interface Objectidentifiertype {
  identifier: Identifiertype;
  description?: string;
  documentationreferences?: Documentationreferencestype;
}


export class ObjectidentifiertypeClass implements Objectidentifiertype {
  identifier: Identifiertype;
  description?: string;
  documentationreferences?: Documentationreferencestype;

  constructor(data: Partial<Objectidentifiertype> = {}) {
    this.identifier = data.identifier ?? {} as Identifiertype;
    this.description = data.description;
    this.documentationreferences = data.documentationreferences;
  }

  toJSON(): Objectidentifiertype {
    return {
      identifier: this.identifier,
      description: this.description,
      documentationreferences: this.documentationreferences,
    };
  }

  static fromJSON(json: Objectidentifiertype): ObjectidentifiertypeClass {
    return new ObjectidentifiertypeClass(json);
  }
}

export interface Qualifiertype {
  value: string;
}


export class QualifiertypeClass implements Qualifiertype {
  value: string;

  constructor(data: Partial<Qualifiertype> = {}) {
    this.value = data.value ?? "";
  }

  toJSON(): Qualifiertype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Qualifiertype): QualifiertypeClass {
    return new QualifiertypeClass(json);
  }
}

export interface Identifiertype {
  qualifier?: any;
}


export class IdentifiertypeClass implements Identifiertype {
  qualifier?: any;

  constructor(data: Partial<Identifiertype> = {}) {
    this.qualifier = data.qualifier;
  }

  toJSON(): Identifiertype {
    return {
      qualifier: this.qualifier,
    };
  }

  static fromJSON(json: Identifiertype): IdentifiertypeClass {
    return new IdentifiertypeClass(json);
  }
}

export interface Documentationreferencestype {
  documentationreference: string;
}


export class DocumentationreferencestypeClass implements Documentationreferencestype {
  documentationreference: string;

  constructor(data: Partial<Documentationreferencestype> = {}) {
    this.documentationreference = data.documentationreference ?? "";
  }

  toJSON(): Documentationreferencestype {
    return {
      documentationreference: this.documentationreference,
    };
  }

  static fromJSON(json: Documentationreferencestype): DocumentationreferencestypeClass {
    return new DocumentationreferencestypeClass(json);
  }
}

export interface Encapsulatedpkidatatype {
  id?: any;
  encoding?: string;
}


export class EncapsulatedpkidatatypeClass implements Encapsulatedpkidatatype {
  id?: any;
  encoding?: string;

  constructor(data: Partial<Encapsulatedpkidatatype> = {}) {
    this.id = data.id;
    this.encoding = data.encoding;
  }

  toJSON(): Encapsulatedpkidatatype {
    return {
      id: this.id,
      encoding: this.encoding,
    };
  }

  static fromJSON(json: Encapsulatedpkidatatype): EncapsulatedpkidatatypeClass {
    return new EncapsulatedpkidatatypeClass(json);
  }
}

export interface Includetype {
  uri: string;
  referenceddata?: boolean;
}


export class IncludetypeClass implements Includetype {
  uri: string;
  referenceddata?: boolean;

  constructor(data: Partial<Includetype> = {}) {
    this.uri = data.uri ?? "";
    this.referenceddata = data.referenceddata;
  }

  toJSON(): Includetype {
    return {
      uri: this.uri,
      referenceddata: this.referenceddata,
    };
  }

  static fromJSON(json: Includetype): IncludetypeClass {
    return new IncludetypeClass(json);
  }
}

export interface Referenceinfotype {
  id?: any;
  uri?: string;
  digestmethod: Digestmethodtype;
  digestvalue: any;
}


export class ReferenceinfotypeClass implements Referenceinfotype {
  id?: any;
  uri?: string;
  digestmethod: Digestmethodtype;
  digestvalue: any;

  constructor(data: Partial<Referenceinfotype> = {}) {
    this.id = data.id;
    this.uri = data.uri;
    this.digestmethod = data.digestmethod ?? {} as Digestmethodtype;
    this.digestvalue = data.digestvalue ?? undefined;
  }

  toJSON(): Referenceinfotype {
    return {
      id: this.id,
      uri: this.uri,
      digestmethod: this.digestmethod,
      digestvalue: this.digestvalue,
    };
  }

  static fromJSON(json: Referenceinfotype): ReferenceinfotypeClass {
    return new ReferenceinfotypeClass(json);
  }
}

export interface Generictimestamptype {
  id?: any;
  include?: Includetype[];
  referenceinfo: Referenceinfotype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;
}


export class GenerictimestamptypeClass implements Generictimestamptype {
  id?: any;
  include?: Includetype[];
  referenceinfo: Referenceinfotype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;

  constructor(data: Partial<Generictimestamptype> = {}) {
    this.id = data.id;
    this.include = data.include;
    this.referenceinfo = data.referenceinfo ?? [];
    this.canonicalizationmethod = data.canonicalizationmethod;
    this.encapsulatedtimestamp = data.encapsulatedtimestamp ?? {} as Encapsulatedpkidatatype;
    this.xmltimestamp = data.xmltimestamp ?? {} as Anytype;
  }

  toJSON(): Generictimestamptype {
    return {
      id: this.id,
      include: this.include,
      referenceinfo: this.referenceinfo,
      canonicalizationmethod: this.canonicalizationmethod,
      encapsulatedtimestamp: this.encapsulatedtimestamp,
      xmltimestamp: this.xmltimestamp,
    };
  }

  static fromJSON(json: Generictimestamptype): GenerictimestamptypeClass {
    return new GenerictimestamptypeClass(json);
  }
}

export interface Xadestimestamptype {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;
}


export class XadestimestamptypeClass implements Xadestimestamptype {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;

  constructor(data: Partial<Xadestimestamptype> = {}) {
    this.id = data.id;
    this.include = data.include;
    this.canonicalizationmethod = data.canonicalizationmethod;
    this.encapsulatedtimestamp = data.encapsulatedtimestamp ?? {} as Encapsulatedpkidatatype;
    this.xmltimestamp = data.xmltimestamp ?? {} as Anytype;
  }

  toJSON(): Xadestimestamptype {
    return {
      id: this.id,
      include: this.include,
      canonicalizationmethod: this.canonicalizationmethod,
      encapsulatedtimestamp: this.encapsulatedtimestamp,
      xmltimestamp: this.xmltimestamp,
    };
  }

  static fromJSON(json: Xadestimestamptype): XadestimestamptypeClass {
    return new XadestimestamptypeClass(json);
  }
}

export interface Othertimestamptype {
  id?: any;
  referenceinfo: Referenceinfotype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;
}


export class OthertimestamptypeClass implements Othertimestamptype {
  id?: any;
  referenceinfo: Referenceinfotype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;

  constructor(data: Partial<Othertimestamptype> = {}) {
    this.id = data.id;
    this.referenceinfo = data.referenceinfo ?? [];
    this.canonicalizationmethod = data.canonicalizationmethod;
    this.encapsulatedtimestamp = data.encapsulatedtimestamp ?? {} as Encapsulatedpkidatatype;
    this.xmltimestamp = data.xmltimestamp ?? {} as Anytype;
  }

  toJSON(): Othertimestamptype {
    return {
      id: this.id,
      referenceinfo: this.referenceinfo,
      canonicalizationmethod: this.canonicalizationmethod,
      encapsulatedtimestamp: this.encapsulatedtimestamp,
      xmltimestamp: this.xmltimestamp,
    };
  }

  static fromJSON(json: Othertimestamptype): OthertimestamptypeClass {
    return new OthertimestamptypeClass(json);
  }
}

export interface Qualifyingpropertiestype {
  target: string;
  id?: any;
  signedproperties?: Signedpropertiestype;
  unsignedproperties?: Unsignedpropertiestype;
}


export class QualifyingpropertiestypeClass implements Qualifyingpropertiestype {
  target: string;
  id?: any;
  signedproperties?: Signedpropertiestype;
  unsignedproperties?: Unsignedpropertiestype;

  constructor(data: Partial<Qualifyingpropertiestype> = {}) {
    this.target = data.target ?? "";
    this.id = data.id;
    this.signedproperties = data.signedproperties;
    this.unsignedproperties = data.unsignedproperties;
  }

  toJSON(): Qualifyingpropertiestype {
    return {
      target: this.target,
      id: this.id,
      signedproperties: this.signedproperties,
      unsignedproperties: this.unsignedproperties,
    };
  }

  static fromJSON(json: Qualifyingpropertiestype): QualifyingpropertiestypeClass {
    return new QualifyingpropertiestypeClass(json);
  }
}

export interface Signedpropertiestype {
  id?: any;
  signedsignatureproperties?: Signedsignaturepropertiestype;
  signeddataobjectproperties?: Signeddataobjectpropertiestype;
}


export class SignedpropertiestypeClass implements Signedpropertiestype {
  id?: any;
  signedsignatureproperties?: Signedsignaturepropertiestype;
  signeddataobjectproperties?: Signeddataobjectpropertiestype;

  constructor(data: Partial<Signedpropertiestype> = {}) {
    this.id = data.id;
    this.signedsignatureproperties = data.signedsignatureproperties;
    this.signeddataobjectproperties = data.signeddataobjectproperties;
  }

  toJSON(): Signedpropertiestype {
    return {
      id: this.id,
      signedsignatureproperties: this.signedsignatureproperties,
      signeddataobjectproperties: this.signeddataobjectproperties,
    };
  }

  static fromJSON(json: Signedpropertiestype): SignedpropertiestypeClass {
    return new SignedpropertiestypeClass(json);
  }
}

export interface Unsignedpropertiestype {
  id?: any;
  unsignedsignatureproperties?: Unsignedsignaturepropertiestype;
  unsigneddataobjectproperties?: Unsigneddataobjectpropertiestype;
}


export class UnsignedpropertiestypeClass implements Unsignedpropertiestype {
  id?: any;
  unsignedsignatureproperties?: Unsignedsignaturepropertiestype;
  unsigneddataobjectproperties?: Unsigneddataobjectpropertiestype;

  constructor(data: Partial<Unsignedpropertiestype> = {}) {
    this.id = data.id;
    this.unsignedsignatureproperties = data.unsignedsignatureproperties;
    this.unsigneddataobjectproperties = data.unsigneddataobjectproperties;
  }

  toJSON(): Unsignedpropertiestype {
    return {
      id: this.id,
      unsignedsignatureproperties: this.unsignedsignatureproperties,
      unsigneddataobjectproperties: this.unsigneddataobjectproperties,
    };
  }

  static fromJSON(json: Unsignedpropertiestype): UnsignedpropertiestypeClass {
    return new UnsignedpropertiestypeClass(json);
  }
}

export interface Signedsignaturepropertiestype {
  id?: any;
  signingtime?: Date;
  signingcertificate?: Certidlisttype;
  signaturepolicyidentifier?: Signaturepolicyidentifiertype;
  signatureproductionplace?: Signatureproductionplacetype;
  signerrole?: Signerroletype;
}


export class SignedsignaturepropertiestypeClass implements Signedsignaturepropertiestype {
  id?: any;
  signingtime?: Date;
  signingcertificate?: Certidlisttype;
  signaturepolicyidentifier?: Signaturepolicyidentifiertype;
  signatureproductionplace?: Signatureproductionplacetype;
  signerrole?: Signerroletype;

  constructor(data: Partial<Signedsignaturepropertiestype> = {}) {
    this.id = data.id;
    this.signingtime = data.signingtime;
    this.signingcertificate = data.signingcertificate;
    this.signaturepolicyidentifier = data.signaturepolicyidentifier;
    this.signatureproductionplace = data.signatureproductionplace;
    this.signerrole = data.signerrole;
  }

  toJSON(): Signedsignaturepropertiestype {
    return {
      id: this.id,
      signingtime: this.signingtime,
      signingcertificate: this.signingcertificate,
      signaturepolicyidentifier: this.signaturepolicyidentifier,
      signatureproductionplace: this.signatureproductionplace,
      signerrole: this.signerrole,
    };
  }

  static fromJSON(json: Signedsignaturepropertiestype): SignedsignaturepropertiestypeClass {
    return new SignedsignaturepropertiestypeClass(json);
  }
}

export interface Signeddataobjectpropertiestype {
  id?: any;
  dataobjectformat?: Dataobjectformattype[];
  commitmenttypeindication?: Commitmenttypeindicationtype[];
  alldataobjectstimestamp?: Xadestimestamptype[];
  individualdataobjectstimestamp?: Xadestimestamptype[];
}


export class SigneddataobjectpropertiestypeClass implements Signeddataobjectpropertiestype {
  id?: any;
  dataobjectformat?: Dataobjectformattype[];
  commitmenttypeindication?: Commitmenttypeindicationtype[];
  alldataobjectstimestamp?: Xadestimestamptype[];
  individualdataobjectstimestamp?: Xadestimestamptype[];

  constructor(data: Partial<Signeddataobjectpropertiestype> = {}) {
    this.id = data.id;
    this.dataobjectformat = data.dataobjectformat;
    this.commitmenttypeindication = data.commitmenttypeindication;
    this.alldataobjectstimestamp = data.alldataobjectstimestamp;
    this.individualdataobjectstimestamp = data.individualdataobjectstimestamp;
  }

  toJSON(): Signeddataobjectpropertiestype {
    return {
      id: this.id,
      dataobjectformat: this.dataobjectformat,
      commitmenttypeindication: this.commitmenttypeindication,
      alldataobjectstimestamp: this.alldataobjectstimestamp,
      individualdataobjectstimestamp: this.individualdataobjectstimestamp,
    };
  }

  static fromJSON(json: Signeddataobjectpropertiestype): SigneddataobjectpropertiestypeClass {
    return new SigneddataobjectpropertiestypeClass(json);
  }
}

export interface Unsignedsignaturepropertiestype {
  id?: any;
  countersignature: Countersignaturetype;
  signaturetimestamp: Xadestimestamptype;
  completecertificaterefs: Completecertificaterefstype;
  completerevocationrefs: Completerevocationrefstype;
  attributecertificaterefs: Completecertificaterefstype;
  attributerevocationrefs: Completerevocationrefstype;
  sigandrefstimestamp: Xadestimestamptype;
  refsonlytimestamp: Xadestimestamptype;
  certificatevalues: Certificatevaluestype;
  revocationvalues: Revocationvaluestype;
  attrauthoritiescertvalues: Certificatevaluestype;
  attributerevocationvalues: Revocationvaluestype;
  archivetimestamp: Xadestimestamptype;
}


export class UnsignedsignaturepropertiestypeClass implements Unsignedsignaturepropertiestype {
  id?: any;
  countersignature: Countersignaturetype;
  signaturetimestamp: Xadestimestamptype;
  completecertificaterefs: Completecertificaterefstype;
  completerevocationrefs: Completerevocationrefstype;
  attributecertificaterefs: Completecertificaterefstype;
  attributerevocationrefs: Completerevocationrefstype;
  sigandrefstimestamp: Xadestimestamptype;
  refsonlytimestamp: Xadestimestamptype;
  certificatevalues: Certificatevaluestype;
  revocationvalues: Revocationvaluestype;
  attrauthoritiescertvalues: Certificatevaluestype;
  attributerevocationvalues: Revocationvaluestype;
  archivetimestamp: Xadestimestamptype;

  constructor(data: Partial<Unsignedsignaturepropertiestype> = {}) {
    this.id = data.id;
    this.countersignature = data.countersignature ?? {} as Countersignaturetype;
    this.signaturetimestamp = data.signaturetimestamp ?? {} as Xadestimestamptype;
    this.completecertificaterefs = data.completecertificaterefs ?? {} as Completecertificaterefstype;
    this.completerevocationrefs = data.completerevocationrefs ?? {} as Completerevocationrefstype;
    this.attributecertificaterefs = data.attributecertificaterefs ?? {} as Completecertificaterefstype;
    this.attributerevocationrefs = data.attributerevocationrefs ?? {} as Completerevocationrefstype;
    this.sigandrefstimestamp = data.sigandrefstimestamp ?? {} as Xadestimestamptype;
    this.refsonlytimestamp = data.refsonlytimestamp ?? {} as Xadestimestamptype;
    this.certificatevalues = data.certificatevalues ?? {} as Certificatevaluestype;
    this.revocationvalues = data.revocationvalues ?? {} as Revocationvaluestype;
    this.attrauthoritiescertvalues = data.attrauthoritiescertvalues ?? {} as Certificatevaluestype;
    this.attributerevocationvalues = data.attributerevocationvalues ?? {} as Revocationvaluestype;
    this.archivetimestamp = data.archivetimestamp ?? {} as Xadestimestamptype;
  }

  toJSON(): Unsignedsignaturepropertiestype {
    return {
      id: this.id,
      countersignature: this.countersignature,
      signaturetimestamp: this.signaturetimestamp,
      completecertificaterefs: this.completecertificaterefs,
      completerevocationrefs: this.completerevocationrefs,
      attributecertificaterefs: this.attributecertificaterefs,
      attributerevocationrefs: this.attributerevocationrefs,
      sigandrefstimestamp: this.sigandrefstimestamp,
      refsonlytimestamp: this.refsonlytimestamp,
      certificatevalues: this.certificatevalues,
      revocationvalues: this.revocationvalues,
      attrauthoritiescertvalues: this.attrauthoritiescertvalues,
      attributerevocationvalues: this.attributerevocationvalues,
      archivetimestamp: this.archivetimestamp,
    };
  }

  static fromJSON(json: Unsignedsignaturepropertiestype): UnsignedsignaturepropertiestypeClass {
    return new UnsignedsignaturepropertiestypeClass(json);
  }
}

export interface Unsigneddataobjectpropertiestype {
  id?: any;
  unsigneddataobjectproperty: Anytype[];
}


export class UnsigneddataobjectpropertiestypeClass implements Unsigneddataobjectpropertiestype {
  id?: any;
  unsigneddataobjectproperty: Anytype[];

  constructor(data: Partial<Unsigneddataobjectpropertiestype> = {}) {
    this.id = data.id;
    this.unsigneddataobjectproperty = data.unsigneddataobjectproperty ?? [];
  }

  toJSON(): Unsigneddataobjectpropertiestype {
    return {
      id: this.id,
      unsigneddataobjectproperty: this.unsigneddataobjectproperty,
    };
  }

  static fromJSON(json: Unsigneddataobjectpropertiestype): UnsigneddataobjectpropertiestypeClass {
    return new UnsigneddataobjectpropertiestypeClass(json);
  }
}

export interface Qualifyingpropertiesreferencetype {
  uri: string;
  id?: any;
}


export class QualifyingpropertiesreferencetypeClass implements Qualifyingpropertiesreferencetype {
  uri: string;
  id?: any;

  constructor(data: Partial<Qualifyingpropertiesreferencetype> = {}) {
    this.uri = data.uri ?? "";
    this.id = data.id;
  }

  toJSON(): Qualifyingpropertiesreferencetype {
    return {
      uri: this.uri,
      id: this.id,
    };
  }

  static fromJSON(json: Qualifyingpropertiesreferencetype): QualifyingpropertiesreferencetypeClass {
    return new QualifyingpropertiesreferencetypeClass(json);
  }
}

export interface Certidlisttype {
  cert: Certidtype[];
}


export class CertidlisttypeClass implements Certidlisttype {
  cert: Certidtype[];

  constructor(data: Partial<Certidlisttype> = {}) {
    this.cert = data.cert ?? [];
  }

  toJSON(): Certidlisttype {
    return {
      cert: this.cert,
    };
  }

  static fromJSON(json: Certidlisttype): CertidlisttypeClass {
    return new CertidlisttypeClass(json);
  }
}

export interface Certidtype {
  uri?: string;
  certdigest: Digestalgandvaluetype;
  issuerserial: X509issuerserialtype;
}


export class CertidtypeClass implements Certidtype {
  uri?: string;
  certdigest: Digestalgandvaluetype;
  issuerserial: X509issuerserialtype;

  constructor(data: Partial<Certidtype> = {}) {
    this.uri = data.uri;
    this.certdigest = data.certdigest ?? {} as Digestalgandvaluetype;
    this.issuerserial = data.issuerserial ?? {} as X509issuerserialtype;
  }

  toJSON(): Certidtype {
    return {
      uri: this.uri,
      certdigest: this.certdigest,
      issuerserial: this.issuerserial,
    };
  }

  static fromJSON(json: Certidtype): CertidtypeClass {
    return new CertidtypeClass(json);
  }
}

export interface Digestalgandvaluetype {
  digestmethod: Digestmethodtype;
  digestvalue: any;
}


export class DigestalgandvaluetypeClass implements Digestalgandvaluetype {
  digestmethod: Digestmethodtype;
  digestvalue: any;

  constructor(data: Partial<Digestalgandvaluetype> = {}) {
    this.digestmethod = data.digestmethod ?? {} as Digestmethodtype;
    this.digestvalue = data.digestvalue ?? undefined;
  }

  toJSON(): Digestalgandvaluetype {
    return {
      digestmethod: this.digestmethod,
      digestvalue: this.digestvalue,
    };
  }

  static fromJSON(json: Digestalgandvaluetype): DigestalgandvaluetypeClass {
    return new DigestalgandvaluetypeClass(json);
  }
}

export interface Signaturepolicyidentifiertype {
  signaturepolicyid: Signaturepolicyidtype;
  signaturepolicyimplied: Anytype;
}


export class SignaturepolicyidentifiertypeClass implements Signaturepolicyidentifiertype {
  signaturepolicyid: Signaturepolicyidtype;
  signaturepolicyimplied: Anytype;

  constructor(data: Partial<Signaturepolicyidentifiertype> = {}) {
    this.signaturepolicyid = data.signaturepolicyid ?? {} as Signaturepolicyidtype;
    this.signaturepolicyimplied = data.signaturepolicyimplied ?? {} as Anytype;
  }

  toJSON(): Signaturepolicyidentifiertype {
    return {
      signaturepolicyid: this.signaturepolicyid,
      signaturepolicyimplied: this.signaturepolicyimplied,
    };
  }

  static fromJSON(json: Signaturepolicyidentifiertype): SignaturepolicyidentifiertypeClass {
    return new SignaturepolicyidentifiertypeClass(json);
  }
}

export interface Signaturepolicyidtype {
  sigpolicyid: Objectidentifiertype;
  transforms?: Transformstype;
  sigpolicyhash: Digestalgandvaluetype;
  sigpolicyqualifiers?: Sigpolicyqualifierslisttype;
}


export class SignaturepolicyidtypeClass implements Signaturepolicyidtype {
  sigpolicyid: Objectidentifiertype;
  transforms?: Transformstype;
  sigpolicyhash: Digestalgandvaluetype;
  sigpolicyqualifiers?: Sigpolicyqualifierslisttype;

  constructor(data: Partial<Signaturepolicyidtype> = {}) {
    this.sigpolicyid = data.sigpolicyid ?? {} as Objectidentifiertype;
    this.transforms = data.transforms;
    this.sigpolicyhash = data.sigpolicyhash ?? {} as Digestalgandvaluetype;
    this.sigpolicyqualifiers = data.sigpolicyqualifiers;
  }

  toJSON(): Signaturepolicyidtype {
    return {
      sigpolicyid: this.sigpolicyid,
      transforms: this.transforms,
      sigpolicyhash: this.sigpolicyhash,
      sigpolicyqualifiers: this.sigpolicyqualifiers,
    };
  }

  static fromJSON(json: Signaturepolicyidtype): SignaturepolicyidtypeClass {
    return new SignaturepolicyidtypeClass(json);
  }
}

export interface Sigpolicyqualifierslisttype {
  sigpolicyqualifier: Anytype[];
}


export class SigpolicyqualifierslisttypeClass implements Sigpolicyqualifierslisttype {
  sigpolicyqualifier: Anytype[];

  constructor(data: Partial<Sigpolicyqualifierslisttype> = {}) {
    this.sigpolicyqualifier = data.sigpolicyqualifier ?? [];
  }

  toJSON(): Sigpolicyqualifierslisttype {
    return {
      sigpolicyqualifier: this.sigpolicyqualifier,
    };
  }

  static fromJSON(json: Sigpolicyqualifierslisttype): SigpolicyqualifierslisttypeClass {
    return new SigpolicyqualifierslisttypeClass(json);
  }
}

export interface Spusernoticetype {
  noticeref?: Noticereferencetype;
  explicittext?: string;
}


export class SpusernoticetypeClass implements Spusernoticetype {
  noticeref?: Noticereferencetype;
  explicittext?: string;

  constructor(data: Partial<Spusernoticetype> = {}) {
    this.noticeref = data.noticeref;
    this.explicittext = data.explicittext;
  }

  toJSON(): Spusernoticetype {
    return {
      noticeref: this.noticeref,
      explicittext: this.explicittext,
    };
  }

  static fromJSON(json: Spusernoticetype): SpusernoticetypeClass {
    return new SpusernoticetypeClass(json);
  }
}

export interface Noticereferencetype {
  organization: string;
  noticenumbers: Integerlisttype;
}


export class NoticereferencetypeClass implements Noticereferencetype {
  organization: string;
  noticenumbers: Integerlisttype;

  constructor(data: Partial<Noticereferencetype> = {}) {
    this.organization = data.organization ?? "";
    this.noticenumbers = data.noticenumbers ?? {} as Integerlisttype;
  }

  toJSON(): Noticereferencetype {
    return {
      organization: this.organization,
      noticenumbers: this.noticenumbers,
    };
  }

  static fromJSON(json: Noticereferencetype): NoticereferencetypeClass {
    return new NoticereferencetypeClass(json);
  }
}

export interface Integerlisttype {
  int?: number[];
}


export class IntegerlisttypeClass implements Integerlisttype {
  int?: number[];

  constructor(data: Partial<Integerlisttype> = {}) {
    this.int = data.int;
  }

  toJSON(): Integerlisttype {
    return {
      int: this.int,
    };
  }

  static fromJSON(json: Integerlisttype): IntegerlisttypeClass {
    return new IntegerlisttypeClass(json);
  }
}

export interface Countersignaturetype {
  signature: Signaturetype;
}


export class CountersignaturetypeClass implements Countersignaturetype {
  signature: Signaturetype;

  constructor(data: Partial<Countersignaturetype> = {}) {
    this.signature = data.signature ?? {} as Signaturetype;
  }

  toJSON(): Countersignaturetype {
    return {
      signature: this.signature,
    };
  }

  static fromJSON(json: Countersignaturetype): CountersignaturetypeClass {
    return new CountersignaturetypeClass(json);
  }
}

export interface Dataobjectformattype {
  objectreference: string;
  description?: string;
  objectidentifier?: Objectidentifiertype;
  mimetype?: string;
  encoding?: string;
}


export class DataobjectformattypeClass implements Dataobjectformattype {
  objectreference: string;
  description?: string;
  objectidentifier?: Objectidentifiertype;
  mimetype?: string;
  encoding?: string;

  constructor(data: Partial<Dataobjectformattype> = {}) {
    this.objectreference = data.objectreference ?? "";
    this.description = data.description;
    this.objectidentifier = data.objectidentifier;
    this.mimetype = data.mimetype;
    this.encoding = data.encoding;
  }

  toJSON(): Dataobjectformattype {
    return {
      objectreference: this.objectreference,
      description: this.description,
      objectidentifier: this.objectidentifier,
      mimetype: this.mimetype,
      encoding: this.encoding,
    };
  }

  static fromJSON(json: Dataobjectformattype): DataobjectformattypeClass {
    return new DataobjectformattypeClass(json);
  }
}

export interface Commitmenttypeindicationtype {
  commitmenttypeid: Objectidentifiertype;
  objectreference: string[];
  allsigneddataobjects: Anytype;
  commitmenttypequalifiers?: Commitmenttypequalifierslisttype;
}


export class CommitmenttypeindicationtypeClass implements Commitmenttypeindicationtype {
  commitmenttypeid: Objectidentifiertype;
  objectreference: string[];
  allsigneddataobjects: Anytype;
  commitmenttypequalifiers?: Commitmenttypequalifierslisttype;

  constructor(data: Partial<Commitmenttypeindicationtype> = {}) {
    this.commitmenttypeid = data.commitmenttypeid ?? {} as Objectidentifiertype;
    this.objectreference = data.objectreference ?? [];
    this.allsigneddataobjects = data.allsigneddataobjects ?? {} as Anytype;
    this.commitmenttypequalifiers = data.commitmenttypequalifiers;
  }

  toJSON(): Commitmenttypeindicationtype {
    return {
      commitmenttypeid: this.commitmenttypeid,
      objectreference: this.objectreference,
      allsigneddataobjects: this.allsigneddataobjects,
      commitmenttypequalifiers: this.commitmenttypequalifiers,
    };
  }

  static fromJSON(json: Commitmenttypeindicationtype): CommitmenttypeindicationtypeClass {
    return new CommitmenttypeindicationtypeClass(json);
  }
}

export interface Commitmenttypequalifierslisttype {
  commitmenttypequalifier?: Anytype[];
}


export class CommitmenttypequalifierslisttypeClass implements Commitmenttypequalifierslisttype {
  commitmenttypequalifier?: Anytype[];

  constructor(data: Partial<Commitmenttypequalifierslisttype> = {}) {
    this.commitmenttypequalifier = data.commitmenttypequalifier;
  }

  toJSON(): Commitmenttypequalifierslisttype {
    return {
      commitmenttypequalifier: this.commitmenttypequalifier,
    };
  }

  static fromJSON(json: Commitmenttypequalifierslisttype): CommitmenttypequalifierslisttypeClass {
    return new CommitmenttypequalifierslisttypeClass(json);
  }
}

export interface Signatureproductionplacetype {
  city?: string;
  stateorprovince?: string;
  postalcode?: string;
  countryname?: string;
}


export class SignatureproductionplacetypeClass implements Signatureproductionplacetype {
  city?: string;
  stateorprovince?: string;
  postalcode?: string;
  countryname?: string;

  constructor(data: Partial<Signatureproductionplacetype> = {}) {
    this.city = data.city;
    this.stateorprovince = data.stateorprovince;
    this.postalcode = data.postalcode;
    this.countryname = data.countryname;
  }

  toJSON(): Signatureproductionplacetype {
    return {
      city: this.city,
      stateorprovince: this.stateorprovince,
      postalcode: this.postalcode,
      countryname: this.countryname,
    };
  }

  static fromJSON(json: Signatureproductionplacetype): SignatureproductionplacetypeClass {
    return new SignatureproductionplacetypeClass(json);
  }
}

export interface Signerroletype {
  claimedroles?: Claimedroleslisttype;
  certifiedroles?: Certifiedroleslisttype;
}


export class SignerroletypeClass implements Signerroletype {
  claimedroles?: Claimedroleslisttype;
  certifiedroles?: Certifiedroleslisttype;

  constructor(data: Partial<Signerroletype> = {}) {
    this.claimedroles = data.claimedroles;
    this.certifiedroles = data.certifiedroles;
  }

  toJSON(): Signerroletype {
    return {
      claimedroles: this.claimedroles,
      certifiedroles: this.certifiedroles,
    };
  }

  static fromJSON(json: Signerroletype): SignerroletypeClass {
    return new SignerroletypeClass(json);
  }
}

export interface Claimedroleslisttype {
  claimedrole: Anytype[];
}


export class ClaimedroleslisttypeClass implements Claimedroleslisttype {
  claimedrole: Anytype[];

  constructor(data: Partial<Claimedroleslisttype> = {}) {
    this.claimedrole = data.claimedrole ?? [];
  }

  toJSON(): Claimedroleslisttype {
    return {
      claimedrole: this.claimedrole,
    };
  }

  static fromJSON(json: Claimedroleslisttype): ClaimedroleslisttypeClass {
    return new ClaimedroleslisttypeClass(json);
  }
}

export interface Certifiedroleslisttype {
  certifiedrole: Encapsulatedpkidatatype[];
}


export class CertifiedroleslisttypeClass implements Certifiedroleslisttype {
  certifiedrole: Encapsulatedpkidatatype[];

  constructor(data: Partial<Certifiedroleslisttype> = {}) {
    this.certifiedrole = data.certifiedrole ?? [];
  }

  toJSON(): Certifiedroleslisttype {
    return {
      certifiedrole: this.certifiedrole,
    };
  }

  static fromJSON(json: Certifiedroleslisttype): CertifiedroleslisttypeClass {
    return new CertifiedroleslisttypeClass(json);
  }
}

export interface Completecertificaterefstype {
  id?: any;
  certrefs: Certidlisttype;
}


export class CompletecertificaterefstypeClass implements Completecertificaterefstype {
  id?: any;
  certrefs: Certidlisttype;

  constructor(data: Partial<Completecertificaterefstype> = {}) {
    this.id = data.id;
    this.certrefs = data.certrefs ?? {} as Certidlisttype;
  }

  toJSON(): Completecertificaterefstype {
    return {
      id: this.id,
      certrefs: this.certrefs,
    };
  }

  static fromJSON(json: Completecertificaterefstype): CompletecertificaterefstypeClass {
    return new CompletecertificaterefstypeClass(json);
  }
}

export interface Completerevocationrefstype {
  id?: any;
  crlrefs?: Crlrefstype;
  ocsprefs?: Ocsprefstype;
  otherrefs?: Othercertstatusrefstype;
}


export class CompleterevocationrefstypeClass implements Completerevocationrefstype {
  id?: any;
  crlrefs?: Crlrefstype;
  ocsprefs?: Ocsprefstype;
  otherrefs?: Othercertstatusrefstype;

  constructor(data: Partial<Completerevocationrefstype> = {}) {
    this.id = data.id;
    this.crlrefs = data.crlrefs;
    this.ocsprefs = data.ocsprefs;
    this.otherrefs = data.otherrefs;
  }

  toJSON(): Completerevocationrefstype {
    return {
      id: this.id,
      crlrefs: this.crlrefs,
      ocsprefs: this.ocsprefs,
      otherrefs: this.otherrefs,
    };
  }

  static fromJSON(json: Completerevocationrefstype): CompleterevocationrefstypeClass {
    return new CompleterevocationrefstypeClass(json);
  }
}

export interface Crlrefstype {
  crlref: Crlreftype[];
}


export class CrlrefstypeClass implements Crlrefstype {
  crlref: Crlreftype[];

  constructor(data: Partial<Crlrefstype> = {}) {
    this.crlref = data.crlref ?? [];
  }

  toJSON(): Crlrefstype {
    return {
      crlref: this.crlref,
    };
  }

  static fromJSON(json: Crlrefstype): CrlrefstypeClass {
    return new CrlrefstypeClass(json);
  }
}

export interface Crlreftype {
  digestalgandvalue: Digestalgandvaluetype;
  crlidentifier?: Crlidentifiertype;
}


export class CrlreftypeClass implements Crlreftype {
  digestalgandvalue: Digestalgandvaluetype;
  crlidentifier?: Crlidentifiertype;

  constructor(data: Partial<Crlreftype> = {}) {
    this.digestalgandvalue = data.digestalgandvalue ?? {} as Digestalgandvaluetype;
    this.crlidentifier = data.crlidentifier;
  }

  toJSON(): Crlreftype {
    return {
      digestalgandvalue: this.digestalgandvalue,
      crlidentifier: this.crlidentifier,
    };
  }

  static fromJSON(json: Crlreftype): CrlreftypeClass {
    return new CrlreftypeClass(json);
  }
}

export interface Crlidentifiertype {
  uri?: string;
  issuer: string;
  issuetime: Date;
  number?: number;
}


export class CrlidentifiertypeClass implements Crlidentifiertype {
  uri?: string;
  issuer: string;
  issuetime: Date;
  number?: number;

  constructor(data: Partial<Crlidentifiertype> = {}) {
    this.uri = data.uri;
    this.issuer = data.issuer ?? "";
    this.issuetime = data.issuetime ?? new Date();
    this.number = data.number;
  }

  toJSON(): Crlidentifiertype {
    return {
      uri: this.uri,
      issuer: this.issuer,
      issuetime: this.issuetime,
      number: this.number,
    };
  }

  static fromJSON(json: Crlidentifiertype): CrlidentifiertypeClass {
    return new CrlidentifiertypeClass(json);
  }
}

export interface Ocsprefstype {
  ocspref: Ocspreftype[];
}


export class OcsprefstypeClass implements Ocsprefstype {
  ocspref: Ocspreftype[];

  constructor(data: Partial<Ocsprefstype> = {}) {
    this.ocspref = data.ocspref ?? [];
  }

  toJSON(): Ocsprefstype {
    return {
      ocspref: this.ocspref,
    };
  }

  static fromJSON(json: Ocsprefstype): OcsprefstypeClass {
    return new OcsprefstypeClass(json);
  }
}

export interface Ocspreftype {
  ocspidentifier: Ocspidentifiertype;
  digestalgandvalue?: Digestalgandvaluetype;
}


export class OcspreftypeClass implements Ocspreftype {
  ocspidentifier: Ocspidentifiertype;
  digestalgandvalue?: Digestalgandvaluetype;

  constructor(data: Partial<Ocspreftype> = {}) {
    this.ocspidentifier = data.ocspidentifier ?? {} as Ocspidentifiertype;
    this.digestalgandvalue = data.digestalgandvalue;
  }

  toJSON(): Ocspreftype {
    return {
      ocspidentifier: this.ocspidentifier,
      digestalgandvalue: this.digestalgandvalue,
    };
  }

  static fromJSON(json: Ocspreftype): OcspreftypeClass {
    return new OcspreftypeClass(json);
  }
}

export interface Responderidtype {
  byname: string;
  bykey: Uint8Array;
}


export class ResponderidtypeClass implements Responderidtype {
  byname: string;
  bykey: Uint8Array;

  constructor(data: Partial<Responderidtype> = {}) {
    this.byname = data.byname ?? "";
    this.bykey = data.bykey ?? new Uint8Array();
  }

  toJSON(): Responderidtype {
    return {
      byname: this.byname,
      bykey: this.bykey,
    };
  }

  static fromJSON(json: Responderidtype): ResponderidtypeClass {
    return new ResponderidtypeClass(json);
  }
}

export interface Ocspidentifiertype {
  uri?: string;
  responderid: Responderidtype;
  producedat: Date;
}


export class OcspidentifiertypeClass implements Ocspidentifiertype {
  uri?: string;
  responderid: Responderidtype;
  producedat: Date;

  constructor(data: Partial<Ocspidentifiertype> = {}) {
    this.uri = data.uri;
    this.responderid = data.responderid ?? {} as Responderidtype;
    this.producedat = data.producedat ?? new Date();
  }

  toJSON(): Ocspidentifiertype {
    return {
      uri: this.uri,
      responderid: this.responderid,
      producedat: this.producedat,
    };
  }

  static fromJSON(json: Ocspidentifiertype): OcspidentifiertypeClass {
    return new OcspidentifiertypeClass(json);
  }
}

export interface Othercertstatusrefstype {
  otherref: Anytype[];
}


export class OthercertstatusrefstypeClass implements Othercertstatusrefstype {
  otherref: Anytype[];

  constructor(data: Partial<Othercertstatusrefstype> = {}) {
    this.otherref = data.otherref ?? [];
  }

  toJSON(): Othercertstatusrefstype {
    return {
      otherref: this.otherref,
    };
  }

  static fromJSON(json: Othercertstatusrefstype): OthercertstatusrefstypeClass {
    return new OthercertstatusrefstypeClass(json);
  }
}

export interface Certificatevaluestype {
  id?: any;
  encapsulatedx509certificate: Encapsulatedpkidatatype;
  othercertificate: Anytype;
}


export class CertificatevaluestypeClass implements Certificatevaluestype {
  id?: any;
  encapsulatedx509certificate: Encapsulatedpkidatatype;
  othercertificate: Anytype;

  constructor(data: Partial<Certificatevaluestype> = {}) {
    this.id = data.id;
    this.encapsulatedx509certificate = data.encapsulatedx509certificate ?? {} as Encapsulatedpkidatatype;
    this.othercertificate = data.othercertificate ?? {} as Anytype;
  }

  toJSON(): Certificatevaluestype {
    return {
      id: this.id,
      encapsulatedx509certificate: this.encapsulatedx509certificate,
      othercertificate: this.othercertificate,
    };
  }

  static fromJSON(json: Certificatevaluestype): CertificatevaluestypeClass {
    return new CertificatevaluestypeClass(json);
  }
}

export interface Revocationvaluestype {
  id?: any;
  crlvalues?: Crlvaluestype;
  ocspvalues?: Ocspvaluestype;
  othervalues?: Othercertstatusvaluestype;
}


export class RevocationvaluestypeClass implements Revocationvaluestype {
  id?: any;
  crlvalues?: Crlvaluestype;
  ocspvalues?: Ocspvaluestype;
  othervalues?: Othercertstatusvaluestype;

  constructor(data: Partial<Revocationvaluestype> = {}) {
    this.id = data.id;
    this.crlvalues = data.crlvalues;
    this.ocspvalues = data.ocspvalues;
    this.othervalues = data.othervalues;
  }

  toJSON(): Revocationvaluestype {
    return {
      id: this.id,
      crlvalues: this.crlvalues,
      ocspvalues: this.ocspvalues,
      othervalues: this.othervalues,
    };
  }

  static fromJSON(json: Revocationvaluestype): RevocationvaluestypeClass {
    return new RevocationvaluestypeClass(json);
  }
}

export interface Crlvaluestype {
  encapsulatedcrlvalue: Encapsulatedpkidatatype[];
}


export class CrlvaluestypeClass implements Crlvaluestype {
  encapsulatedcrlvalue: Encapsulatedpkidatatype[];

  constructor(data: Partial<Crlvaluestype> = {}) {
    this.encapsulatedcrlvalue = data.encapsulatedcrlvalue ?? [];
  }

  toJSON(): Crlvaluestype {
    return {
      encapsulatedcrlvalue: this.encapsulatedcrlvalue,
    };
  }

  static fromJSON(json: Crlvaluestype): CrlvaluestypeClass {
    return new CrlvaluestypeClass(json);
  }
}

export interface Ocspvaluestype {
  encapsulatedocspvalue: Encapsulatedpkidatatype[];
}


export class OcspvaluestypeClass implements Ocspvaluestype {
  encapsulatedocspvalue: Encapsulatedpkidatatype[];

  constructor(data: Partial<Ocspvaluestype> = {}) {
    this.encapsulatedocspvalue = data.encapsulatedocspvalue ?? [];
  }

  toJSON(): Ocspvaluestype {
    return {
      encapsulatedocspvalue: this.encapsulatedocspvalue,
    };
  }

  static fromJSON(json: Ocspvaluestype): OcspvaluestypeClass {
    return new OcspvaluestypeClass(json);
  }
}

export interface Othercertstatusvaluestype {
  othervalue: Anytype[];
}


export class OthercertstatusvaluestypeClass implements Othercertstatusvaluestype {
  othervalue: Anytype[];

  constructor(data: Partial<Othercertstatusvaluestype> = {}) {
    this.othervalue = data.othervalue ?? [];
  }

  toJSON(): Othercertstatusvaluestype {
    return {
      othervalue: this.othervalue,
    };
  }

  static fromJSON(json: Othercertstatusvaluestype): OthercertstatusvaluestypeClass {
    return new OthercertstatusvaluestypeClass(json);
  }
}

export interface Any {
  unknown?: any;
}


export class AnyClass implements Any {
  unknown?: any;

  constructor(data: Partial<Any> = {}) {
    this.unknown = data.unknown;
  }

  toJSON(): Any {
    return {
      unknown: this.unknown,
    };
  }

  static fromJSON(json: Any): AnyClass {
    return new AnyClass(json);
  }
}

export interface Objectidentifier {
  identifier: Identifiertype;
  description?: string;
  documentationreferences?: Documentationreferencestype;
}


export class ObjectidentifierClass implements Objectidentifier {
  identifier: Identifiertype;
  description?: string;
  documentationreferences?: Documentationreferencestype;

  constructor(data: Partial<Objectidentifier> = {}) {
    this.identifier = data.identifier ?? {} as Identifiertype;
    this.description = data.description;
    this.documentationreferences = data.documentationreferences;
  }

  toJSON(): Objectidentifier {
    return {
      identifier: this.identifier,
      description: this.description,
      documentationreferences: this.documentationreferences,
    };
  }

  static fromJSON(json: Objectidentifier): ObjectidentifierClass {
    return new ObjectidentifierClass(json);
  }
}

export interface Encapsulatedpkidata {
  id?: any;
  encoding?: string;
}


export class EncapsulatedpkidataClass implements Encapsulatedpkidata {
  id?: any;
  encoding?: string;

  constructor(data: Partial<Encapsulatedpkidata> = {}) {
    this.id = data.id;
    this.encoding = data.encoding;
  }

  toJSON(): Encapsulatedpkidata {
    return {
      id: this.id,
      encoding: this.encoding,
    };
  }

  static fromJSON(json: Encapsulatedpkidata): EncapsulatedpkidataClass {
    return new EncapsulatedpkidataClass(json);
  }
}

export interface Include {
  uri: string;
  referenceddata?: boolean;
}


export class IncludeClass implements Include {
  uri: string;
  referenceddata?: boolean;

  constructor(data: Partial<Include> = {}) {
    this.uri = data.uri ?? "";
    this.referenceddata = data.referenceddata;
  }

  toJSON(): Include {
    return {
      uri: this.uri,
      referenceddata: this.referenceddata,
    };
  }

  static fromJSON(json: Include): IncludeClass {
    return new IncludeClass(json);
  }
}

export interface Referenceinfo {
  id?: any;
  uri?: string;
  digestmethod: Digestmethodtype;
  digestvalue: any;
}


export class ReferenceinfoClass implements Referenceinfo {
  id?: any;
  uri?: string;
  digestmethod: Digestmethodtype;
  digestvalue: any;

  constructor(data: Partial<Referenceinfo> = {}) {
    this.id = data.id;
    this.uri = data.uri;
    this.digestmethod = data.digestmethod ?? {} as Digestmethodtype;
    this.digestvalue = data.digestvalue ?? undefined;
  }

  toJSON(): Referenceinfo {
    return {
      id: this.id,
      uri: this.uri,
      digestmethod: this.digestmethod,
      digestvalue: this.digestvalue,
    };
  }

  static fromJSON(json: Referenceinfo): ReferenceinfoClass {
    return new ReferenceinfoClass(json);
  }
}

export interface Xadestimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;
}


export class XadestimestampClass implements Xadestimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;

  constructor(data: Partial<Xadestimestamp> = {}) {
    this.id = data.id;
    this.include = data.include;
    this.canonicalizationmethod = data.canonicalizationmethod;
    this.encapsulatedtimestamp = data.encapsulatedtimestamp ?? {} as Encapsulatedpkidatatype;
    this.xmltimestamp = data.xmltimestamp ?? {} as Anytype;
  }

  toJSON(): Xadestimestamp {
    return {
      id: this.id,
      include: this.include,
      canonicalizationmethod: this.canonicalizationmethod,
      encapsulatedtimestamp: this.encapsulatedtimestamp,
      xmltimestamp: this.xmltimestamp,
    };
  }

  static fromJSON(json: Xadestimestamp): XadestimestampClass {
    return new XadestimestampClass(json);
  }
}

export interface Othertimestamp {
  id?: any;
  referenceinfo: Referenceinfotype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;
}


export class OthertimestampClass implements Othertimestamp {
  id?: any;
  referenceinfo: Referenceinfotype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;

  constructor(data: Partial<Othertimestamp> = {}) {
    this.id = data.id;
    this.referenceinfo = data.referenceinfo ?? [];
    this.canonicalizationmethod = data.canonicalizationmethod;
    this.encapsulatedtimestamp = data.encapsulatedtimestamp ?? {} as Encapsulatedpkidatatype;
    this.xmltimestamp = data.xmltimestamp ?? {} as Anytype;
  }

  toJSON(): Othertimestamp {
    return {
      id: this.id,
      referenceinfo: this.referenceinfo,
      canonicalizationmethod: this.canonicalizationmethod,
      encapsulatedtimestamp: this.encapsulatedtimestamp,
      xmltimestamp: this.xmltimestamp,
    };
  }

  static fromJSON(json: Othertimestamp): OthertimestampClass {
    return new OthertimestampClass(json);
  }
}

export interface Qualifyingproperties {
  target: string;
  id?: any;
  signedproperties?: Signedpropertiestype;
  unsignedproperties?: Unsignedpropertiestype;
}


export class QualifyingpropertiesClass implements Qualifyingproperties {
  target: string;
  id?: any;
  signedproperties?: Signedpropertiestype;
  unsignedproperties?: Unsignedpropertiestype;

  constructor(data: Partial<Qualifyingproperties> = {}) {
    this.target = data.target ?? "";
    this.id = data.id;
    this.signedproperties = data.signedproperties;
    this.unsignedproperties = data.unsignedproperties;
  }

  toJSON(): Qualifyingproperties {
    return {
      target: this.target,
      id: this.id,
      signedproperties: this.signedproperties,
      unsignedproperties: this.unsignedproperties,
    };
  }

  static fromJSON(json: Qualifyingproperties): QualifyingpropertiesClass {
    return new QualifyingpropertiesClass(json);
  }
}

export interface Signedproperties {
  id?: any;
  signedsignatureproperties?: Signedsignaturepropertiestype;
  signeddataobjectproperties?: Signeddataobjectpropertiestype;
}


export class SignedpropertiesClass implements Signedproperties {
  id?: any;
  signedsignatureproperties?: Signedsignaturepropertiestype;
  signeddataobjectproperties?: Signeddataobjectpropertiestype;

  constructor(data: Partial<Signedproperties> = {}) {
    this.id = data.id;
    this.signedsignatureproperties = data.signedsignatureproperties;
    this.signeddataobjectproperties = data.signeddataobjectproperties;
  }

  toJSON(): Signedproperties {
    return {
      id: this.id,
      signedsignatureproperties: this.signedsignatureproperties,
      signeddataobjectproperties: this.signeddataobjectproperties,
    };
  }

  static fromJSON(json: Signedproperties): SignedpropertiesClass {
    return new SignedpropertiesClass(json);
  }
}

export interface Unsignedproperties {
  id?: any;
  unsignedsignatureproperties?: Unsignedsignaturepropertiestype;
  unsigneddataobjectproperties?: Unsigneddataobjectpropertiestype;
}


export class UnsignedpropertiesClass implements Unsignedproperties {
  id?: any;
  unsignedsignatureproperties?: Unsignedsignaturepropertiestype;
  unsigneddataobjectproperties?: Unsigneddataobjectpropertiestype;

  constructor(data: Partial<Unsignedproperties> = {}) {
    this.id = data.id;
    this.unsignedsignatureproperties = data.unsignedsignatureproperties;
    this.unsigneddataobjectproperties = data.unsigneddataobjectproperties;
  }

  toJSON(): Unsignedproperties {
    return {
      id: this.id,
      unsignedsignatureproperties: this.unsignedsignatureproperties,
      unsigneddataobjectproperties: this.unsigneddataobjectproperties,
    };
  }

  static fromJSON(json: Unsignedproperties): UnsignedpropertiesClass {
    return new UnsignedpropertiesClass(json);
  }
}

export interface Signedsignatureproperties {
  id?: any;
  signingtime?: Date;
  signingcertificate?: Certidlisttype;
  signaturepolicyidentifier?: Signaturepolicyidentifiertype;
  signatureproductionplace?: Signatureproductionplacetype;
  signerrole?: Signerroletype;
}


export class SignedsignaturepropertiesClass implements Signedsignatureproperties {
  id?: any;
  signingtime?: Date;
  signingcertificate?: Certidlisttype;
  signaturepolicyidentifier?: Signaturepolicyidentifiertype;
  signatureproductionplace?: Signatureproductionplacetype;
  signerrole?: Signerroletype;

  constructor(data: Partial<Signedsignatureproperties> = {}) {
    this.id = data.id;
    this.signingtime = data.signingtime;
    this.signingcertificate = data.signingcertificate;
    this.signaturepolicyidentifier = data.signaturepolicyidentifier;
    this.signatureproductionplace = data.signatureproductionplace;
    this.signerrole = data.signerrole;
  }

  toJSON(): Signedsignatureproperties {
    return {
      id: this.id,
      signingtime: this.signingtime,
      signingcertificate: this.signingcertificate,
      signaturepolicyidentifier: this.signaturepolicyidentifier,
      signatureproductionplace: this.signatureproductionplace,
      signerrole: this.signerrole,
    };
  }

  static fromJSON(json: Signedsignatureproperties): SignedsignaturepropertiesClass {
    return new SignedsignaturepropertiesClass(json);
  }
}

export interface Signeddataobjectproperties {
  id?: any;
  dataobjectformat?: Dataobjectformattype[];
  commitmenttypeindication?: Commitmenttypeindicationtype[];
  alldataobjectstimestamp?: Xadestimestamptype[];
  individualdataobjectstimestamp?: Xadestimestamptype[];
}


export class SigneddataobjectpropertiesClass implements Signeddataobjectproperties {
  id?: any;
  dataobjectformat?: Dataobjectformattype[];
  commitmenttypeindication?: Commitmenttypeindicationtype[];
  alldataobjectstimestamp?: Xadestimestamptype[];
  individualdataobjectstimestamp?: Xadestimestamptype[];

  constructor(data: Partial<Signeddataobjectproperties> = {}) {
    this.id = data.id;
    this.dataobjectformat = data.dataobjectformat;
    this.commitmenttypeindication = data.commitmenttypeindication;
    this.alldataobjectstimestamp = data.alldataobjectstimestamp;
    this.individualdataobjectstimestamp = data.individualdataobjectstimestamp;
  }

  toJSON(): Signeddataobjectproperties {
    return {
      id: this.id,
      dataobjectformat: this.dataobjectformat,
      commitmenttypeindication: this.commitmenttypeindication,
      alldataobjectstimestamp: this.alldataobjectstimestamp,
      individualdataobjectstimestamp: this.individualdataobjectstimestamp,
    };
  }

  static fromJSON(json: Signeddataobjectproperties): SigneddataobjectpropertiesClass {
    return new SigneddataobjectpropertiesClass(json);
  }
}

export interface Unsignedsignatureproperties {
  id?: any;
  countersignature: Countersignaturetype;
  signaturetimestamp: Xadestimestamptype;
  completecertificaterefs: Completecertificaterefstype;
  completerevocationrefs: Completerevocationrefstype;
  attributecertificaterefs: Completecertificaterefstype;
  attributerevocationrefs: Completerevocationrefstype;
  sigandrefstimestamp: Xadestimestamptype;
  refsonlytimestamp: Xadestimestamptype;
  certificatevalues: Certificatevaluestype;
  revocationvalues: Revocationvaluestype;
  attrauthoritiescertvalues: Certificatevaluestype;
  attributerevocationvalues: Revocationvaluestype;
  archivetimestamp: Xadestimestamptype;
}


export class UnsignedsignaturepropertiesClass implements Unsignedsignatureproperties {
  id?: any;
  countersignature: Countersignaturetype;
  signaturetimestamp: Xadestimestamptype;
  completecertificaterefs: Completecertificaterefstype;
  completerevocationrefs: Completerevocationrefstype;
  attributecertificaterefs: Completecertificaterefstype;
  attributerevocationrefs: Completerevocationrefstype;
  sigandrefstimestamp: Xadestimestamptype;
  refsonlytimestamp: Xadestimestamptype;
  certificatevalues: Certificatevaluestype;
  revocationvalues: Revocationvaluestype;
  attrauthoritiescertvalues: Certificatevaluestype;
  attributerevocationvalues: Revocationvaluestype;
  archivetimestamp: Xadestimestamptype;

  constructor(data: Partial<Unsignedsignatureproperties> = {}) {
    this.id = data.id;
    this.countersignature = data.countersignature ?? {} as Countersignaturetype;
    this.signaturetimestamp = data.signaturetimestamp ?? {} as Xadestimestamptype;
    this.completecertificaterefs = data.completecertificaterefs ?? {} as Completecertificaterefstype;
    this.completerevocationrefs = data.completerevocationrefs ?? {} as Completerevocationrefstype;
    this.attributecertificaterefs = data.attributecertificaterefs ?? {} as Completecertificaterefstype;
    this.attributerevocationrefs = data.attributerevocationrefs ?? {} as Completerevocationrefstype;
    this.sigandrefstimestamp = data.sigandrefstimestamp ?? {} as Xadestimestamptype;
    this.refsonlytimestamp = data.refsonlytimestamp ?? {} as Xadestimestamptype;
    this.certificatevalues = data.certificatevalues ?? {} as Certificatevaluestype;
    this.revocationvalues = data.revocationvalues ?? {} as Revocationvaluestype;
    this.attrauthoritiescertvalues = data.attrauthoritiescertvalues ?? {} as Certificatevaluestype;
    this.attributerevocationvalues = data.attributerevocationvalues ?? {} as Revocationvaluestype;
    this.archivetimestamp = data.archivetimestamp ?? {} as Xadestimestamptype;
  }

  toJSON(): Unsignedsignatureproperties {
    return {
      id: this.id,
      countersignature: this.countersignature,
      signaturetimestamp: this.signaturetimestamp,
      completecertificaterefs: this.completecertificaterefs,
      completerevocationrefs: this.completerevocationrefs,
      attributecertificaterefs: this.attributecertificaterefs,
      attributerevocationrefs: this.attributerevocationrefs,
      sigandrefstimestamp: this.sigandrefstimestamp,
      refsonlytimestamp: this.refsonlytimestamp,
      certificatevalues: this.certificatevalues,
      revocationvalues: this.revocationvalues,
      attrauthoritiescertvalues: this.attrauthoritiescertvalues,
      attributerevocationvalues: this.attributerevocationvalues,
      archivetimestamp: this.archivetimestamp,
    };
  }

  static fromJSON(json: Unsignedsignatureproperties): UnsignedsignaturepropertiesClass {
    return new UnsignedsignaturepropertiesClass(json);
  }
}

export interface Unsigneddataobjectproperties {
  id?: any;
  unsigneddataobjectproperty: Anytype[];
}


export class UnsigneddataobjectpropertiesClass implements Unsigneddataobjectproperties {
  id?: any;
  unsigneddataobjectproperty: Anytype[];

  constructor(data: Partial<Unsigneddataobjectproperties> = {}) {
    this.id = data.id;
    this.unsigneddataobjectproperty = data.unsigneddataobjectproperty ?? [];
  }

  toJSON(): Unsigneddataobjectproperties {
    return {
      id: this.id,
      unsigneddataobjectproperty: this.unsigneddataobjectproperty,
    };
  }

  static fromJSON(json: Unsigneddataobjectproperties): UnsigneddataobjectpropertiesClass {
    return new UnsigneddataobjectpropertiesClass(json);
  }
}

export interface Qualifyingpropertiesreference {
  uri: string;
  id?: any;
}


export class QualifyingpropertiesreferenceClass implements Qualifyingpropertiesreference {
  uri: string;
  id?: any;

  constructor(data: Partial<Qualifyingpropertiesreference> = {}) {
    this.uri = data.uri ?? "";
    this.id = data.id;
  }

  toJSON(): Qualifyingpropertiesreference {
    return {
      uri: this.uri,
      id: this.id,
    };
  }

  static fromJSON(json: Qualifyingpropertiesreference): QualifyingpropertiesreferenceClass {
    return new QualifyingpropertiesreferenceClass(json);
  }
}

export interface Signingcertificate {
  cert: Certidtype[];
}


export class SigningcertificateClass implements Signingcertificate {
  cert: Certidtype[];

  constructor(data: Partial<Signingcertificate> = {}) {
    this.cert = data.cert ?? [];
  }

  toJSON(): Signingcertificate {
    return {
      cert: this.cert,
    };
  }

  static fromJSON(json: Signingcertificate): SigningcertificateClass {
    return new SigningcertificateClass(json);
  }
}

export interface Signaturepolicyidentifier {
  signaturepolicyid: Signaturepolicyidtype;
  signaturepolicyimplied: Anytype;
}


export class SignaturepolicyidentifierClass implements Signaturepolicyidentifier {
  signaturepolicyid: Signaturepolicyidtype;
  signaturepolicyimplied: Anytype;

  constructor(data: Partial<Signaturepolicyidentifier> = {}) {
    this.signaturepolicyid = data.signaturepolicyid ?? {} as Signaturepolicyidtype;
    this.signaturepolicyimplied = data.signaturepolicyimplied ?? {} as Anytype;
  }

  toJSON(): Signaturepolicyidentifier {
    return {
      signaturepolicyid: this.signaturepolicyid,
      signaturepolicyimplied: this.signaturepolicyimplied,
    };
  }

  static fromJSON(json: Signaturepolicyidentifier): SignaturepolicyidentifierClass {
    return new SignaturepolicyidentifierClass(json);
  }
}

export interface Spusernotice {
  noticeref?: Noticereferencetype;
  explicittext?: string;
}


export class SpusernoticeClass implements Spusernotice {
  noticeref?: Noticereferencetype;
  explicittext?: string;

  constructor(data: Partial<Spusernotice> = {}) {
    this.noticeref = data.noticeref;
    this.explicittext = data.explicittext;
  }

  toJSON(): Spusernotice {
    return {
      noticeref: this.noticeref,
      explicittext: this.explicittext,
    };
  }

  static fromJSON(json: Spusernotice): SpusernoticeClass {
    return new SpusernoticeClass(json);
  }
}

export interface Countersignature {
  signature: Signaturetype;
}


export class CountersignatureClass implements Countersignature {
  signature: Signaturetype;

  constructor(data: Partial<Countersignature> = {}) {
    this.signature = data.signature ?? {} as Signaturetype;
  }

  toJSON(): Countersignature {
    return {
      signature: this.signature,
    };
  }

  static fromJSON(json: Countersignature): CountersignatureClass {
    return new CountersignatureClass(json);
  }
}

export interface Dataobjectformat {
  objectreference: string;
  description?: string;
  objectidentifier?: Objectidentifiertype;
  mimetype?: string;
  encoding?: string;
}


export class DataobjectformatClass implements Dataobjectformat {
  objectreference: string;
  description?: string;
  objectidentifier?: Objectidentifiertype;
  mimetype?: string;
  encoding?: string;

  constructor(data: Partial<Dataobjectformat> = {}) {
    this.objectreference = data.objectreference ?? "";
    this.description = data.description;
    this.objectidentifier = data.objectidentifier;
    this.mimetype = data.mimetype;
    this.encoding = data.encoding;
  }

  toJSON(): Dataobjectformat {
    return {
      objectreference: this.objectreference,
      description: this.description,
      objectidentifier: this.objectidentifier,
      mimetype: this.mimetype,
      encoding: this.encoding,
    };
  }

  static fromJSON(json: Dataobjectformat): DataobjectformatClass {
    return new DataobjectformatClass(json);
  }
}

export interface Commitmenttypeindication {
  commitmenttypeid: Objectidentifiertype;
  objectreference: string[];
  allsigneddataobjects: Anytype;
  commitmenttypequalifiers?: Commitmenttypequalifierslisttype;
}


export class CommitmenttypeindicationClass implements Commitmenttypeindication {
  commitmenttypeid: Objectidentifiertype;
  objectreference: string[];
  allsigneddataobjects: Anytype;
  commitmenttypequalifiers?: Commitmenttypequalifierslisttype;

  constructor(data: Partial<Commitmenttypeindication> = {}) {
    this.commitmenttypeid = data.commitmenttypeid ?? {} as Objectidentifiertype;
    this.objectreference = data.objectreference ?? [];
    this.allsigneddataobjects = data.allsigneddataobjects ?? {} as Anytype;
    this.commitmenttypequalifiers = data.commitmenttypequalifiers;
  }

  toJSON(): Commitmenttypeindication {
    return {
      commitmenttypeid: this.commitmenttypeid,
      objectreference: this.objectreference,
      allsigneddataobjects: this.allsigneddataobjects,
      commitmenttypequalifiers: this.commitmenttypequalifiers,
    };
  }

  static fromJSON(json: Commitmenttypeindication): CommitmenttypeindicationClass {
    return new CommitmenttypeindicationClass(json);
  }
}

export interface Signatureproductionplace {
  city?: string;
  stateorprovince?: string;
  postalcode?: string;
  countryname?: string;
}


export class SignatureproductionplaceClass implements Signatureproductionplace {
  city?: string;
  stateorprovince?: string;
  postalcode?: string;
  countryname?: string;

  constructor(data: Partial<Signatureproductionplace> = {}) {
    this.city = data.city;
    this.stateorprovince = data.stateorprovince;
    this.postalcode = data.postalcode;
    this.countryname = data.countryname;
  }

  toJSON(): Signatureproductionplace {
    return {
      city: this.city,
      stateorprovince: this.stateorprovince,
      postalcode: this.postalcode,
      countryname: this.countryname,
    };
  }

  static fromJSON(json: Signatureproductionplace): SignatureproductionplaceClass {
    return new SignatureproductionplaceClass(json);
  }
}

export interface Signerrole {
  claimedroles?: Claimedroleslisttype;
  certifiedroles?: Certifiedroleslisttype;
}


export class SignerroleClass implements Signerrole {
  claimedroles?: Claimedroleslisttype;
  certifiedroles?: Certifiedroleslisttype;

  constructor(data: Partial<Signerrole> = {}) {
    this.claimedroles = data.claimedroles;
    this.certifiedroles = data.certifiedroles;
  }

  toJSON(): Signerrole {
    return {
      claimedroles: this.claimedroles,
      certifiedroles: this.certifiedroles,
    };
  }

  static fromJSON(json: Signerrole): SignerroleClass {
    return new SignerroleClass(json);
  }
}

export interface Alldataobjectstimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;
}


export class AlldataobjectstimestampClass implements Alldataobjectstimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;

  constructor(data: Partial<Alldataobjectstimestamp> = {}) {
    this.id = data.id;
    this.include = data.include;
    this.canonicalizationmethod = data.canonicalizationmethod;
    this.encapsulatedtimestamp = data.encapsulatedtimestamp ?? {} as Encapsulatedpkidatatype;
    this.xmltimestamp = data.xmltimestamp ?? {} as Anytype;
  }

  toJSON(): Alldataobjectstimestamp {
    return {
      id: this.id,
      include: this.include,
      canonicalizationmethod: this.canonicalizationmethod,
      encapsulatedtimestamp: this.encapsulatedtimestamp,
      xmltimestamp: this.xmltimestamp,
    };
  }

  static fromJSON(json: Alldataobjectstimestamp): AlldataobjectstimestampClass {
    return new AlldataobjectstimestampClass(json);
  }
}

export interface Individualdataobjectstimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;
}


export class IndividualdataobjectstimestampClass implements Individualdataobjectstimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;

  constructor(data: Partial<Individualdataobjectstimestamp> = {}) {
    this.id = data.id;
    this.include = data.include;
    this.canonicalizationmethod = data.canonicalizationmethod;
    this.encapsulatedtimestamp = data.encapsulatedtimestamp ?? {} as Encapsulatedpkidatatype;
    this.xmltimestamp = data.xmltimestamp ?? {} as Anytype;
  }

  toJSON(): Individualdataobjectstimestamp {
    return {
      id: this.id,
      include: this.include,
      canonicalizationmethod: this.canonicalizationmethod,
      encapsulatedtimestamp: this.encapsulatedtimestamp,
      xmltimestamp: this.xmltimestamp,
    };
  }

  static fromJSON(json: Individualdataobjectstimestamp): IndividualdataobjectstimestampClass {
    return new IndividualdataobjectstimestampClass(json);
  }
}

export interface Signaturetimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;
}


export class SignaturetimestampClass implements Signaturetimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;

  constructor(data: Partial<Signaturetimestamp> = {}) {
    this.id = data.id;
    this.include = data.include;
    this.canonicalizationmethod = data.canonicalizationmethod;
    this.encapsulatedtimestamp = data.encapsulatedtimestamp ?? {} as Encapsulatedpkidatatype;
    this.xmltimestamp = data.xmltimestamp ?? {} as Anytype;
  }

  toJSON(): Signaturetimestamp {
    return {
      id: this.id,
      include: this.include,
      canonicalizationmethod: this.canonicalizationmethod,
      encapsulatedtimestamp: this.encapsulatedtimestamp,
      xmltimestamp: this.xmltimestamp,
    };
  }

  static fromJSON(json: Signaturetimestamp): SignaturetimestampClass {
    return new SignaturetimestampClass(json);
  }
}

export interface Completecertificaterefs {
  id?: any;
  certrefs: Certidlisttype;
}


export class CompletecertificaterefsClass implements Completecertificaterefs {
  id?: any;
  certrefs: Certidlisttype;

  constructor(data: Partial<Completecertificaterefs> = {}) {
    this.id = data.id;
    this.certrefs = data.certrefs ?? {} as Certidlisttype;
  }

  toJSON(): Completecertificaterefs {
    return {
      id: this.id,
      certrefs: this.certrefs,
    };
  }

  static fromJSON(json: Completecertificaterefs): CompletecertificaterefsClass {
    return new CompletecertificaterefsClass(json);
  }
}

export interface Completerevocationrefs {
  id?: any;
  crlrefs?: Crlrefstype;
  ocsprefs?: Ocsprefstype;
  otherrefs?: Othercertstatusrefstype;
}


export class CompleterevocationrefsClass implements Completerevocationrefs {
  id?: any;
  crlrefs?: Crlrefstype;
  ocsprefs?: Ocsprefstype;
  otherrefs?: Othercertstatusrefstype;

  constructor(data: Partial<Completerevocationrefs> = {}) {
    this.id = data.id;
    this.crlrefs = data.crlrefs;
    this.ocsprefs = data.ocsprefs;
    this.otherrefs = data.otherrefs;
  }

  toJSON(): Completerevocationrefs {
    return {
      id: this.id,
      crlrefs: this.crlrefs,
      ocsprefs: this.ocsprefs,
      otherrefs: this.otherrefs,
    };
  }

  static fromJSON(json: Completerevocationrefs): CompleterevocationrefsClass {
    return new CompleterevocationrefsClass(json);
  }
}

export interface Attributecertificaterefs {
  id?: any;
  certrefs: Certidlisttype;
}


export class AttributecertificaterefsClass implements Attributecertificaterefs {
  id?: any;
  certrefs: Certidlisttype;

  constructor(data: Partial<Attributecertificaterefs> = {}) {
    this.id = data.id;
    this.certrefs = data.certrefs ?? {} as Certidlisttype;
  }

  toJSON(): Attributecertificaterefs {
    return {
      id: this.id,
      certrefs: this.certrefs,
    };
  }

  static fromJSON(json: Attributecertificaterefs): AttributecertificaterefsClass {
    return new AttributecertificaterefsClass(json);
  }
}

export interface Attributerevocationrefs {
  id?: any;
  crlrefs?: Crlrefstype;
  ocsprefs?: Ocsprefstype;
  otherrefs?: Othercertstatusrefstype;
}


export class AttributerevocationrefsClass implements Attributerevocationrefs {
  id?: any;
  crlrefs?: Crlrefstype;
  ocsprefs?: Ocsprefstype;
  otherrefs?: Othercertstatusrefstype;

  constructor(data: Partial<Attributerevocationrefs> = {}) {
    this.id = data.id;
    this.crlrefs = data.crlrefs;
    this.ocsprefs = data.ocsprefs;
    this.otherrefs = data.otherrefs;
  }

  toJSON(): Attributerevocationrefs {
    return {
      id: this.id,
      crlrefs: this.crlrefs,
      ocsprefs: this.ocsprefs,
      otherrefs: this.otherrefs,
    };
  }

  static fromJSON(json: Attributerevocationrefs): AttributerevocationrefsClass {
    return new AttributerevocationrefsClass(json);
  }
}

export interface Sigandrefstimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;
}


export class SigandrefstimestampClass implements Sigandrefstimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;

  constructor(data: Partial<Sigandrefstimestamp> = {}) {
    this.id = data.id;
    this.include = data.include;
    this.canonicalizationmethod = data.canonicalizationmethod;
    this.encapsulatedtimestamp = data.encapsulatedtimestamp ?? {} as Encapsulatedpkidatatype;
    this.xmltimestamp = data.xmltimestamp ?? {} as Anytype;
  }

  toJSON(): Sigandrefstimestamp {
    return {
      id: this.id,
      include: this.include,
      canonicalizationmethod: this.canonicalizationmethod,
      encapsulatedtimestamp: this.encapsulatedtimestamp,
      xmltimestamp: this.xmltimestamp,
    };
  }

  static fromJSON(json: Sigandrefstimestamp): SigandrefstimestampClass {
    return new SigandrefstimestampClass(json);
  }
}

export interface Refsonlytimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;
}


export class RefsonlytimestampClass implements Refsonlytimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;

  constructor(data: Partial<Refsonlytimestamp> = {}) {
    this.id = data.id;
    this.include = data.include;
    this.canonicalizationmethod = data.canonicalizationmethod;
    this.encapsulatedtimestamp = data.encapsulatedtimestamp ?? {} as Encapsulatedpkidatatype;
    this.xmltimestamp = data.xmltimestamp ?? {} as Anytype;
  }

  toJSON(): Refsonlytimestamp {
    return {
      id: this.id,
      include: this.include,
      canonicalizationmethod: this.canonicalizationmethod,
      encapsulatedtimestamp: this.encapsulatedtimestamp,
      xmltimestamp: this.xmltimestamp,
    };
  }

  static fromJSON(json: Refsonlytimestamp): RefsonlytimestampClass {
    return new RefsonlytimestampClass(json);
  }
}

export interface Certificatevalues {
  id?: any;
  encapsulatedx509certificate: Encapsulatedpkidatatype;
  othercertificate: Anytype;
}


export class CertificatevaluesClass implements Certificatevalues {
  id?: any;
  encapsulatedx509certificate: Encapsulatedpkidatatype;
  othercertificate: Anytype;

  constructor(data: Partial<Certificatevalues> = {}) {
    this.id = data.id;
    this.encapsulatedx509certificate = data.encapsulatedx509certificate ?? {} as Encapsulatedpkidatatype;
    this.othercertificate = data.othercertificate ?? {} as Anytype;
  }

  toJSON(): Certificatevalues {
    return {
      id: this.id,
      encapsulatedx509certificate: this.encapsulatedx509certificate,
      othercertificate: this.othercertificate,
    };
  }

  static fromJSON(json: Certificatevalues): CertificatevaluesClass {
    return new CertificatevaluesClass(json);
  }
}

export interface Revocationvalues {
  id?: any;
  crlvalues?: Crlvaluestype;
  ocspvalues?: Ocspvaluestype;
  othervalues?: Othercertstatusvaluestype;
}


export class RevocationvaluesClass implements Revocationvalues {
  id?: any;
  crlvalues?: Crlvaluestype;
  ocspvalues?: Ocspvaluestype;
  othervalues?: Othercertstatusvaluestype;

  constructor(data: Partial<Revocationvalues> = {}) {
    this.id = data.id;
    this.crlvalues = data.crlvalues;
    this.ocspvalues = data.ocspvalues;
    this.othervalues = data.othervalues;
  }

  toJSON(): Revocationvalues {
    return {
      id: this.id,
      crlvalues: this.crlvalues,
      ocspvalues: this.ocspvalues,
      othervalues: this.othervalues,
    };
  }

  static fromJSON(json: Revocationvalues): RevocationvaluesClass {
    return new RevocationvaluesClass(json);
  }
}

export interface Attrauthoritiescertvalues {
  id?: any;
  encapsulatedx509certificate: Encapsulatedpkidatatype;
  othercertificate: Anytype;
}


export class AttrauthoritiescertvaluesClass implements Attrauthoritiescertvalues {
  id?: any;
  encapsulatedx509certificate: Encapsulatedpkidatatype;
  othercertificate: Anytype;

  constructor(data: Partial<Attrauthoritiescertvalues> = {}) {
    this.id = data.id;
    this.encapsulatedx509certificate = data.encapsulatedx509certificate ?? {} as Encapsulatedpkidatatype;
    this.othercertificate = data.othercertificate ?? {} as Anytype;
  }

  toJSON(): Attrauthoritiescertvalues {
    return {
      id: this.id,
      encapsulatedx509certificate: this.encapsulatedx509certificate,
      othercertificate: this.othercertificate,
    };
  }

  static fromJSON(json: Attrauthoritiescertvalues): AttrauthoritiescertvaluesClass {
    return new AttrauthoritiescertvaluesClass(json);
  }
}

export interface Attributerevocationvalues {
  id?: any;
  crlvalues?: Crlvaluestype;
  ocspvalues?: Ocspvaluestype;
  othervalues?: Othercertstatusvaluestype;
}


export class AttributerevocationvaluesClass implements Attributerevocationvalues {
  id?: any;
  crlvalues?: Crlvaluestype;
  ocspvalues?: Ocspvaluestype;
  othervalues?: Othercertstatusvaluestype;

  constructor(data: Partial<Attributerevocationvalues> = {}) {
    this.id = data.id;
    this.crlvalues = data.crlvalues;
    this.ocspvalues = data.ocspvalues;
    this.othervalues = data.othervalues;
  }

  toJSON(): Attributerevocationvalues {
    return {
      id: this.id,
      crlvalues: this.crlvalues,
      ocspvalues: this.ocspvalues,
      othervalues: this.othervalues,
    };
  }

  static fromJSON(json: Attributerevocationvalues): AttributerevocationvaluesClass {
    return new AttributerevocationvaluesClass(json);
  }
}

export interface Archivetimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;
}


export class ArchivetimestampClass implements Archivetimestamp {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;

  constructor(data: Partial<Archivetimestamp> = {}) {
    this.id = data.id;
    this.include = data.include;
    this.canonicalizationmethod = data.canonicalizationmethod;
    this.encapsulatedtimestamp = data.encapsulatedtimestamp ?? {} as Encapsulatedpkidatatype;
    this.xmltimestamp = data.xmltimestamp ?? {} as Anytype;
  }

  toJSON(): Archivetimestamp {
    return {
      id: this.id,
      include: this.include,
      canonicalizationmethod: this.canonicalizationmethod,
      encapsulatedtimestamp: this.encapsulatedtimestamp,
      xmltimestamp: this.xmltimestamp,
    };
  }

  static fromJSON(json: Archivetimestamp): ArchivetimestampClass {
    return new ArchivetimestampClass(json);
  }
}
