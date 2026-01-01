// Auto-generated from UBLPE-SummaryDocuments-1.0.xsd
// Namespace: urn:sunat:names:specification:ubl:peru:schema:xsd:SummaryDocuments-1

import { Signaturetype, Supplierpartytype } from "../common/UBL_CommonAggregateComponents_2.0";
import { Ublversionidtype, Customizationidtype, Idtype, Referencedatetype, Issuedatetype, Notetype } from "../common/UBL_CommonBasicComponents_2.0";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.0";
import { Summarydocumentslinetype } from "../common/UBLPE_SunatAggregateComponents_1.0";

export interface Summarydocumentstype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid: Customizationidtype;
  id: Idtype;
  referencedate: Referencedatetype;
  issuedate: Issuedatetype;
  note?: Notetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  summarydocumentsline: Summarydocumentslinetype[];
}


export class SummarydocumentstypeClass implements Summarydocumentstype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid: Customizationidtype;
  id: Idtype;
  referencedate: Referencedatetype;
  issuedate: Issuedatetype;
  note?: Notetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  summarydocumentsline: Summarydocumentslinetype[];

  constructor(data: Partial<Summarydocumentstype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid ?? {} as Customizationidtype;
    this.id = data.id ?? {} as Idtype;
    this.referencedate = data.referencedate ?? {} as Referencedatetype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.note = data.note;
    this.signature = data.signature;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.summarydocumentsline = data.summarydocumentsline ?? [];
  }

  toJSON(): Summarydocumentstype {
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
      summarydocumentsline: this.summarydocumentsline,
    };
  }

  static fromJSON(json: Summarydocumentstype): SummarydocumentstypeClass {
    return new SummarydocumentstypeClass(json);
  }
}

export interface Summarydocuments {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid: Customizationidtype;
  id: Idtype;
  referencedate: Referencedatetype;
  issuedate: Issuedatetype;
  note?: Notetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  summarydocumentsline: Summarydocumentslinetype[];
}


export class SummarydocumentsClass implements Summarydocuments {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid: Customizationidtype;
  id: Idtype;
  referencedate: Referencedatetype;
  issuedate: Issuedatetype;
  note?: Notetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  summarydocumentsline: Summarydocumentslinetype[];

  constructor(data: Partial<Summarydocuments> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid ?? {} as Customizationidtype;
    this.id = data.id ?? {} as Idtype;
    this.referencedate = data.referencedate ?? {} as Referencedatetype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.note = data.note;
    this.signature = data.signature;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.summarydocumentsline = data.summarydocumentsline ?? [];
  }

  toJSON(): Summarydocuments {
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
      summarydocumentsline: this.summarydocumentsline,
    };
  }

  static fromJSON(json: Summarydocuments): SummarydocumentsClass {
    return new SummarydocumentsClass(json);
  }
}
