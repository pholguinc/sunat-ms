// Auto-generated from UBL-XAdESv141-2.1.xsd
// Namespace: http://uri.etsi.org/01903/v1.4.1#

import { Canonicalizationmethodtype } from "./UBL_CommonBasicComponents_2.1";
import { Certificatevaluestype, Revocationvaluestype, Includetype, Encapsulatedpkidatatype, Anytype } from "./UBL_XAdESv132_2.1";

export interface Validationdatatype {
  id?: any;
  ur?: string;
  certificatevalues?: Certificatevaluestype;
  revocationvalues?: Revocationvaluestype;
}


export class ValidationdatatypeClass implements Validationdatatype {
  id?: any;
  ur?: string;
  certificatevalues?: Certificatevaluestype;
  revocationvalues?: Revocationvaluestype;

  constructor(data: Partial<Validationdatatype> = {}) {
    this.id = data.id;
    this.ur = data.ur;
    this.certificatevalues = data.certificatevalues;
    this.revocationvalues = data.revocationvalues;
  }

  toJSON(): Validationdatatype {
    return {
      id: this.id,
      ur: this.ur,
      certificatevalues: this.certificatevalues,
      revocationvalues: this.revocationvalues,
    };
  }

  static fromJSON(json: Validationdatatype): ValidationdatatypeClass {
    return new ValidationdatatypeClass(json);
  }
}

export interface Timestampvalidationdata {
  id?: any;
  ur?: string;
  certificatevalues?: Certificatevaluestype;
  revocationvalues?: Revocationvaluestype;
}


export class TimestampvalidationdataClass implements Timestampvalidationdata {
  id?: any;
  ur?: string;
  certificatevalues?: Certificatevaluestype;
  revocationvalues?: Revocationvaluestype;

  constructor(data: Partial<Timestampvalidationdata> = {}) {
    this.id = data.id;
    this.ur = data.ur;
    this.certificatevalues = data.certificatevalues;
    this.revocationvalues = data.revocationvalues;
  }

  toJSON(): Timestampvalidationdata {
    return {
      id: this.id,
      ur: this.ur,
      certificatevalues: this.certificatevalues,
      revocationvalues: this.revocationvalues,
    };
  }

  static fromJSON(json: Timestampvalidationdata): TimestampvalidationdataClass {
    return new TimestampvalidationdataClass(json);
  }
}

export interface Archivetimestampv2 {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;
}


export class Archivetimestampv2Class implements Archivetimestampv2 {
  id?: any;
  include?: Includetype[];
  canonicalizationmethod?: Canonicalizationmethodtype;
  encapsulatedtimestamp: Encapsulatedpkidatatype;
  xmltimestamp: Anytype;

  constructor(data: Partial<Archivetimestampv2> = {}) {
    this.id = data.id;
    this.include = data.include;
    this.canonicalizationmethod = data.canonicalizationmethod;
    this.encapsulatedtimestamp = data.encapsulatedtimestamp ?? {} as Encapsulatedpkidatatype;
    this.xmltimestamp = data.xmltimestamp ?? {} as Anytype;
  }

  toJSON(): Archivetimestampv2 {
    return {
      id: this.id,
      include: this.include,
      canonicalizationmethod: this.canonicalizationmethod,
      encapsulatedtimestamp: this.encapsulatedtimestamp,
      xmltimestamp: this.xmltimestamp,
    };
  }

  static fromJSON(json: Archivetimestampv2): Archivetimestampv2Class {
    return new Archivetimestampv2Class(json);
  }
}
