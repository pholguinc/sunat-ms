// Auto-generated from UBL-SignatureAggregateComponents-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:SignatureAggregateComponents-2

import { Signaturetype } from "./UBL_CommonAggregateComponents_2.1";
import { Idtype } from "./UBL_CommonBasicComponents_2.1";
import { Referencedsignatureidtype } from "./UBL_SignatureBasicComponents_2.1";

export interface Signatureinformationtype {
  id?: Idtype;
  referencedsignatureid?: Referencedsignatureidtype;
  signature?: Signaturetype;
}


export class SignatureinformationtypeClass implements Signatureinformationtype {
  id?: Idtype;
  referencedsignatureid?: Referencedsignatureidtype;
  signature?: Signaturetype;

  constructor(data: Partial<Signatureinformationtype> = {}) {
    this.id = data.id;
    this.referencedsignatureid = data.referencedsignatureid;
    this.signature = data.signature;
  }

  toJSON(): Signatureinformationtype {
    return {
      id: this.id,
      referencedsignatureid: this.referencedsignatureid,
      signature: this.signature,
    };
  }

  static fromJSON(json: Signatureinformationtype): SignatureinformationtypeClass {
    return new SignatureinformationtypeClass(json);
  }
}

export interface Signatureinformation {
  id?: Idtype;
  referencedsignatureid?: Referencedsignatureidtype;
  signature?: Signaturetype;
}


export class SignatureinformationClass implements Signatureinformation {
  id?: Idtype;
  referencedsignatureid?: Referencedsignatureidtype;
  signature?: Signaturetype;

  constructor(data: Partial<Signatureinformation> = {}) {
    this.id = data.id;
    this.referencedsignatureid = data.referencedsignatureid;
    this.signature = data.signature;
  }

  toJSON(): Signatureinformation {
    return {
      id: this.id,
      referencedsignatureid: this.referencedsignatureid,
      signature: this.signature,
    };
  }

  static fromJSON(json: Signatureinformation): SignatureinformationClass {
    return new SignatureinformationClass(json);
  }
}
