// Auto-generated from UBL-OrderChange-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:OrderChange-2

import { Periodtype, Orderreferencetype, Documentreferencetype, Contracttype, Signaturetype, Customerpartytype, Supplierpartytype, Partytype, Deliverytype, Deliverytermstype, Paymentmeanstype, Paymenttermstype, Transactionconditionstype, Allowancechargetype, Exchangeratetype, Countrytype, Taxtotaltype, Monetarytotaltype, Orderlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Salesorderidtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Sequencenumberidtype, Notetype, Requestedinvoicecurrencycodetype, Documentcurrencycodetype, Pricingcurrencycodetype, Taxcurrencycodetype, Customerreferencetype, Accountingcostcodetype, Accountingcosttype, Linecountnumerictype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Orderchangetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  salesorderid?: Salesorderidtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  sequencenumberid: Sequencenumberidtype;
  note?: Notetype[];
  requestedinvoicecurrencycode?: Requestedinvoicecurrencycodetype;
  documentcurrencycode?: Documentcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  customerreference?: Customerreferencetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  orderreference: Orderreferencetype;
  quotationdocumentreference?: Documentreferencetype;
  originatordocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  freightforwarderparty?: Partytype;
  accountingcustomerparty?: Customerpartytype;
  accountingsupplierparty?: Supplierpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  transactionconditions?: Transactionconditionstype;
  allowancecharge?: Allowancechargetype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  destinationcountry?: Countrytype;
  taxtotal?: Taxtotaltype[];
  anticipatedmonetarytotal?: Monetarytotaltype;
  orderline: Orderlinetype[];
}


export class OrderchangetypeClass implements Orderchangetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  salesorderid?: Salesorderidtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  sequencenumberid: Sequencenumberidtype;
  note?: Notetype[];
  requestedinvoicecurrencycode?: Requestedinvoicecurrencycodetype;
  documentcurrencycode?: Documentcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  customerreference?: Customerreferencetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  orderreference: Orderreferencetype;
  quotationdocumentreference?: Documentreferencetype;
  originatordocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  freightforwarderparty?: Partytype;
  accountingcustomerparty?: Customerpartytype;
  accountingsupplierparty?: Supplierpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  transactionconditions?: Transactionconditionstype;
  allowancecharge?: Allowancechargetype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  destinationcountry?: Countrytype;
  taxtotal?: Taxtotaltype[];
  anticipatedmonetarytotal?: Monetarytotaltype;
  orderline: Orderlinetype[];

  constructor(data: Partial<Orderchangetype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.salesorderid = data.salesorderid;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.sequencenumberid = data.sequencenumberid ?? {} as Sequencenumberidtype;
    this.note = data.note;
    this.requestedinvoicecurrencycode = data.requestedinvoicecurrencycode;
    this.documentcurrencycode = data.documentcurrencycode;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.taxcurrencycode = data.taxcurrencycode;
    this.customerreference = data.customerreference;
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.linecountnumeric = data.linecountnumeric;
    this.validityperiod = data.validityperiod;
    this.orderreference = data.orderreference ?? {} as Orderreferencetype;
    this.quotationdocumentreference = data.quotationdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.contract = data.contract;
    this.signature = data.signature;
    this.buyercustomerparty = data.buyercustomerparty ?? {} as Customerpartytype;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.freightforwarderparty = data.freightforwarderparty;
    this.accountingcustomerparty = data.accountingcustomerparty;
    this.accountingsupplierparty = data.accountingsupplierparty;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.paymentmeans = data.paymentmeans;
    this.paymentterms = data.paymentterms;
    this.transactionconditions = data.transactionconditions;
    this.allowancecharge = data.allowancecharge;
    this.taxexchangerate = data.taxexchangerate;
    this.pricingexchangerate = data.pricingexchangerate;
    this.paymentexchangerate = data.paymentexchangerate;
    this.destinationcountry = data.destinationcountry;
    this.taxtotal = data.taxtotal;
    this.anticipatedmonetarytotal = data.anticipatedmonetarytotal;
    this.orderline = data.orderline ?? [];
  }

  toJSON(): Orderchangetype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      salesorderid: this.salesorderid,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      sequencenumberid: this.sequencenumberid,
      note: this.note,
      requestedinvoicecurrencycode: this.requestedinvoicecurrencycode,
      documentcurrencycode: this.documentcurrencycode,
      pricingcurrencycode: this.pricingcurrencycode,
      taxcurrencycode: this.taxcurrencycode,
      customerreference: this.customerreference,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      linecountnumeric: this.linecountnumeric,
      validityperiod: this.validityperiod,
      orderreference: this.orderreference,
      quotationdocumentreference: this.quotationdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      contract: this.contract,
      signature: this.signature,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      originatorcustomerparty: this.originatorcustomerparty,
      freightforwarderparty: this.freightforwarderparty,
      accountingcustomerparty: this.accountingcustomerparty,
      accountingsupplierparty: this.accountingsupplierparty,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      paymentmeans: this.paymentmeans,
      paymentterms: this.paymentterms,
      transactionconditions: this.transactionconditions,
      allowancecharge: this.allowancecharge,
      taxexchangerate: this.taxexchangerate,
      pricingexchangerate: this.pricingexchangerate,
      paymentexchangerate: this.paymentexchangerate,
      destinationcountry: this.destinationcountry,
      taxtotal: this.taxtotal,
      anticipatedmonetarytotal: this.anticipatedmonetarytotal,
      orderline: this.orderline,
    };
  }

  static fromJSON(json: Orderchangetype): OrderchangetypeClass {
    return new OrderchangetypeClass(json);
  }
}

export interface Orderchange {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  salesorderid?: Salesorderidtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  sequencenumberid: Sequencenumberidtype;
  note?: Notetype[];
  requestedinvoicecurrencycode?: Requestedinvoicecurrencycodetype;
  documentcurrencycode?: Documentcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  customerreference?: Customerreferencetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  orderreference: Orderreferencetype;
  quotationdocumentreference?: Documentreferencetype;
  originatordocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  freightforwarderparty?: Partytype;
  accountingcustomerparty?: Customerpartytype;
  accountingsupplierparty?: Supplierpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  transactionconditions?: Transactionconditionstype;
  allowancecharge?: Allowancechargetype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  destinationcountry?: Countrytype;
  taxtotal?: Taxtotaltype[];
  anticipatedmonetarytotal?: Monetarytotaltype;
  orderline: Orderlinetype[];
}


export class OrderchangeClass implements Orderchange {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id?: Idtype;
  salesorderid?: Salesorderidtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  sequencenumberid: Sequencenumberidtype;
  note?: Notetype[];
  requestedinvoicecurrencycode?: Requestedinvoicecurrencycodetype;
  documentcurrencycode?: Documentcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  customerreference?: Customerreferencetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  orderreference: Orderreferencetype;
  quotationdocumentreference?: Documentreferencetype;
  originatordocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  freightforwarderparty?: Partytype;
  accountingcustomerparty?: Customerpartytype;
  accountingsupplierparty?: Supplierpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  transactionconditions?: Transactionconditionstype;
  allowancecharge?: Allowancechargetype[];
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  destinationcountry?: Countrytype;
  taxtotal?: Taxtotaltype[];
  anticipatedmonetarytotal?: Monetarytotaltype;
  orderline: Orderlinetype[];

  constructor(data: Partial<Orderchange> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id;
    this.salesorderid = data.salesorderid;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.sequencenumberid = data.sequencenumberid ?? {} as Sequencenumberidtype;
    this.note = data.note;
    this.requestedinvoicecurrencycode = data.requestedinvoicecurrencycode;
    this.documentcurrencycode = data.documentcurrencycode;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.taxcurrencycode = data.taxcurrencycode;
    this.customerreference = data.customerreference;
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.linecountnumeric = data.linecountnumeric;
    this.validityperiod = data.validityperiod;
    this.orderreference = data.orderreference ?? {} as Orderreferencetype;
    this.quotationdocumentreference = data.quotationdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.contract = data.contract;
    this.signature = data.signature;
    this.buyercustomerparty = data.buyercustomerparty ?? {} as Customerpartytype;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.freightforwarderparty = data.freightforwarderparty;
    this.accountingcustomerparty = data.accountingcustomerparty;
    this.accountingsupplierparty = data.accountingsupplierparty;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.paymentmeans = data.paymentmeans;
    this.paymentterms = data.paymentterms;
    this.transactionconditions = data.transactionconditions;
    this.allowancecharge = data.allowancecharge;
    this.taxexchangerate = data.taxexchangerate;
    this.pricingexchangerate = data.pricingexchangerate;
    this.paymentexchangerate = data.paymentexchangerate;
    this.destinationcountry = data.destinationcountry;
    this.taxtotal = data.taxtotal;
    this.anticipatedmonetarytotal = data.anticipatedmonetarytotal;
    this.orderline = data.orderline ?? [];
  }

  toJSON(): Orderchange {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      salesorderid: this.salesorderid,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      sequencenumberid: this.sequencenumberid,
      note: this.note,
      requestedinvoicecurrencycode: this.requestedinvoicecurrencycode,
      documentcurrencycode: this.documentcurrencycode,
      pricingcurrencycode: this.pricingcurrencycode,
      taxcurrencycode: this.taxcurrencycode,
      customerreference: this.customerreference,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      linecountnumeric: this.linecountnumeric,
      validityperiod: this.validityperiod,
      orderreference: this.orderreference,
      quotationdocumentreference: this.quotationdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      contract: this.contract,
      signature: this.signature,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      originatorcustomerparty: this.originatorcustomerparty,
      freightforwarderparty: this.freightforwarderparty,
      accountingcustomerparty: this.accountingcustomerparty,
      accountingsupplierparty: this.accountingsupplierparty,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      paymentmeans: this.paymentmeans,
      paymentterms: this.paymentterms,
      transactionconditions: this.transactionconditions,
      allowancecharge: this.allowancecharge,
      taxexchangerate: this.taxexchangerate,
      pricingexchangerate: this.pricingexchangerate,
      paymentexchangerate: this.paymentexchangerate,
      destinationcountry: this.destinationcountry,
      taxtotal: this.taxtotal,
      anticipatedmonetarytotal: this.anticipatedmonetarytotal,
      orderline: this.orderline,
    };
  }

  static fromJSON(json: Orderchange): OrderchangeClass {
    return new OrderchangeClass(json);
  }
}
