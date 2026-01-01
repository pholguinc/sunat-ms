// Auto-generated from UBL-RemittanceAdvice-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:RemittanceAdvice-2

import { Periodtype, Billingreferencetype, Documentreferencetype, Signaturetype, Customerpartytype, Supplierpartytype, Partytype, Paymentmeanstype, Taxtotaltype, Remittanceadvicelinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Documentcurrencycodetype, Totaldebitamounttype, Totalcreditamounttype, Totalpaymentamounttype, Paymentorderreferencetype, Payerreferencetype, Invoicingpartyreferencetype, Linecountnumerictype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Remittanceadvicetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  totaldebitamount?: Totaldebitamounttype;
  totalcreditamount?: Totalcreditamounttype;
  totalpaymentamount?: Totalpaymentamounttype;
  paymentorderreference?: Paymentorderreferencetype;
  payerreference?: Payerreferencetype;
  invoicingpartyreference?: Invoicingpartyreferencetype;
  linecountnumeric?: Linecountnumerictype;
  invoiceperiod?: Periodtype[];
  billingreference?: Billingreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingcustomerparty: Customerpartytype;
  accountingsupplierparty: Supplierpartytype;
  payeeparty?: Partytype;
  paymentmeans?: Paymentmeanstype;
  taxtotal?: Taxtotaltype[];
  remittanceadviceline: Remittanceadvicelinetype[];
}


export class RemittanceadvicetypeClass implements Remittanceadvicetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  totaldebitamount?: Totaldebitamounttype;
  totalcreditamount?: Totalcreditamounttype;
  totalpaymentamount?: Totalpaymentamounttype;
  paymentorderreference?: Paymentorderreferencetype;
  payerreference?: Payerreferencetype;
  invoicingpartyreference?: Invoicingpartyreferencetype;
  linecountnumeric?: Linecountnumerictype;
  invoiceperiod?: Periodtype[];
  billingreference?: Billingreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingcustomerparty: Customerpartytype;
  accountingsupplierparty: Supplierpartytype;
  payeeparty?: Partytype;
  paymentmeans?: Paymentmeanstype;
  taxtotal?: Taxtotaltype[];
  remittanceadviceline: Remittanceadvicelinetype[];

  constructor(data: Partial<Remittanceadvicetype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.documentcurrencycode = data.documentcurrencycode;
    this.totaldebitamount = data.totaldebitamount;
    this.totalcreditamount = data.totalcreditamount;
    this.totalpaymentamount = data.totalpaymentamount;
    this.paymentorderreference = data.paymentorderreference;
    this.payerreference = data.payerreference;
    this.invoicingpartyreference = data.invoicingpartyreference;
    this.linecountnumeric = data.linecountnumeric;
    this.invoiceperiod = data.invoiceperiod;
    this.billingreference = data.billingreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.accountingcustomerparty = data.accountingcustomerparty ?? {} as Customerpartytype;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.payeeparty = data.payeeparty;
    this.paymentmeans = data.paymentmeans;
    this.taxtotal = data.taxtotal;
    this.remittanceadviceline = data.remittanceadviceline ?? [];
  }

  toJSON(): Remittanceadvicetype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      note: this.note,
      documentcurrencycode: this.documentcurrencycode,
      totaldebitamount: this.totaldebitamount,
      totalcreditamount: this.totalcreditamount,
      totalpaymentamount: this.totalpaymentamount,
      paymentorderreference: this.paymentorderreference,
      payerreference: this.payerreference,
      invoicingpartyreference: this.invoicingpartyreference,
      linecountnumeric: this.linecountnumeric,
      invoiceperiod: this.invoiceperiod,
      billingreference: this.billingreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      accountingcustomerparty: this.accountingcustomerparty,
      accountingsupplierparty: this.accountingsupplierparty,
      payeeparty: this.payeeparty,
      paymentmeans: this.paymentmeans,
      taxtotal: this.taxtotal,
      remittanceadviceline: this.remittanceadviceline,
    };
  }

  static fromJSON(json: Remittanceadvicetype): RemittanceadvicetypeClass {
    return new RemittanceadvicetypeClass(json);
  }
}

export interface Remittanceadvice {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  totaldebitamount?: Totaldebitamounttype;
  totalcreditamount?: Totalcreditamounttype;
  totalpaymentamount?: Totalpaymentamounttype;
  paymentorderreference?: Paymentorderreferencetype;
  payerreference?: Payerreferencetype;
  invoicingpartyreference?: Invoicingpartyreferencetype;
  linecountnumeric?: Linecountnumerictype;
  invoiceperiod?: Periodtype[];
  billingreference?: Billingreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingcustomerparty: Customerpartytype;
  accountingsupplierparty: Supplierpartytype;
  payeeparty?: Partytype;
  paymentmeans?: Paymentmeanstype;
  taxtotal?: Taxtotaltype[];
  remittanceadviceline: Remittanceadvicelinetype[];
}


export class RemittanceadviceClass implements Remittanceadvice {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  totaldebitamount?: Totaldebitamounttype;
  totalcreditamount?: Totalcreditamounttype;
  totalpaymentamount?: Totalpaymentamounttype;
  paymentorderreference?: Paymentorderreferencetype;
  payerreference?: Payerreferencetype;
  invoicingpartyreference?: Invoicingpartyreferencetype;
  linecountnumeric?: Linecountnumerictype;
  invoiceperiod?: Periodtype[];
  billingreference?: Billingreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingcustomerparty: Customerpartytype;
  accountingsupplierparty: Supplierpartytype;
  payeeparty?: Partytype;
  paymentmeans?: Paymentmeanstype;
  taxtotal?: Taxtotaltype[];
  remittanceadviceline: Remittanceadvicelinetype[];

  constructor(data: Partial<Remittanceadvice> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.documentcurrencycode = data.documentcurrencycode;
    this.totaldebitamount = data.totaldebitamount;
    this.totalcreditamount = data.totalcreditamount;
    this.totalpaymentamount = data.totalpaymentamount;
    this.paymentorderreference = data.paymentorderreference;
    this.payerreference = data.payerreference;
    this.invoicingpartyreference = data.invoicingpartyreference;
    this.linecountnumeric = data.linecountnumeric;
    this.invoiceperiod = data.invoiceperiod;
    this.billingreference = data.billingreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.accountingcustomerparty = data.accountingcustomerparty ?? {} as Customerpartytype;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.payeeparty = data.payeeparty;
    this.paymentmeans = data.paymentmeans;
    this.taxtotal = data.taxtotal;
    this.remittanceadviceline = data.remittanceadviceline ?? [];
  }

  toJSON(): Remittanceadvice {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      note: this.note,
      documentcurrencycode: this.documentcurrencycode,
      totaldebitamount: this.totaldebitamount,
      totalcreditamount: this.totalcreditamount,
      totalpaymentamount: this.totalpaymentamount,
      paymentorderreference: this.paymentorderreference,
      payerreference: this.payerreference,
      invoicingpartyreference: this.invoicingpartyreference,
      linecountnumeric: this.linecountnumeric,
      invoiceperiod: this.invoiceperiod,
      billingreference: this.billingreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      accountingcustomerparty: this.accountingcustomerparty,
      accountingsupplierparty: this.accountingsupplierparty,
      payeeparty: this.payeeparty,
      paymentmeans: this.paymentmeans,
      taxtotal: this.taxtotal,
      remittanceadviceline: this.remittanceadviceline,
    };
  }

  static fromJSON(json: Remittanceadvice): RemittanceadviceClass {
    return new RemittanceadviceClass(json);
  }
}
