// Auto-generated from UBLPE-VoidedDocuments-1.0.xsd
// Namespace: urn:sunat:names:specification:ubl:peru:schema:xsd:VoidedDocuments-1

import { Signaturetype, Supplierpartytype } from "../common/UBL_CommonAggregateComponents_2.0";
import { Ublversionidtype, Customizationidtype, Idtype, Referencedatetype, Issuedatetype, Notetype } from "../common/UBL_CommonBasicComponents_2.0";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.0";
import { Voideddocumentslinetype } from "../common/UBLPE_SunatAggregateComponents_1.0";

export interface Voideddocumentstype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid: Customizationidtype;
  id: Idtype;
  referencedate: Referencedatetype;
  issuedate: Issuedatetype;
  note?: Notetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  voideddocumentsline: Voideddocumentslinetype[];
}


export class VoideddocumentstypeClass implements Voideddocumentstype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid: Customizationidtype;
  id: Idtype;
  referencedate: Referencedatetype;
  issuedate: Issuedatetype;
  note?: Notetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  voideddocumentsline: Voideddocumentslinetype[];

  constructor(data: Partial<Voideddocumentstype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid ?? {} as Customizationidtype;
    this.id = data.id ?? {} as Idtype;
    this.referencedate = data.referencedate ?? {} as Referencedatetype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.note = data.note;
    this.signature = data.signature;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.voideddocumentsline = data.voideddocumentsline ?? [];
  }

  toJSON(): Voideddocumentstype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      id: this.id,
      referencedate: this.referencedate,
      issuedate: this.issuedate,
      note: this.note,
      signature: this.signature,
      accountingsupplierparty: this.accountingsupplierparty,
      voideddocumentsline: this.voideddocumentsline,
    };
  }

  static fromJSON(json: Voideddocumentstype): VoideddocumentstypeClass {
    return new VoideddocumentstypeClass(json);
  }
}

export interface Voideddocuments {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid: Customizationidtype;
  id: Idtype;
  referencedate: Referencedatetype;
  issuedate: Issuedatetype;
  note?: Notetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  voideddocumentsline: Voideddocumentslinetype[];
}


export class VoideddocumentsClass implements Voideddocuments {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid: Customizationidtype;
  id: Idtype;
  referencedate: Referencedatetype;
  issuedate: Issuedatetype;
  note?: Notetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  voideddocumentsline: Voideddocumentslinetype[];

  constructor(data: Partial<Voideddocuments> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid ?? {} as Customizationidtype;
    this.id = data.id ?? {} as Idtype;
    this.referencedate = data.referencedate ?? {} as Referencedatetype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.note = data.note;
    this.signature = data.signature;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.voideddocumentsline = data.voideddocumentsline ?? [];
  }

  toJSON(): Voideddocuments {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      id: this.id,
      referencedate: this.referencedate,
      issuedate: this.issuedate,
      note: this.note,
      signature: this.signature,
      accountingsupplierparty: this.accountingsupplierparty,
      voideddocumentsline: this.voideddocumentsline,
    };
  }

  static fromJSON(json: Voideddocuments): VoideddocumentsClass {
    return new VoideddocumentsClass(json);
  }
}
