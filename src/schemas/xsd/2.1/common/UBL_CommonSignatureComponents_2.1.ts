// Auto-generated from UBL-CommonSignatureComponents-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:CommonSignatureComponents-2

import { Signatureinformationtype } from "./UBL_SignatureAggregateComponents_2.1";

export interface Ubldocumentsignaturestype {
  signatureinformation: Signatureinformationtype[];
}


export class UbldocumentsignaturestypeClass implements Ubldocumentsignaturestype {
  signatureinformation: Signatureinformationtype[];

  constructor(data: Partial<Ubldocumentsignaturestype> = {}) {
    this.signatureinformation = data.signatureinformation ?? [];
  }

  toJSON(): Ubldocumentsignaturestype {
    return {
      signatureinformation: this.signatureinformation,
    };
  }

  static fromJSON(json: Ubldocumentsignaturestype): UbldocumentsignaturestypeClass {
    return new UbldocumentsignaturestypeClass(json);
  }
}

export interface Ubldocumentsignatures {
  signatureinformation: Signatureinformationtype[];
}


export class UbldocumentsignaturesClass implements Ubldocumentsignatures {
  signatureinformation: Signatureinformationtype[];

  constructor(data: Partial<Ubldocumentsignatures> = {}) {
    this.signatureinformation = data.signatureinformation ?? [];
  }

  toJSON(): Ubldocumentsignatures {
    return {
      signatureinformation: this.signatureinformation,
    };
  }

  static fromJSON(json: Ubldocumentsignatures): UbldocumentsignaturesClass {
    return new UbldocumentsignaturesClass(json);
  }
}
