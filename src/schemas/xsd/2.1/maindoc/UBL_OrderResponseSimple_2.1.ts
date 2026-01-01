// Auto-generated from UBL-OrderResponseSimple-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:OrderResponseSimple-2

import { Orderreferencetype, Documentreferencetype, Signaturetype, Supplierpartytype, Customerpartytype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Acceptedindicatortype, Rejectionnotetype, Customerreferencetype, Accountingcostcodetype, Accountingcosttype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Orderresponsesimpletype {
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
  acceptedindicator: Acceptedindicatortype;
  rejectionnote?: Rejectionnotetype[];
  customerreference?: Customerreferencetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  orderreference: Orderreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty: Customerpartytype;
  originatorcustomerparty?: Customerpartytype;
  accountingsupplierparty?: Supplierpartytype;
  accountingcustomerparty?: Customerpartytype;
}


export class OrderresponsesimpletypeClass implements Orderresponsesimpletype {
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
  acceptedindicator: Acceptedindicatortype;
  rejectionnote?: Rejectionnotetype[];
  customerreference?: Customerreferencetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  orderreference: Orderreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty: Customerpartytype;
  originatorcustomerparty?: Customerpartytype;
  accountingsupplierparty?: Supplierpartytype;
  accountingcustomerparty?: Customerpartytype;

  constructor(data: Partial<Orderresponsesimpletype> = {}) {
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
    this.acceptedindicator = data.acceptedindicator ?? {} as Acceptedindicatortype;
    this.rejectionnote = data.rejectionnote;
    this.customerreference = data.customerreference;
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.orderreference = data.orderreference ?? {} as Orderreferencetype;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.buyercustomerparty = data.buyercustomerparty ?? {} as Customerpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.accountingsupplierparty = data.accountingsupplierparty;
    this.accountingcustomerparty = data.accountingcustomerparty;
  }

  toJSON(): Orderresponsesimpletype {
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
      acceptedindicator: this.acceptedindicator,
      rejectionnote: this.rejectionnote,
      customerreference: this.customerreference,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      orderreference: this.orderreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      sellersupplierparty: this.sellersupplierparty,
      buyercustomerparty: this.buyercustomerparty,
      originatorcustomerparty: this.originatorcustomerparty,
      accountingsupplierparty: this.accountingsupplierparty,
      accountingcustomerparty: this.accountingcustomerparty,
    };
  }

  static fromJSON(json: Orderresponsesimpletype): OrderresponsesimpletypeClass {
    return new OrderresponsesimpletypeClass(json);
  }
}

export interface Orderresponsesimple {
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
  acceptedindicator: Acceptedindicatortype;
  rejectionnote?: Rejectionnotetype[];
  customerreference?: Customerreferencetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  orderreference: Orderreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty: Customerpartytype;
  originatorcustomerparty?: Customerpartytype;
  accountingsupplierparty?: Supplierpartytype;
  accountingcustomerparty?: Customerpartytype;
}


export class OrderresponsesimpleClass implements Orderresponsesimple {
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
  acceptedindicator: Acceptedindicatortype;
  rejectionnote?: Rejectionnotetype[];
  customerreference?: Customerreferencetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  orderreference: Orderreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  sellersupplierparty: Supplierpartytype;
  buyercustomerparty: Customerpartytype;
  originatorcustomerparty?: Customerpartytype;
  accountingsupplierparty?: Supplierpartytype;
  accountingcustomerparty?: Customerpartytype;

  constructor(data: Partial<Orderresponsesimple> = {}) {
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
    this.acceptedindicator = data.acceptedindicator ?? {} as Acceptedindicatortype;
    this.rejectionnote = data.rejectionnote;
    this.customerreference = data.customerreference;
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.orderreference = data.orderreference ?? {} as Orderreferencetype;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.buyercustomerparty = data.buyercustomerparty ?? {} as Customerpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.accountingsupplierparty = data.accountingsupplierparty;
    this.accountingcustomerparty = data.accountingcustomerparty;
  }

  toJSON(): Orderresponsesimple {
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
      acceptedindicator: this.acceptedindicator,
      rejectionnote: this.rejectionnote,
      customerreference: this.customerreference,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      orderreference: this.orderreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      sellersupplierparty: this.sellersupplierparty,
      buyercustomerparty: this.buyercustomerparty,
      originatorcustomerparty: this.originatorcustomerparty,
      accountingsupplierparty: this.accountingsupplierparty,
      accountingcustomerparty: this.accountingcustomerparty,
    };
  }

  static fromJSON(json: Orderresponsesimple): OrderresponsesimpleClass {
    return new OrderresponsesimpleClass(json);
  }
}
