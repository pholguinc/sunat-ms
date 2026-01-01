// Auto-generated from UBL-Statement-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:Statement-2

import { Periodtype, Documentreferencetype, Signaturetype, Supplierpartytype, Customerpartytype, Partytype, Paymentmeanstype, Paymenttermstype, Allowancechargetype, Taxtotaltype, Statementlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Documentcurrencycodetype, Totaldebitamounttype, Totalcreditamounttype, Totalbalanceamounttype, Linecountnumerictype, Statementtypecodetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Statementtype {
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
  documentcurrencycode: Documentcurrencycodetype;
  totaldebitamount?: Totaldebitamounttype;
  totalcreditamount?: Totalcreditamounttype;
  totalbalanceamount?: Totalbalanceamounttype;
  linecountnumeric?: Linecountnumerictype;
  statementtypecode?: Statementtypecodetype;
  statementperiod?: Periodtype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  payeeparty?: Partytype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  allowancecharge?: Allowancechargetype[];
  taxtotal?: Taxtotaltype[];
  statementline: Statementlinetype[];
}


export class StatementtypeClass implements Statementtype {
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
  documentcurrencycode: Documentcurrencycodetype;
  totaldebitamount?: Totaldebitamounttype;
  totalcreditamount?: Totalcreditamounttype;
  totalbalanceamount?: Totalbalanceamounttype;
  linecountnumeric?: Linecountnumerictype;
  statementtypecode?: Statementtypecodetype;
  statementperiod?: Periodtype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  payeeparty?: Partytype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  allowancecharge?: Allowancechargetype[];
  taxtotal?: Taxtotaltype[];
  statementline: Statementlinetype[];

  constructor(data: Partial<Statementtype> = {}) {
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
    this.documentcurrencycode = data.documentcurrencycode ?? {} as Documentcurrencycodetype;
    this.totaldebitamount = data.totaldebitamount;
    this.totalcreditamount = data.totalcreditamount;
    this.totalbalanceamount = data.totalbalanceamount;
    this.linecountnumeric = data.linecountnumeric;
    this.statementtypecode = data.statementtypecode;
    this.statementperiod = data.statementperiod;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.accountingcustomerparty = data.accountingcustomerparty ?? {} as Customerpartytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.payeeparty = data.payeeparty;
    this.paymentmeans = data.paymentmeans;
    this.paymentterms = data.paymentterms;
    this.allowancecharge = data.allowancecharge;
    this.taxtotal = data.taxtotal;
    this.statementline = data.statementline ?? [];
  }

  toJSON(): Statementtype {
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
      totalbalanceamount: this.totalbalanceamount,
      linecountnumeric: this.linecountnumeric,
      statementtypecode: this.statementtypecode,
      statementperiod: this.statementperiod,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      accountingsupplierparty: this.accountingsupplierparty,
      accountingcustomerparty: this.accountingcustomerparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      originatorcustomerparty: this.originatorcustomerparty,
      payeeparty: this.payeeparty,
      paymentmeans: this.paymentmeans,
      paymentterms: this.paymentterms,
      allowancecharge: this.allowancecharge,
      taxtotal: this.taxtotal,
      statementline: this.statementline,
    };
  }

  static fromJSON(json: Statementtype): StatementtypeClass {
    return new StatementtypeClass(json);
  }
}

export interface Statement {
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
  documentcurrencycode: Documentcurrencycodetype;
  totaldebitamount?: Totaldebitamounttype;
  totalcreditamount?: Totalcreditamounttype;
  totalbalanceamount?: Totalbalanceamounttype;
  linecountnumeric?: Linecountnumerictype;
  statementtypecode?: Statementtypecodetype;
  statementperiod?: Periodtype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  payeeparty?: Partytype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  allowancecharge?: Allowancechargetype[];
  taxtotal?: Taxtotaltype[];
  statementline: Statementlinetype[];
}


export class StatementClass implements Statement {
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
  documentcurrencycode: Documentcurrencycodetype;
  totaldebitamount?: Totaldebitamounttype;
  totalcreditamount?: Totalcreditamounttype;
  totalbalanceamount?: Totalbalanceamounttype;
  linecountnumeric?: Linecountnumerictype;
  statementtypecode?: Statementtypecodetype;
  statementperiod?: Periodtype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  accountingsupplierparty: Supplierpartytype;
  accountingcustomerparty: Customerpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  payeeparty?: Partytype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  allowancecharge?: Allowancechargetype[];
  taxtotal?: Taxtotaltype[];
  statementline: Statementlinetype[];

  constructor(data: Partial<Statement> = {}) {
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
    this.documentcurrencycode = data.documentcurrencycode ?? {} as Documentcurrencycodetype;
    this.totaldebitamount = data.totaldebitamount;
    this.totalcreditamount = data.totalcreditamount;
    this.totalbalanceamount = data.totalbalanceamount;
    this.linecountnumeric = data.linecountnumeric;
    this.statementtypecode = data.statementtypecode;
    this.statementperiod = data.statementperiod;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.accountingsupplierparty = data.accountingsupplierparty ?? {} as Supplierpartytype;
    this.accountingcustomerparty = data.accountingcustomerparty ?? {} as Customerpartytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.payeeparty = data.payeeparty;
    this.paymentmeans = data.paymentmeans;
    this.paymentterms = data.paymentterms;
    this.allowancecharge = data.allowancecharge;
    this.taxtotal = data.taxtotal;
    this.statementline = data.statementline ?? [];
  }

  toJSON(): Statement {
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
      totalbalanceamount: this.totalbalanceamount,
      linecountnumeric: this.linecountnumeric,
      statementtypecode: this.statementtypecode,
      statementperiod: this.statementperiod,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      accountingsupplierparty: this.accountingsupplierparty,
      accountingcustomerparty: this.accountingcustomerparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      originatorcustomerparty: this.originatorcustomerparty,
      payeeparty: this.payeeparty,
      paymentmeans: this.paymentmeans,
      paymentterms: this.paymentterms,
      allowancecharge: this.allowancecharge,
      taxtotal: this.taxtotal,
      statementline: this.statementline,
    };
  }

  static fromJSON(json: Statement): StatementClass {
    return new StatementClass(json);
  }
}
