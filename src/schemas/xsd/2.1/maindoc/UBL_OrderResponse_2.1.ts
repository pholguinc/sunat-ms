// Auto-generated from UBL-OrderResponse-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:OrderResponse-2

import { Periodtype, Orderreferencetype, Documentreferencetype, Contracttype, Signaturetype, Supplierpartytype, Customerpartytype, Partytype, Deliverytype, Deliverytermstype, Paymentmeanstype, Paymenttermstype, Allowancechargetype, Transactionconditionstype, Exchangeratetype, Countrytype, Taxtotaltype, Monetarytotaltype, Orderlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Salesorderidtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Orderresponsecodetype, Notetype, Documentcurrencycodetype, Pricingcurrencycodetype, Taxcurrencycodetype, Totalpackagesquantitytype, Grossweightmeasuretype, Netweightmeasuretype, Netnetweightmeasuretype, Grossvolumemeasuretype, Netvolumemeasuretype, Customerreferencetype, Accountingcostcodetype, Accountingcosttype, Linecountnumerictype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Orderresponsetype {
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
  orderresponsecode?: Orderresponsecodetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  totalpackagesquantity?: Totalpackagesquantitytype;
  grossweightmeasure?: Grossweightmeasuretype;
  netweightmeasure?: Netweightmeasuretype;
  netnetweightmeasure?: Netnetweightmeasuretype;
  grossvolumemeasure?: Grossvolumemeasuretype;
  netvolumemeasure?: Netvolumemeasuretype;
  customerreference?: Customerreferencetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  orderreference: Orderreferencetype[];
  orderdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty: Customerpartytype;
  originatorcustomerparty?: Customerpartytype;
  freightforwarderparty?: Partytype;
  accountingsupplierparty?: Supplierpartytype;
  accountingcustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  allowancecharge?: Allowancechargetype[];
  transactionconditions?: Transactionconditionstype;
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  destinationcountry?: Countrytype;
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal?: Monetarytotaltype;
  orderline?: Orderlinetype[];
}


export class OrderresponsetypeClass implements Orderresponsetype {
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
  orderresponsecode?: Orderresponsecodetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  totalpackagesquantity?: Totalpackagesquantitytype;
  grossweightmeasure?: Grossweightmeasuretype;
  netweightmeasure?: Netweightmeasuretype;
  netnetweightmeasure?: Netnetweightmeasuretype;
  grossvolumemeasure?: Grossvolumemeasuretype;
  netvolumemeasure?: Netvolumemeasuretype;
  customerreference?: Customerreferencetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  orderreference: Orderreferencetype[];
  orderdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty: Customerpartytype;
  originatorcustomerparty?: Customerpartytype;
  freightforwarderparty?: Partytype;
  accountingsupplierparty?: Supplierpartytype;
  accountingcustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  allowancecharge?: Allowancechargetype[];
  transactionconditions?: Transactionconditionstype;
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  destinationcountry?: Countrytype;
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal?: Monetarytotaltype;
  orderline?: Orderlinetype[];

  constructor(data: Partial<Orderresponsetype> = {}) {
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
    this.orderresponsecode = data.orderresponsecode;
    this.note = data.note;
    this.documentcurrencycode = data.documentcurrencycode;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.taxcurrencycode = data.taxcurrencycode;
    this.totalpackagesquantity = data.totalpackagesquantity;
    this.grossweightmeasure = data.grossweightmeasure;
    this.netweightmeasure = data.netweightmeasure;
    this.netnetweightmeasure = data.netnetweightmeasure;
    this.grossvolumemeasure = data.grossvolumemeasure;
    this.netvolumemeasure = data.netvolumemeasure;
    this.customerreference = data.customerreference;
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.linecountnumeric = data.linecountnumeric;
    this.validityperiod = data.validityperiod;
    this.orderreference = data.orderreference ?? [];
    this.orderdocumentreference = data.orderdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.contract = data.contract;
    this.signature = data.signature;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.buyercustomerparty = data.buyercustomerparty ?? {} as Customerpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.freightforwarderparty = data.freightforwarderparty;
    this.accountingsupplierparty = data.accountingsupplierparty;
    this.accountingcustomerparty = data.accountingcustomerparty;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.paymentmeans = data.paymentmeans;
    this.paymentterms = data.paymentterms;
    this.allowancecharge = data.allowancecharge;
    this.transactionconditions = data.transactionconditions;
    this.taxexchangerate = data.taxexchangerate;
    this.pricingexchangerate = data.pricingexchangerate;
    this.paymentexchangerate = data.paymentexchangerate;
    this.destinationcountry = data.destinationcountry;
    this.taxtotal = data.taxtotal;
    this.legalmonetarytotal = data.legalmonetarytotal;
    this.orderline = data.orderline;
  }

  toJSON(): Orderresponsetype {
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
      orderresponsecode: this.orderresponsecode,
      note: this.note,
      documentcurrencycode: this.documentcurrencycode,
      pricingcurrencycode: this.pricingcurrencycode,
      taxcurrencycode: this.taxcurrencycode,
      totalpackagesquantity: this.totalpackagesquantity,
      grossweightmeasure: this.grossweightmeasure,
      netweightmeasure: this.netweightmeasure,
      netnetweightmeasure: this.netnetweightmeasure,
      grossvolumemeasure: this.grossvolumemeasure,
      netvolumemeasure: this.netvolumemeasure,
      customerreference: this.customerreference,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      linecountnumeric: this.linecountnumeric,
      validityperiod: this.validityperiod,
      orderreference: this.orderreference,
      orderdocumentreference: this.orderdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      contract: this.contract,
      signature: this.signature,
      sellersupplierparty: this.sellersupplierparty,
      buyercustomerparty: this.buyercustomerparty,
      originatorcustomerparty: this.originatorcustomerparty,
      freightforwarderparty: this.freightforwarderparty,
      accountingsupplierparty: this.accountingsupplierparty,
      accountingcustomerparty: this.accountingcustomerparty,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      paymentmeans: this.paymentmeans,
      paymentterms: this.paymentterms,
      allowancecharge: this.allowancecharge,
      transactionconditions: this.transactionconditions,
      taxexchangerate: this.taxexchangerate,
      pricingexchangerate: this.pricingexchangerate,
      paymentexchangerate: this.paymentexchangerate,
      destinationcountry: this.destinationcountry,
      taxtotal: this.taxtotal,
      legalmonetarytotal: this.legalmonetarytotal,
      orderline: this.orderline,
    };
  }

  static fromJSON(json: Orderresponsetype): OrderresponsetypeClass {
    return new OrderresponsetypeClass(json);
  }
}

export interface Orderresponse {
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
  orderresponsecode?: Orderresponsecodetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  totalpackagesquantity?: Totalpackagesquantitytype;
  grossweightmeasure?: Grossweightmeasuretype;
  netweightmeasure?: Netweightmeasuretype;
  netnetweightmeasure?: Netnetweightmeasuretype;
  grossvolumemeasure?: Grossvolumemeasuretype;
  netvolumemeasure?: Netvolumemeasuretype;
  customerreference?: Customerreferencetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  orderreference: Orderreferencetype[];
  orderdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty: Customerpartytype;
  originatorcustomerparty?: Customerpartytype;
  freightforwarderparty?: Partytype;
  accountingsupplierparty?: Supplierpartytype;
  accountingcustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  allowancecharge?: Allowancechargetype[];
  transactionconditions?: Transactionconditionstype;
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  destinationcountry?: Countrytype;
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal?: Monetarytotaltype;
  orderline?: Orderlinetype[];
}


export class OrderresponseClass implements Orderresponse {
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
  orderresponsecode?: Orderresponsecodetype;
  note?: Notetype[];
  documentcurrencycode?: Documentcurrencycodetype;
  pricingcurrencycode?: Pricingcurrencycodetype;
  taxcurrencycode?: Taxcurrencycodetype;
  totalpackagesquantity?: Totalpackagesquantitytype;
  grossweightmeasure?: Grossweightmeasuretype;
  netweightmeasure?: Netweightmeasuretype;
  netnetweightmeasure?: Netnetweightmeasuretype;
  grossvolumemeasure?: Grossvolumemeasuretype;
  netvolumemeasure?: Netvolumemeasuretype;
  customerreference?: Customerreferencetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  orderreference: Orderreferencetype[];
  orderdocumentreference?: Documentreferencetype[];
  originatordocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty: Customerpartytype;
  originatorcustomerparty?: Customerpartytype;
  freightforwarderparty?: Partytype;
  accountingsupplierparty?: Supplierpartytype;
  accountingcustomerparty?: Customerpartytype;
  delivery?: Deliverytype[];
  deliveryterms?: Deliverytermstype;
  paymentmeans?: Paymentmeanstype[];
  paymentterms?: Paymenttermstype[];
  allowancecharge?: Allowancechargetype[];
  transactionconditions?: Transactionconditionstype;
  taxexchangerate?: Exchangeratetype;
  pricingexchangerate?: Exchangeratetype;
  paymentexchangerate?: Exchangeratetype;
  destinationcountry?: Countrytype;
  taxtotal?: Taxtotaltype[];
  legalmonetarytotal?: Monetarytotaltype;
  orderline?: Orderlinetype[];

  constructor(data: Partial<Orderresponse> = {}) {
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
    this.orderresponsecode = data.orderresponsecode;
    this.note = data.note;
    this.documentcurrencycode = data.documentcurrencycode;
    this.pricingcurrencycode = data.pricingcurrencycode;
    this.taxcurrencycode = data.taxcurrencycode;
    this.totalpackagesquantity = data.totalpackagesquantity;
    this.grossweightmeasure = data.grossweightmeasure;
    this.netweightmeasure = data.netweightmeasure;
    this.netnetweightmeasure = data.netnetweightmeasure;
    this.grossvolumemeasure = data.grossvolumemeasure;
    this.netvolumemeasure = data.netvolumemeasure;
    this.customerreference = data.customerreference;
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.linecountnumeric = data.linecountnumeric;
    this.validityperiod = data.validityperiod;
    this.orderreference = data.orderreference ?? [];
    this.orderdocumentreference = data.orderdocumentreference;
    this.originatordocumentreference = data.originatordocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.contract = data.contract;
    this.signature = data.signature;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.buyercustomerparty = data.buyercustomerparty ?? {} as Customerpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.freightforwarderparty = data.freightforwarderparty;
    this.accountingsupplierparty = data.accountingsupplierparty;
    this.accountingcustomerparty = data.accountingcustomerparty;
    this.delivery = data.delivery;
    this.deliveryterms = data.deliveryterms;
    this.paymentmeans = data.paymentmeans;
    this.paymentterms = data.paymentterms;
    this.allowancecharge = data.allowancecharge;
    this.transactionconditions = data.transactionconditions;
    this.taxexchangerate = data.taxexchangerate;
    this.pricingexchangerate = data.pricingexchangerate;
    this.paymentexchangerate = data.paymentexchangerate;
    this.destinationcountry = data.destinationcountry;
    this.taxtotal = data.taxtotal;
    this.legalmonetarytotal = data.legalmonetarytotal;
    this.orderline = data.orderline;
  }

  toJSON(): Orderresponse {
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
      orderresponsecode: this.orderresponsecode,
      note: this.note,
      documentcurrencycode: this.documentcurrencycode,
      pricingcurrencycode: this.pricingcurrencycode,
      taxcurrencycode: this.taxcurrencycode,
      totalpackagesquantity: this.totalpackagesquantity,
      grossweightmeasure: this.grossweightmeasure,
      netweightmeasure: this.netweightmeasure,
      netnetweightmeasure: this.netnetweightmeasure,
      grossvolumemeasure: this.grossvolumemeasure,
      netvolumemeasure: this.netvolumemeasure,
      customerreference: this.customerreference,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      linecountnumeric: this.linecountnumeric,
      validityperiod: this.validityperiod,
      orderreference: this.orderreference,
      orderdocumentreference: this.orderdocumentreference,
      originatordocumentreference: this.originatordocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      contract: this.contract,
      signature: this.signature,
      sellersupplierparty: this.sellersupplierparty,
      buyercustomerparty: this.buyercustomerparty,
      originatorcustomerparty: this.originatorcustomerparty,
      freightforwarderparty: this.freightforwarderparty,
      accountingsupplierparty: this.accountingsupplierparty,
      accountingcustomerparty: this.accountingcustomerparty,
      delivery: this.delivery,
      deliveryterms: this.deliveryterms,
      paymentmeans: this.paymentmeans,
      paymentterms: this.paymentterms,
      allowancecharge: this.allowancecharge,
      transactionconditions: this.transactionconditions,
      taxexchangerate: this.taxexchangerate,
      pricingexchangerate: this.pricingexchangerate,
      paymentexchangerate: this.paymentexchangerate,
      destinationcountry: this.destinationcountry,
      taxtotal: this.taxtotal,
      legalmonetarytotal: this.legalmonetarytotal,
      orderline: this.orderline,
    };
  }

  static fromJSON(json: Orderresponse): OrderresponseClass {
    return new OrderresponseClass(json);
  }
}
