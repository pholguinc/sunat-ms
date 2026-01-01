// Auto-generated from UBLPE-Perception-1.0.xsd
// Namespace: urn:sunat:names:specification:ubl:peru:schema:xsd:Perception-1

import { Amounttype } from "../common/CCTS_CCT_SchemaModule_2.0";
import { Signaturetype, Partytype } from "../common/UBL_CommonAggregateComponents_2.0";
import { Ublversionidtype, Customizationidtype, Idtype, Issuedatetype, Issuetimetype, Percenttype, Notetype, Totalinvoiceamounttype, Payableroundingamounttype } from "../common/UBL_CommonBasicComponents_2.0";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.0";
import { Sunatperceptiondocumentreferencetype } from "../common/UBLPE_SunatAggregateComponents_1.0";

/**
 * Percepcion
 */
export interface Perceptiontype {
  ublextensions: Ublextensionstype;
  ublversionid: Ublversionidtype;
  customizationid: Customizationidtype;
  signature: Signaturetype;
  id: Idtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  exceptionalindicator?: Idtype;
  agentparty: Partytype;
  receiverparty: Partytype;
  sunatperceptionsystemcode: Idtype;
  sunatperceptionpercent: Percenttype;
  note?: Notetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payableroundingamount?: Payableroundingamounttype;
  sunattotalcashed: Amounttype;
  sunatperceptiondocumentreference: Sunatperceptiondocumentreferencetype[];
}


export class PerceptiontypeClass implements Perceptiontype {
  ublextensions: Ublextensionstype;
  ublversionid: Ublversionidtype;
  customizationid: Customizationidtype;
  signature: Signaturetype;
  id: Idtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  exceptionalindicator?: Idtype;
  agentparty: Partytype;
  receiverparty: Partytype;
  sunatperceptionsystemcode: Idtype;
  sunatperceptionpercent: Percenttype;
  note?: Notetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payableroundingamount?: Payableroundingamounttype;
  sunattotalcashed: Amounttype;
  sunatperceptiondocumentreference: Sunatperceptiondocumentreferencetype[];

  constructor(data: Partial<Perceptiontype> = {}) {
    this.ublextensions = data.ublextensions ?? {} as Ublextensionstype;
    this.ublversionid = data.ublversionid ?? {} as Ublversionidtype;
    this.customizationid = data.customizationid ?? {} as Customizationidtype;
    this.signature = data.signature ?? {} as Signaturetype;
    this.id = data.id ?? {} as Idtype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.exceptionalindicator = data.exceptionalindicator;
    this.agentparty = data.agentparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.sunatperceptionsystemcode = data.sunatperceptionsystemcode ?? {} as Idtype;
    this.sunatperceptionpercent = data.sunatperceptionpercent ?? {} as Percenttype;
    this.note = data.note;
    this.totalinvoiceamount = data.totalinvoiceamount ?? {} as Totalinvoiceamounttype;
    this.payableroundingamount = data.payableroundingamount;
    this.sunattotalcashed = data.sunattotalcashed ?? {} as Amounttype;
    this.sunatperceptiondocumentreference = data.sunatperceptiondocumentreference ?? [];
  }

  toJSON(): Perceptiontype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      signature: this.signature,
      id: this.id,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      exceptionalindicator: this.exceptionalindicator,
      agentparty: this.agentparty,
      receiverparty: this.receiverparty,
      sunatperceptionsystemcode: this.sunatperceptionsystemcode,
      sunatperceptionpercent: this.sunatperceptionpercent,
      note: this.note,
      totalinvoiceamount: this.totalinvoiceamount,
      payableroundingamount: this.payableroundingamount,
      sunattotalcashed: this.sunattotalcashed,
      sunatperceptiondocumentreference: this.sunatperceptiondocumentreference,
    };
  }

  static fromJSON(json: Perceptiontype): PerceptiontypeClass {
    return new PerceptiontypeClass(json);
  }
}

/**
 * Percepcion
 */
export interface Perception {
  ublextensions: Ublextensionstype;
  ublversionid: Ublversionidtype;
  customizationid: Customizationidtype;
  signature: Signaturetype;
  id: Idtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  exceptionalindicator?: Idtype;
  agentparty: Partytype;
  receiverparty: Partytype;
  sunatperceptionsystemcode: Idtype;
  sunatperceptionpercent: Percenttype;
  note?: Notetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payableroundingamount?: Payableroundingamounttype;
  sunattotalcashed: Amounttype;
  sunatperceptiondocumentreference: Sunatperceptiondocumentreferencetype[];
}


export class PerceptionClass implements Perception {
  ublextensions: Ublextensionstype;
  ublversionid: Ublversionidtype;
  customizationid: Customizationidtype;
  signature: Signaturetype;
  id: Idtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  exceptionalindicator?: Idtype;
  agentparty: Partytype;
  receiverparty: Partytype;
  sunatperceptionsystemcode: Idtype;
  sunatperceptionpercent: Percenttype;
  note?: Notetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payableroundingamount?: Payableroundingamounttype;
  sunattotalcashed: Amounttype;
  sunatperceptiondocumentreference: Sunatperceptiondocumentreferencetype[];

  constructor(data: Partial<Perception> = {}) {
    this.ublextensions = data.ublextensions ?? {} as Ublextensionstype;
    this.ublversionid = data.ublversionid ?? {} as Ublversionidtype;
    this.customizationid = data.customizationid ?? {} as Customizationidtype;
    this.signature = data.signature ?? {} as Signaturetype;
    this.id = data.id ?? {} as Idtype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.exceptionalindicator = data.exceptionalindicator;
    this.agentparty = data.agentparty ?? {} as Partytype;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.sunatperceptionsystemcode = data.sunatperceptionsystemcode ?? {} as Idtype;
    this.sunatperceptionpercent = data.sunatperceptionpercent ?? {} as Percenttype;
    this.note = data.note;
    this.totalinvoiceamount = data.totalinvoiceamount ?? {} as Totalinvoiceamounttype;
    this.payableroundingamount = data.payableroundingamount;
    this.sunattotalcashed = data.sunattotalcashed ?? {} as Amounttype;
    this.sunatperceptiondocumentreference = data.sunatperceptiondocumentreference ?? [];
  }

  toJSON(): Perception {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      signature: this.signature,
      id: this.id,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      exceptionalindicator: this.exceptionalindicator,
      agentparty: this.agentparty,
      receiverparty: this.receiverparty,
      sunatperceptionsystemcode: this.sunatperceptionsystemcode,
      sunatperceptionpercent: this.sunatperceptionpercent,
      note: this.note,
      totalinvoiceamount: this.totalinvoiceamount,
      payableroundingamount: this.payableroundingamount,
      sunattotalcashed: this.sunattotalcashed,
      sunatperceptiondocumentreference: this.sunatperceptiondocumentreference,
    };
  }

  static fromJSON(json: Perception): PerceptionClass {
    return new PerceptionClass(json);
  }
}
