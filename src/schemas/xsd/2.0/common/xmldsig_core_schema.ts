// Auto-generated from xmldsig-core-schema.xsd
// Namespace: http://www.w3.org/2000/09/xmldsig#

export interface Cryptobinary {
  value: Uint8Array;
}


export class CryptobinaryClass implements Cryptobinary {
  value: Uint8Array;

  constructor(data: Partial<Cryptobinary> = {}) {
    this.value = data.value ?? new Uint8Array();
  }

  toJSON(): Cryptobinary {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Cryptobinary): CryptobinaryClass {
    return new CryptobinaryClass(json);
  }
}

export interface Signaturetype {
  id?: any;
  signedinfo: Signedinfotype;
  signaturevalue: Signaturevaluetype;
  keyinfo?: Keyinfotype;
  object?: Objecttype[];
}


export class SignaturetypeClass implements Signaturetype {
  id?: any;
  signedinfo: Signedinfotype;
  signaturevalue: Signaturevaluetype;
  keyinfo?: Keyinfotype;
  object?: Objecttype[];

  constructor(data: Partial<Signaturetype> = {}) {
    this.id = data.id;
    this.signedinfo = data.signedinfo ?? {} as Signedinfotype;
    this.signaturevalue = data.signaturevalue ?? {} as Signaturevaluetype;
    this.keyinfo = data.keyinfo;
    this.object = data.object;
  }

  toJSON(): Signaturetype {
    return {
      id: this.id,
      signedinfo: this.signedinfo,
      signaturevalue: this.signaturevalue,
      keyinfo: this.keyinfo,
      object: this.object,
    };
  }

  static fromJSON(json: Signaturetype): SignaturetypeClass {
    return new SignaturetypeClass(json);
  }
}

export interface Signaturevaluetype {
  id?: any;
}


export class SignaturevaluetypeClass implements Signaturevaluetype {
  id?: any;

  constructor(data: Partial<Signaturevaluetype> = {}) {
    this.id = data.id;
  }

  toJSON(): Signaturevaluetype {
    return {
      id: this.id,
    };
  }

  static fromJSON(json: Signaturevaluetype): SignaturevaluetypeClass {
    return new SignaturevaluetypeClass(json);
  }
}

export interface Signedinfotype {
  id?: any;
  canonicalizationmethod: Canonicalizationmethodtype;
  signaturemethod: Signaturemethodtype;
  reference: Referencetype[];
}


export class SignedinfotypeClass implements Signedinfotype {
  id?: any;
  canonicalizationmethod: Canonicalizationmethodtype;
  signaturemethod: Signaturemethodtype;
  reference: Referencetype[];

  constructor(data: Partial<Signedinfotype> = {}) {
    this.id = data.id;
    this.canonicalizationmethod = data.canonicalizationmethod ?? {} as Canonicalizationmethodtype;
    this.signaturemethod = data.signaturemethod ?? {} as Signaturemethodtype;
    this.reference = data.reference ?? [];
  }

  toJSON(): Signedinfotype {
    return {
      id: this.id,
      canonicalizationmethod: this.canonicalizationmethod,
      signaturemethod: this.signaturemethod,
      reference: this.reference,
    };
  }

  static fromJSON(json: Signedinfotype): SignedinfotypeClass {
    return new SignedinfotypeClass(json);
  }
}

export interface Canonicalizationmethodtype {
  algorithm: string;
}


export class CanonicalizationmethodtypeClass implements Canonicalizationmethodtype {
  algorithm: string;

  constructor(data: Partial<Canonicalizationmethodtype> = {}) {
    this.algorithm = data.algorithm ?? "";
  }

  toJSON(): Canonicalizationmethodtype {
    return {
      algorithm: this.algorithm,
    };
  }

  static fromJSON(json: Canonicalizationmethodtype): CanonicalizationmethodtypeClass {
    return new CanonicalizationmethodtypeClass(json);
  }
}

export interface Signaturemethodtype {
  algorithm: string;
  hmacoutputlength?: any;
}


export class SignaturemethodtypeClass implements Signaturemethodtype {
  algorithm: string;
  hmacoutputlength?: any;

  constructor(data: Partial<Signaturemethodtype> = {}) {
    this.algorithm = data.algorithm ?? "";
    this.hmacoutputlength = data.hmacoutputlength;
  }

  toJSON(): Signaturemethodtype {
    return {
      algorithm: this.algorithm,
      hmacoutputlength: this.hmacoutputlength,
    };
  }

  static fromJSON(json: Signaturemethodtype): SignaturemethodtypeClass {
    return new SignaturemethodtypeClass(json);
  }
}

export interface Referencetype {
  id?: any;
  uri?: string;
  type?: string;
  transforms?: Transformstype;
  digestmethod: Digestmethodtype;
  digestvalue: any;
}


export class ReferencetypeClass implements Referencetype {
  id?: any;
  uri?: string;
  type?: string;
  transforms?: Transformstype;
  digestmethod: Digestmethodtype;
  digestvalue: any;

  constructor(data: Partial<Referencetype> = {}) {
    this.id = data.id;
    this.uri = data.uri;
    this.type = data.type;
    this.transforms = data.transforms;
    this.digestmethod = data.digestmethod ?? {} as Digestmethodtype;
    this.digestvalue = data.digestvalue ?? undefined;
  }

  toJSON(): Referencetype {
    return {
      id: this.id,
      uri: this.uri,
      type: this.type,
      transforms: this.transforms,
      digestmethod: this.digestmethod,
      digestvalue: this.digestvalue,
    };
  }

  static fromJSON(json: Referencetype): ReferencetypeClass {
    return new ReferencetypeClass(json);
  }
}

export interface Transformstype {
  transform: Transformtype[];
}


export class TransformstypeClass implements Transformstype {
  transform: Transformtype[];

  constructor(data: Partial<Transformstype> = {}) {
    this.transform = data.transform ?? [];
  }

  toJSON(): Transformstype {
    return {
      transform: this.transform,
    };
  }

  static fromJSON(json: Transformstype): TransformstypeClass {
    return new TransformstypeClass(json);
  }
}

export interface Transformtype {
  algorithm: string;
  xpath: string;
}


export class TransformtypeClass implements Transformtype {
  algorithm: string;
  xpath: string;

  constructor(data: Partial<Transformtype> = {}) {
    this.algorithm = data.algorithm ?? "";
    this.xpath = data.xpath ?? "";
  }

  toJSON(): Transformtype {
    return {
      algorithm: this.algorithm,
      xpath: this.xpath,
    };
  }

  static fromJSON(json: Transformtype): TransformtypeClass {
    return new TransformtypeClass(json);
  }
}

export interface Digestmethodtype {
  algorithm: string;
}


export class DigestmethodtypeClass implements Digestmethodtype {
  algorithm: string;

  constructor(data: Partial<Digestmethodtype> = {}) {
    this.algorithm = data.algorithm ?? "";
  }

  toJSON(): Digestmethodtype {
    return {
      algorithm: this.algorithm,
    };
  }

  static fromJSON(json: Digestmethodtype): DigestmethodtypeClass {
    return new DigestmethodtypeClass(json);
  }
}

export interface Digestvaluetype {
  value: Uint8Array;
}


export class DigestvaluetypeClass implements Digestvaluetype {
  value: Uint8Array;

  constructor(data: Partial<Digestvaluetype> = {}) {
    this.value = data.value ?? new Uint8Array();
  }

  toJSON(): Digestvaluetype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Digestvaluetype): DigestvaluetypeClass {
    return new DigestvaluetypeClass(json);
  }
}

export interface Keyinfotype {
  id?: any;
  keyname: string;
  keyvalue: Keyvaluetype;
  retrievalmethod: Retrievalmethodtype;
  x509data: X509datatype;
  pgpdata: Pgpdatatype;
  spkidata: Spkidatatype;
  mgmtdata: string;
}


export class KeyinfotypeClass implements Keyinfotype {
  id?: any;
  keyname: string;
  keyvalue: Keyvaluetype;
  retrievalmethod: Retrievalmethodtype;
  x509data: X509datatype;
  pgpdata: Pgpdatatype;
  spkidata: Spkidatatype;
  mgmtdata: string;

  constructor(data: Partial<Keyinfotype> = {}) {
    this.id = data.id;
    this.keyname = data.keyname ?? "";
    this.keyvalue = data.keyvalue ?? {} as Keyvaluetype;
    this.retrievalmethod = data.retrievalmethod ?? {} as Retrievalmethodtype;
    this.x509data = data.x509data ?? {} as X509datatype;
    this.pgpdata = data.pgpdata ?? {} as Pgpdatatype;
    this.spkidata = data.spkidata ?? {} as Spkidatatype;
    this.mgmtdata = data.mgmtdata ?? "";
  }

  toJSON(): Keyinfotype {
    return {
      id: this.id,
      keyname: this.keyname,
      keyvalue: this.keyvalue,
      retrievalmethod: this.retrievalmethod,
      x509data: this.x509data,
      pgpdata: this.pgpdata,
      spkidata: this.spkidata,
      mgmtdata: this.mgmtdata,
    };
  }

  static fromJSON(json: Keyinfotype): KeyinfotypeClass {
    return new KeyinfotypeClass(json);
  }
}

export interface Keyvaluetype {
  dsakeyvalue: Dsakeyvaluetype;
  rsakeyvalue: Rsakeyvaluetype;
}


export class KeyvaluetypeClass implements Keyvaluetype {
  dsakeyvalue: Dsakeyvaluetype;
  rsakeyvalue: Rsakeyvaluetype;

  constructor(data: Partial<Keyvaluetype> = {}) {
    this.dsakeyvalue = data.dsakeyvalue ?? {} as Dsakeyvaluetype;
    this.rsakeyvalue = data.rsakeyvalue ?? {} as Rsakeyvaluetype;
  }

  toJSON(): Keyvaluetype {
    return {
      dsakeyvalue: this.dsakeyvalue,
      rsakeyvalue: this.rsakeyvalue,
    };
  }

  static fromJSON(json: Keyvaluetype): KeyvaluetypeClass {
    return new KeyvaluetypeClass(json);
  }
}

export interface Retrievalmethodtype {
  uri?: string;
  type?: string;
  transforms?: Transformstype;
}


export class RetrievalmethodtypeClass implements Retrievalmethodtype {
  uri?: string;
  type?: string;
  transforms?: Transformstype;

  constructor(data: Partial<Retrievalmethodtype> = {}) {
    this.uri = data.uri;
    this.type = data.type;
    this.transforms = data.transforms;
  }

  toJSON(): Retrievalmethodtype {
    return {
      uri: this.uri,
      type: this.type,
      transforms: this.transforms,
    };
  }

  static fromJSON(json: Retrievalmethodtype): RetrievalmethodtypeClass {
    return new RetrievalmethodtypeClass(json);
  }
}

export interface X509datatype {
  x509issuerserial: X509issuerserialtype;
  x509ski: Uint8Array;
  x509subjectname: string;
  x509certificate: Uint8Array;
  x509crl: Uint8Array;
}


export class X509datatypeClass implements X509datatype {
  x509issuerserial: X509issuerserialtype;
  x509ski: Uint8Array;
  x509subjectname: string;
  x509certificate: Uint8Array;
  x509crl: Uint8Array;

  constructor(data: Partial<X509datatype> = {}) {
    this.x509issuerserial = data.x509issuerserial ?? {} as X509issuerserialtype;
    this.x509ski = data.x509ski ?? new Uint8Array();
    this.x509subjectname = data.x509subjectname ?? "";
    this.x509certificate = data.x509certificate ?? new Uint8Array();
    this.x509crl = data.x509crl ?? new Uint8Array();
  }

  toJSON(): X509datatype {
    return {
      x509issuerserial: this.x509issuerserial,
      x509ski: this.x509ski,
      x509subjectname: this.x509subjectname,
      x509certificate: this.x509certificate,
      x509crl: this.x509crl,
    };
  }

  static fromJSON(json: X509datatype): X509datatypeClass {
    return new X509datatypeClass(json);
  }
}

export interface X509issuerserialtype {
  x509issuername: string;
  x509serialnumber: number;
}


export class X509issuerserialtypeClass implements X509issuerserialtype {
  x509issuername: string;
  x509serialnumber: number;

  constructor(data: Partial<X509issuerserialtype> = {}) {
    this.x509issuername = data.x509issuername ?? "";
    this.x509serialnumber = data.x509serialnumber ?? 0;
  }

  toJSON(): X509issuerserialtype {
    return {
      x509issuername: this.x509issuername,
      x509serialnumber: this.x509serialnumber,
    };
  }

  static fromJSON(json: X509issuerserialtype): X509issuerserialtypeClass {
    return new X509issuerserialtypeClass(json);
  }
}

export interface Pgpdatatype {
  pgpkeyid: Uint8Array;
  pgpkeypacket?: Uint8Array;
}


export class PgpdatatypeClass implements Pgpdatatype {
  pgpkeyid: Uint8Array;
  pgpkeypacket?: Uint8Array;

  constructor(data: Partial<Pgpdatatype> = {}) {
    this.pgpkeyid = data.pgpkeyid ?? new Uint8Array();
    this.pgpkeypacket = data.pgpkeypacket;
  }

  toJSON(): Pgpdatatype {
    return {
      pgpkeyid: this.pgpkeyid,
      pgpkeypacket: this.pgpkeypacket,
    };
  }

  static fromJSON(json: Pgpdatatype): PgpdatatypeClass {
    return new PgpdatatypeClass(json);
  }
}

export interface Spkidatatype {
  spkisexp: Uint8Array;
}


export class SpkidatatypeClass implements Spkidatatype {
  spkisexp: Uint8Array;

  constructor(data: Partial<Spkidatatype> = {}) {
    this.spkisexp = data.spkisexp ?? new Uint8Array();
  }

  toJSON(): Spkidatatype {
    return {
      spkisexp: this.spkisexp,
    };
  }

  static fromJSON(json: Spkidatatype): SpkidatatypeClass {
    return new SpkidatatypeClass(json);
  }
}

export interface Objecttype {
  id?: any;
  mimetype?: string;
  encoding?: string;
}


export class ObjecttypeClass implements Objecttype {
  id?: any;
  mimetype?: string;
  encoding?: string;

  constructor(data: Partial<Objecttype> = {}) {
    this.id = data.id;
    this.mimetype = data.mimetype;
    this.encoding = data.encoding;
  }

  toJSON(): Objecttype {
    return {
      id: this.id,
      mimetype: this.mimetype,
      encoding: this.encoding,
    };
  }

  static fromJSON(json: Objecttype): ObjecttypeClass {
    return new ObjecttypeClass(json);
  }
}

export interface Manifesttype {
  id?: any;
  reference: Referencetype[];
}


export class ManifesttypeClass implements Manifesttype {
  id?: any;
  reference: Referencetype[];

  constructor(data: Partial<Manifesttype> = {}) {
    this.id = data.id;
    this.reference = data.reference ?? [];
  }

  toJSON(): Manifesttype {
    return {
      id: this.id,
      reference: this.reference,
    };
  }

  static fromJSON(json: Manifesttype): ManifesttypeClass {
    return new ManifesttypeClass(json);
  }
}

export interface Signaturepropertiestype {
  id?: any;
  signatureproperty: Signaturepropertytype[];
}


export class SignaturepropertiestypeClass implements Signaturepropertiestype {
  id?: any;
  signatureproperty: Signaturepropertytype[];

  constructor(data: Partial<Signaturepropertiestype> = {}) {
    this.id = data.id;
    this.signatureproperty = data.signatureproperty ?? [];
  }

  toJSON(): Signaturepropertiestype {
    return {
      id: this.id,
      signatureproperty: this.signatureproperty,
    };
  }

  static fromJSON(json: Signaturepropertiestype): SignaturepropertiestypeClass {
    return new SignaturepropertiestypeClass(json);
  }
}

export interface Signaturepropertytype {
  target: string;
  id?: any;
}


export class SignaturepropertytypeClass implements Signaturepropertytype {
  target: string;
  id?: any;

  constructor(data: Partial<Signaturepropertytype> = {}) {
    this.target = data.target ?? "";
    this.id = data.id;
  }

  toJSON(): Signaturepropertytype {
    return {
      target: this.target,
      id: this.id,
    };
  }

  static fromJSON(json: Signaturepropertytype): SignaturepropertytypeClass {
    return new SignaturepropertytypeClass(json);
  }
}

export interface Hmacoutputlengthtype {
  value: number;
}


export class HmacoutputlengthtypeClass implements Hmacoutputlengthtype {
  value: number;

  constructor(data: Partial<Hmacoutputlengthtype> = {}) {
    this.value = data.value ?? 0;
  }

  toJSON(): Hmacoutputlengthtype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Hmacoutputlengthtype): HmacoutputlengthtypeClass {
    return new HmacoutputlengthtypeClass(json);
  }
}

export interface Dsakeyvaluetype {
  p: any;
  q: any;
  g?: any;
  y: any;
  j?: any;
  seed: any;
  pgencounter: any;
}


export class DsakeyvaluetypeClass implements Dsakeyvaluetype {
  p: any;
  q: any;
  g?: any;
  y: any;
  j?: any;
  seed: any;
  pgencounter: any;

  constructor(data: Partial<Dsakeyvaluetype> = {}) {
    this.p = data.p ?? undefined;
    this.q = data.q ?? undefined;
    this.g = data.g;
    this.y = data.y ?? undefined;
    this.j = data.j;
    this.seed = data.seed ?? undefined;
    this.pgencounter = data.pgencounter ?? undefined;
  }

  toJSON(): Dsakeyvaluetype {
    return {
      p: this.p,
      q: this.q,
      g: this.g,
      y: this.y,
      j: this.j,
      seed: this.seed,
      pgencounter: this.pgencounter,
    };
  }

  static fromJSON(json: Dsakeyvaluetype): DsakeyvaluetypeClass {
    return new DsakeyvaluetypeClass(json);
  }
}

export interface Rsakeyvaluetype {
  modulus: any;
  exponent: any;
}


export class RsakeyvaluetypeClass implements Rsakeyvaluetype {
  modulus: any;
  exponent: any;

  constructor(data: Partial<Rsakeyvaluetype> = {}) {
    this.modulus = data.modulus ?? undefined;
    this.exponent = data.exponent ?? undefined;
  }

  toJSON(): Rsakeyvaluetype {
    return {
      modulus: this.modulus,
      exponent: this.exponent,
    };
  }

  static fromJSON(json: Rsakeyvaluetype): RsakeyvaluetypeClass {
    return new RsakeyvaluetypeClass(json);
  }
}

export interface Signature {
  id?: any;
  signedinfo: Signedinfotype;
  signaturevalue: Signaturevaluetype;
  keyinfo?: Keyinfotype;
  object?: Objecttype[];
}


export class SignatureClass implements Signature {
  id?: any;
  signedinfo: Signedinfotype;
  signaturevalue: Signaturevaluetype;
  keyinfo?: Keyinfotype;
  object?: Objecttype[];

  constructor(data: Partial<Signature> = {}) {
    this.id = data.id;
    this.signedinfo = data.signedinfo ?? {} as Signedinfotype;
    this.signaturevalue = data.signaturevalue ?? {} as Signaturevaluetype;
    this.keyinfo = data.keyinfo;
    this.object = data.object;
  }

  toJSON(): Signature {
    return {
      id: this.id,
      signedinfo: this.signedinfo,
      signaturevalue: this.signaturevalue,
      keyinfo: this.keyinfo,
      object: this.object,
    };
  }

  static fromJSON(json: Signature): SignatureClass {
    return new SignatureClass(json);
  }
}

export interface Signaturevalue {
  id?: any;
}


export class SignaturevalueClass implements Signaturevalue {
  id?: any;

  constructor(data: Partial<Signaturevalue> = {}) {
    this.id = data.id;
  }

  toJSON(): Signaturevalue {
    return {
      id: this.id,
    };
  }

  static fromJSON(json: Signaturevalue): SignaturevalueClass {
    return new SignaturevalueClass(json);
  }
}

export interface Signedinfo {
  id?: any;
  canonicalizationmethod: Canonicalizationmethodtype;
  signaturemethod: Signaturemethodtype;
  reference: Referencetype[];
}


export class SignedinfoClass implements Signedinfo {
  id?: any;
  canonicalizationmethod: Canonicalizationmethodtype;
  signaturemethod: Signaturemethodtype;
  reference: Referencetype[];

  constructor(data: Partial<Signedinfo> = {}) {
    this.id = data.id;
    this.canonicalizationmethod = data.canonicalizationmethod ?? {} as Canonicalizationmethodtype;
    this.signaturemethod = data.signaturemethod ?? {} as Signaturemethodtype;
    this.reference = data.reference ?? [];
  }

  toJSON(): Signedinfo {
    return {
      id: this.id,
      canonicalizationmethod: this.canonicalizationmethod,
      signaturemethod: this.signaturemethod,
      reference: this.reference,
    };
  }

  static fromJSON(json: Signedinfo): SignedinfoClass {
    return new SignedinfoClass(json);
  }
}

export interface Canonicalizationmethod {
  algorithm: string;
}


export class CanonicalizationmethodClass implements Canonicalizationmethod {
  algorithm: string;

  constructor(data: Partial<Canonicalizationmethod> = {}) {
    this.algorithm = data.algorithm ?? "";
  }

  toJSON(): Canonicalizationmethod {
    return {
      algorithm: this.algorithm,
    };
  }

  static fromJSON(json: Canonicalizationmethod): CanonicalizationmethodClass {
    return new CanonicalizationmethodClass(json);
  }
}

export interface Signaturemethod {
  algorithm: string;
  hmacoutputlength?: any;
}


export class SignaturemethodClass implements Signaturemethod {
  algorithm: string;
  hmacoutputlength?: any;

  constructor(data: Partial<Signaturemethod> = {}) {
    this.algorithm = data.algorithm ?? "";
    this.hmacoutputlength = data.hmacoutputlength;
  }

  toJSON(): Signaturemethod {
    return {
      algorithm: this.algorithm,
      hmacoutputlength: this.hmacoutputlength,
    };
  }

  static fromJSON(json: Signaturemethod): SignaturemethodClass {
    return new SignaturemethodClass(json);
  }
}

export interface Reference {
  id?: any;
  uri?: string;
  type?: string;
  transforms?: Transformstype;
  digestmethod: Digestmethodtype;
  digestvalue: any;
}


export class ReferenceClass implements Reference {
  id?: any;
  uri?: string;
  type?: string;
  transforms?: Transformstype;
  digestmethod: Digestmethodtype;
  digestvalue: any;

  constructor(data: Partial<Reference> = {}) {
    this.id = data.id;
    this.uri = data.uri;
    this.type = data.type;
    this.transforms = data.transforms;
    this.digestmethod = data.digestmethod ?? {} as Digestmethodtype;
    this.digestvalue = data.digestvalue ?? undefined;
  }

  toJSON(): Reference {
    return {
      id: this.id,
      uri: this.uri,
      type: this.type,
      transforms: this.transforms,
      digestmethod: this.digestmethod,
      digestvalue: this.digestvalue,
    };
  }

  static fromJSON(json: Reference): ReferenceClass {
    return new ReferenceClass(json);
  }
}

export interface Transforms {
  transform: Transformtype[];
}


export class TransformsClass implements Transforms {
  transform: Transformtype[];

  constructor(data: Partial<Transforms> = {}) {
    this.transform = data.transform ?? [];
  }

  toJSON(): Transforms {
    return {
      transform: this.transform,
    };
  }

  static fromJSON(json: Transforms): TransformsClass {
    return new TransformsClass(json);
  }
}

export interface Transform {
  algorithm: string;
  xpath: string;
}


export class TransformClass implements Transform {
  algorithm: string;
  xpath: string;

  constructor(data: Partial<Transform> = {}) {
    this.algorithm = data.algorithm ?? "";
    this.xpath = data.xpath ?? "";
  }

  toJSON(): Transform {
    return {
      algorithm: this.algorithm,
      xpath: this.xpath,
    };
  }

  static fromJSON(json: Transform): TransformClass {
    return new TransformClass(json);
  }
}

export interface Digestmethod {
  algorithm: string;
}


export class DigestmethodClass implements Digestmethod {
  algorithm: string;

  constructor(data: Partial<Digestmethod> = {}) {
    this.algorithm = data.algorithm ?? "";
  }

  toJSON(): Digestmethod {
    return {
      algorithm: this.algorithm,
    };
  }

  static fromJSON(json: Digestmethod): DigestmethodClass {
    return new DigestmethodClass(json);
  }
}

export interface Keyinfo {
  id?: any;
  keyname: string;
  keyvalue: Keyvaluetype;
  retrievalmethod: Retrievalmethodtype;
  x509data: X509datatype;
  pgpdata: Pgpdatatype;
  spkidata: Spkidatatype;
  mgmtdata: string;
}


export class KeyinfoClass implements Keyinfo {
  id?: any;
  keyname: string;
  keyvalue: Keyvaluetype;
  retrievalmethod: Retrievalmethodtype;
  x509data: X509datatype;
  pgpdata: Pgpdatatype;
  spkidata: Spkidatatype;
  mgmtdata: string;

  constructor(data: Partial<Keyinfo> = {}) {
    this.id = data.id;
    this.keyname = data.keyname ?? "";
    this.keyvalue = data.keyvalue ?? {} as Keyvaluetype;
    this.retrievalmethod = data.retrievalmethod ?? {} as Retrievalmethodtype;
    this.x509data = data.x509data ?? {} as X509datatype;
    this.pgpdata = data.pgpdata ?? {} as Pgpdatatype;
    this.spkidata = data.spkidata ?? {} as Spkidatatype;
    this.mgmtdata = data.mgmtdata ?? "";
  }

  toJSON(): Keyinfo {
    return {
      id: this.id,
      keyname: this.keyname,
      keyvalue: this.keyvalue,
      retrievalmethod: this.retrievalmethod,
      x509data: this.x509data,
      pgpdata: this.pgpdata,
      spkidata: this.spkidata,
      mgmtdata: this.mgmtdata,
    };
  }

  static fromJSON(json: Keyinfo): KeyinfoClass {
    return new KeyinfoClass(json);
  }
}

export interface Keyvalue {
  dsakeyvalue: Dsakeyvaluetype;
  rsakeyvalue: Rsakeyvaluetype;
}


export class KeyvalueClass implements Keyvalue {
  dsakeyvalue: Dsakeyvaluetype;
  rsakeyvalue: Rsakeyvaluetype;

  constructor(data: Partial<Keyvalue> = {}) {
    this.dsakeyvalue = data.dsakeyvalue ?? {} as Dsakeyvaluetype;
    this.rsakeyvalue = data.rsakeyvalue ?? {} as Rsakeyvaluetype;
  }

  toJSON(): Keyvalue {
    return {
      dsakeyvalue: this.dsakeyvalue,
      rsakeyvalue: this.rsakeyvalue,
    };
  }

  static fromJSON(json: Keyvalue): KeyvalueClass {
    return new KeyvalueClass(json);
  }
}

export interface Retrievalmethod {
  uri?: string;
  type?: string;
  transforms?: Transformstype;
}


export class RetrievalmethodClass implements Retrievalmethod {
  uri?: string;
  type?: string;
  transforms?: Transformstype;

  constructor(data: Partial<Retrievalmethod> = {}) {
    this.uri = data.uri;
    this.type = data.type;
    this.transforms = data.transforms;
  }

  toJSON(): Retrievalmethod {
    return {
      uri: this.uri,
      type: this.type,
      transforms: this.transforms,
    };
  }

  static fromJSON(json: Retrievalmethod): RetrievalmethodClass {
    return new RetrievalmethodClass(json);
  }
}

export interface X509data {
  x509issuerserial: X509issuerserialtype;
  x509ski: Uint8Array;
  x509subjectname: string;
  x509certificate: Uint8Array;
  x509crl: Uint8Array;
}


export class X509dataClass implements X509data {
  x509issuerserial: X509issuerserialtype;
  x509ski: Uint8Array;
  x509subjectname: string;
  x509certificate: Uint8Array;
  x509crl: Uint8Array;

  constructor(data: Partial<X509data> = {}) {
    this.x509issuerserial = data.x509issuerserial ?? {} as X509issuerserialtype;
    this.x509ski = data.x509ski ?? new Uint8Array();
    this.x509subjectname = data.x509subjectname ?? "";
    this.x509certificate = data.x509certificate ?? new Uint8Array();
    this.x509crl = data.x509crl ?? new Uint8Array();
  }

  toJSON(): X509data {
    return {
      x509issuerserial: this.x509issuerserial,
      x509ski: this.x509ski,
      x509subjectname: this.x509subjectname,
      x509certificate: this.x509certificate,
      x509crl: this.x509crl,
    };
  }

  static fromJSON(json: X509data): X509dataClass {
    return new X509dataClass(json);
  }
}

export interface Pgpdata {
  pgpkeyid: Uint8Array;
  pgpkeypacket?: Uint8Array;
}


export class PgpdataClass implements Pgpdata {
  pgpkeyid: Uint8Array;
  pgpkeypacket: Uint8Array;

  constructor(data: Partial<Pgpdata> = {}) {
    this.pgpkeyid = data.pgpkeyid ?? new Uint8Array();
    this.pgpkeypacket = data.pgpkeypacket ?? new Uint8Array();
  }

  toJSON(): Pgpdata {
    return {
      pgpkeyid: this.pgpkeyid,
      pgpkeypacket: this.pgpkeypacket,
    };
  }

  static fromJSON(json: Pgpdata): PgpdataClass {
    return new PgpdataClass(json);
  }
}

export interface Spkidata {
  spkisexp: Uint8Array;
}


export class SpkidataClass implements Spkidata {
  spkisexp: Uint8Array;

  constructor(data: Partial<Spkidata> = {}) {
    this.spkisexp = data.spkisexp ?? new Uint8Array();
  }

  toJSON(): Spkidata {
    return {
      spkisexp: this.spkisexp,
    };
  }

  static fromJSON(json: Spkidata): SpkidataClass {
    return new SpkidataClass(json);
  }
}

export interface Object {
  id?: any;
  mimetype?: string;
  encoding?: string;
}


export class ObjectClass implements Object {
  id?: any;
  mimetype?: string;
  encoding?: string;

  constructor(data: Partial<Object> = {}) {
    this.id = data.id;
    this.mimetype = data.mimetype;
    this.encoding = data.encoding;
  }

  toJSON(): Object {
    return {
      id: this.id,
      mimetype: this.mimetype,
      encoding: this.encoding,
    };
  }

  static fromJSON(json: Object): ObjectClass {
    return new ObjectClass(json);
  }
}

export interface Manifest {
  id?: any;
  reference: Referencetype[];
}


export class ManifestClass implements Manifest {
  id?: any;
  reference: Referencetype[];

  constructor(data: Partial<Manifest> = {}) {
    this.id = data.id;
    this.reference = data.reference ?? [];
  }

  toJSON(): Manifest {
    return {
      id: this.id,
      reference: this.reference,
    };
  }

  static fromJSON(json: Manifest): ManifestClass {
    return new ManifestClass(json);
  }
}

export interface Signatureproperties {
  id?: any;
  signatureproperty: Signaturepropertytype[];
}


export class SignaturepropertiesClass implements Signatureproperties {
  id?: any;
  signatureproperty: Signaturepropertytype[];

  constructor(data: Partial<Signatureproperties> = {}) {
    this.id = data.id;
    this.signatureproperty = data.signatureproperty ?? [];
  }

  toJSON(): Signatureproperties {
    return {
      id: this.id,
      signatureproperty: this.signatureproperty,
    };
  }

  static fromJSON(json: Signatureproperties): SignaturepropertiesClass {
    return new SignaturepropertiesClass(json);
  }
}

export interface Signatureproperty {
  target: string;
  id?: any;
}


export class SignaturepropertyClass implements Signatureproperty {
  target: string;
  id?: any;

  constructor(data: Partial<Signatureproperty> = {}) {
    this.target = data.target ?? "";
    this.id = data.id;
  }

  toJSON(): Signatureproperty {
    return {
      target: this.target,
      id: this.id,
    };
  }

  static fromJSON(json: Signatureproperty): SignaturepropertyClass {
    return new SignaturepropertyClass(json);
  }
}

export interface Dsakeyvalue {
  p: any;
  q: any;
  g?: any;
  y: any;
  j?: any;
  seed: any;
  pgencounter: any;
}


export class DsakeyvalueClass implements Dsakeyvalue {
  p: any;
  q: any;
  g?: any;
  y: any;
  j?: any;
  seed: any;
  pgencounter: any;

  constructor(data: Partial<Dsakeyvalue> = {}) {
    this.p = data.p ?? undefined;
    this.q = data.q ?? undefined;
    this.g = data.g;
    this.y = data.y ?? undefined;
    this.j = data.j;
    this.seed = data.seed ?? undefined;
    this.pgencounter = data.pgencounter ?? undefined;
  }

  toJSON(): Dsakeyvalue {
    return {
      p: this.p,
      q: this.q,
      g: this.g,
      y: this.y,
      j: this.j,
      seed: this.seed,
      pgencounter: this.pgencounter,
    };
  }

  static fromJSON(json: Dsakeyvalue): DsakeyvalueClass {
    return new DsakeyvalueClass(json);
  }
}

export interface Rsakeyvalue {
  modulus: any;
  exponent: any;
}


export class RsakeyvalueClass implements Rsakeyvalue {
  modulus: any;
  exponent: any;

  constructor(data: Partial<Rsakeyvalue> = {}) {
    this.modulus = data.modulus ?? undefined;
    this.exponent = data.exponent ?? undefined;
  }

  toJSON(): Rsakeyvalue {
    return {
      modulus: this.modulus,
      exponent: this.exponent,
    };
  }

  static fromJSON(json: Rsakeyvalue): RsakeyvalueClass {
    return new RsakeyvalueClass(json);
  }
}
