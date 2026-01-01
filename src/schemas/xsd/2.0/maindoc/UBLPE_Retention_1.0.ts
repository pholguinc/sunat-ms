// Auto-generated from UBLPE-Retention-1.0.xsd
// Namespace: urn:sunat:names:specification:ubl:peru:schema:xsd:Retention-1

import { Amounttype } from "../common/CCTS_CCT_SchemaModule_2.0";
import { Signaturetype, Partytype } from "../common/UBL_CommonAggregateComponents_2.0";
import { Ublversionidtype, Customizationidtype, Idtype, Issuedatetype, Issuetimetype, Percenttype, Notetype, Totalinvoiceamounttype, Payableroundingamounttype } from "../common/UBL_CommonBasicComponents_2.0";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.0";
import { Sunatretentiondocumentreferencetype } from "../common/UBLPE_SunatAggregateComponents_1.0";

/**
 * Retencion
 */
export interface Retentiontype {
  ublextensions: Ublextensionstype;
  ublversionid: Ublversionidtype;
  customizationid: Customizationidtype;
  signature: Signaturetype;
  id: Idtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  agentparty: Partytype;
  receiverparty: Partytype;
  sunatretentionsystemcode: Idtype;
  sunatretentionpercent: Percenttype;
  note?: Notetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payableroundingamount?: Payableroundingamounttype;
  sunattotalpaid: Amounttype;
  sunatretentiondocumentreference: Sunatretentiondocumentreferencetype[];
}


export class RetentiontypeClass implements Retentiontype {
  ublextensions: Ublextensionstype;
  ublversionid: Ublversionidtype;
  customizationid: Customizationidtype;
  signature: Signaturetype;
  id: Idtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  agentparty: Partytype;
  receiverparty: Partytype;
  sunatretentionsystemcode: Idtype;
  sunatretentionpercent: Percenttype;
  note?: Notetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payableroundingamount?: Payableroundingamounttype;
  sunattotalpaid: Amounttype;
  sunatretentiondocumentreference: Sunatretentiondocumentreferencetype[];

  constructor(data: Partial<Retentiontype> = {}) {
    this.ublextensions = data.ublextensions ?? {} as Ublextensionstype;
    this.ublversionid = data.ublversionid ?? {} as Ublversionidtype;
    this.customizationid = data.customizationid ?? {} as Customizationidtype;
    this.signature = data.signature ?? {} as Signaturetype;
    this.id = data.id ?? {} as Idtype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.agentparty = data.agentparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.sunatretentionsystemcode = data.sunatretentionsystemcode ?? {} as Idtype;
    this.sunatretentionpercent = data.sunatretentionpercent ?? {} as Percenttype;
    this.note = data.note;
    this.totalinvoiceamount = data.totalinvoiceamount ?? {} as Totalinvoiceamounttype;
    this.payableroundingamount = data.payableroundingamount;
    this.sunattotalpaid = data.sunattotalpaid ?? {} as Amounttype;
    this.sunatretentiondocumentreference = data.sunatretentiondocumentreference ?? [];
  }

  toJSON(): Retentiontype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      signature: this.signature,
      id: this.id,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      agentparty: this.agentparty,
      receiverparty: this.receiverparty,
      sunatretentionsystemcode: this.sunatretentionsystemcode,
      sunatretentionpercent: this.sunatretentionpercent,
      note: this.note,
      totalinvoiceamount: this.totalinvoiceamount,
      payableroundingamount: this.payableroundingamount,
      sunattotalpaid: this.sunattotalpaid,
      sunatretentiondocumentreference: this.sunatretentiondocumentreference,
    };
  }

  static fromJSON(json: Retentiontype): RetentiontypeClass {
    return new RetentiontypeClass(json);
  }
}

/**
 * Retencion
 */
export interface Retention {
  ublextensions: Ublextensionstype;
  ublversionid: Ublversionidtype;
  customizationid: Customizationidtype;
  signature: Signaturetype;
  id: Idtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  agentparty: Partytype;
  receiverparty: Partytype;
  sunatretentionsystemcode: Idtype;
  sunatretentionpercent: Percenttype;
  note?: Notetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payableroundingamount?: Payableroundingamounttype;
  sunattotalpaid: Amounttype;
  sunatretentiondocumentreference: Sunatretentiondocumentreferencetype[];
}


export class RetentionClass implements Retention {
  ublextensions: Ublextensionstype;
  ublversionid: Ublversionidtype;
  customizationid: Customizationidtype;
  signature: Signaturetype;
  id: Idtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  agentparty: Partytype;
  receiverparty: Partytype;
  sunatretentionsystemcode: Idtype;
  sunatretentionpercent: Percenttype;
  note?: Notetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payableroundingamount?: Payableroundingamounttype;
  sunattotalpaid: Amounttype;
  sunatretentiondocumentreference: Sunatretentiondocumentreferencetype[];

  constructor(data: Partial<Retention> = {}) {
    this.ublextensions = data.ublextensions ?? {} as Ublextensionstype;
    this.ublversionid = data.ublversionid ?? {} as Ublversionidtype;
    this.customizationid = data.customizationid ?? {} as Customizationidtype;
    this.signature = data.signature ?? {} as Signaturetype;
    this.id = data.id ?? {} as Idtype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.agentparty = data.agentparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.sunatretentionsystemcode = data.sunatretentionsystemcode ?? {} as Idtype;
    this.sunatretentionpercent = data.sunatretentionpercent ?? {} as Percenttype;
    this.note = data.note;
    this.totalinvoiceamount = data.totalinvoiceamount ?? {} as Totalinvoiceamounttype;
    this.payableroundingamount = data.payableroundingamount;
    this.sunattotalpaid = data.sunattotalpaid ?? {} as Amounttype;
    this.sunatretentiondocumentreference = data.sunatretentiondocumentreference ?? [];
  }

  toJSON(): Retention {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      signature: this.signature,
      id: this.id,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      agentparty: this.agentparty,
      receiverparty: this.receiverparty,
      sunatretentionsystemcode: this.sunatretentionsystemcode,
      sunatretentionpercent: this.sunatretentionpercent,
      note: this.note,
      totalinvoiceamount: this.totalinvoiceamount,
      payableroundingamount: this.payableroundingamount,
      sunattotalpaid: this.sunattotalpaid,
      sunatretentiondocumentreference: this.sunatretentiondocumentreference,
    };
  }

  static fromJSON(json: Retention): RetentionClass {
    return new RetentionClass(json);
  }
}
