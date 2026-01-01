// Auto-generated from UBL-OrderCancellation-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:OrderCancellation-2

import { Orderreferencetype, Documentreferencetype, Contracttype, Signaturetype, Customerpartytype, Supplierpartytype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Cancellationnotetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Ordercancellationtype {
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
  cancellationnote: Cancellationnotetype[];
  orderreference: Orderreferencetype[];
  originatordocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
}


export class OrdercancellationtypeClass implements Ordercancellationtype {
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
  cancellationnote: Cancellationnotetype[];
  orderreference: Orderreferencetype[];
  originatordocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;

  constructor(data: Partial<Ordercancellationtype> = {}) {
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
    this.cancellationnote = data.cancellationnote ?? [];
    this.orderreference = data.orderreference ?? [];
    this.originatordocumentreference = data.originatordocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.contract = data.contract;
    this.signature = data.signature;
    this.buyercustomerparty = data.buyercustomerparty ?? {} as Customerpartytype;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
  }

  toJSON(): Ordercancellationtype {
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
      cancellationnote: this.cancellationnote,
      orderreference: this.orderreference,
      originatordocumentreference: this.originatordocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      contract: this.contract,
      signature: this.signature,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      originatorcustomerparty: this.originatorcustomerparty,
    };
  }

  static fromJSON(json: Ordercancellationtype): OrdercancellationtypeClass {
    return new OrdercancellationtypeClass(json);
  }
}

export interface Ordercancellation {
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
  cancellationnote: Cancellationnotetype[];
  orderreference: Orderreferencetype[];
  originatordocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
}


export class OrdercancellationClass implements Ordercancellation {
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
  cancellationnote: Cancellationnotetype[];
  orderreference: Orderreferencetype[];
  originatordocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;

  constructor(data: Partial<Ordercancellation> = {}) {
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
    this.cancellationnote = data.cancellationnote ?? [];
    this.orderreference = data.orderreference ?? [];
    this.originatordocumentreference = data.originatordocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.contract = data.contract;
    this.signature = data.signature;
    this.buyercustomerparty = data.buyercustomerparty ?? {} as Customerpartytype;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.originatorcustomerparty = data.originatorcustomerparty;
  }

  toJSON(): Ordercancellation {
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
      cancellationnote: this.cancellationnote,
      orderreference: this.orderreference,
      originatordocumentreference: this.originatordocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      contract: this.contract,
      signature: this.signature,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      originatorcustomerparty: this.originatorcustomerparty,
    };
  }

  static fromJSON(json: Ordercancellation): OrdercancellationClass {
    return new OrdercancellationClass(json);
  }
}
