// Auto-generated from UBL-Order-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:Order-2

import { Periodtype, Documentreferencetype, Cataloguereferencetype, Contracttype, Projectreferencetype, Signaturetype, Customerpartytype, Supplierpartytype, Partytype, Deliverytype, Deliverytermstype, Paymentmeanstype, Paymenttermstype, Transactionconditionstype, Allowancechargetype, Exchangeratetype, Countrytype, Taxtotaltype, Monetarytotaltype, Orderlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Salesorderidtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Ordertypecodetype, Notetype, Requestedinvoicecurrencycodetype, Documentcurrencycodetype, Pricingcurrencycodetype, Taxcurrencycodetype, Customerreferencetype, Accountingcostcodetype, Accountingcosttype, Linecountnumerictype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Ordertype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  salesorderid?: Salesorderidtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  ordertypecode?: Ordertypecodetype;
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
  quotationdocumentreference?: Documentreferencetype;
  orderdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype;
  cataloguereference?: Cataloguereferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  projectreference?: Projectreferencetype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  freightforwarderparty?: Partytype;
  accountingcustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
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


export class OrdertypeClass implements Ordertype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  salesorderid?: Salesorderidtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  ordertypecode?: Ordertypecodetype;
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
  quotationdocumentreference?: Documentreferencetype;
  orderdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype;
  cataloguereference?: Cataloguereferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  projectreference?: Projectreferencetype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  freightforwarderparty?: Partytype;
  accountingcustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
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

  constructor(data: Partial<Ordertype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.salesorderid = data.salesorderid;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.ordertypecode = data.ordertypecode;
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
    this.quotationdocumentreference = data.quotationdocumentreference;
    this.orderdocumentreference = data.orderdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
    this.cataloguereference = data.cataloguereference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.contract = data.contract;
    this.projectreference = data.projectreference;
    this.signature = data.signature;
    this.buyercustomerparty = data.buyercustomerparty ?? {} as Customerpartytype;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.freightforwarderparty = data.freightforwarderparty;
    this.accountingcustomerparty = data.accountingcustomerparty;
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

  toJSON(): Ordertype {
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
      ordertypecode: this.ordertypecode,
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
      quotationdocumentreference: this.quotationdocumentreference,
      orderdocumentreference: this.orderdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
      cataloguereference: this.cataloguereference,
      additionaldocumentreference: this.additionaldocumentreference,
      contract: this.contract,
      projectreference: this.projectreference,
      signature: this.signature,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      originatorcustomerparty: this.originatorcustomerparty,
      freightforwarderparty: this.freightforwarderparty,
      accountingcustomerparty: this.accountingcustomerparty,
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

  static fromJSON(json: Ordertype): OrdertypeClass {
    return new OrdertypeClass(json);
  }
}

export interface Order {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  salesorderid?: Salesorderidtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  ordertypecode?: Ordertypecodetype;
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
  quotationdocumentreference?: Documentreferencetype;
  orderdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype;
  cataloguereference?: Cataloguereferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  projectreference?: Projectreferencetype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  freightforwarderparty?: Partytype;
  accountingcustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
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


export class OrderClass implements Order {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  salesorderid?: Salesorderidtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  ordertypecode?: Ordertypecodetype;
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
  quotationdocumentreference?: Documentreferencetype;
  orderdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype;
  cataloguereference?: Cataloguereferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  projectreference?: Projectreferencetype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  freightforwarderparty?: Partytype;
  accountingcustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype[];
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

  constructor(data: Partial<Order> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.salesorderid = data.salesorderid;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.ordertypecode = data.ordertypecode;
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
    this.quotationdocumentreference = data.quotationdocumentreference;
    this.orderdocumentreference = data.orderdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
    this.cataloguereference = data.cataloguereference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.contract = data.contract;
    this.projectreference = data.projectreference;
    this.signature = data.signature;
    this.buyercustomerparty = data.buyercustomerparty ?? {} as Customerpartytype;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.freightforwarderparty = data.freightforwarderparty;
    this.accountingcustomerparty = data.accountingcustomerparty;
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

  toJSON(): Order {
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
      ordertypecode: this.ordertypecode,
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
      quotationdocumentreference: this.quotationdocumentreference,
      orderdocumentreference: this.orderdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
      cataloguereference: this.cataloguereference,
      additionaldocumentreference: this.additionaldocumentreference,
      contract: this.contract,
      projectreference: this.projectreference,
      signature: this.signature,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      originatorcustomerparty: this.originatorcustomerparty,
      freightforwarderparty: this.freightforwarderparty,
      accountingcustomerparty: this.accountingcustomerparty,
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

  static fromJSON(json: Order): OrderClass {
    return new OrderClass(json);
  }
}
