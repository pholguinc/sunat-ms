// Auto-generated from UBL-FulfilmentCancellation-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:FulfilmentCancellation-2

import { Documentreferencetype, Orderreferencetype, Contracttype, Signaturetype, Customerpartytype, Supplierpartytype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Cancellationnotetype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Fulfilmentcancellationtype {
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
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  orderreference?: Orderreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  deliverycustomerparty?: Customerpartytype;
  despatchsupplierparty?: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
}


export class FulfilmentcancellationtypeClass implements Fulfilmentcancellationtype {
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
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  orderreference?: Orderreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  deliverycustomerparty?: Customerpartytype;
  despatchsupplierparty?: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;

  constructor(data: Partial<Fulfilmentcancellationtype> = {}) {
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
    this.despatchdocumentreference = data.despatchdocumentreference;
    this.receiptdocumentreference = data.receiptdocumentreference;
    this.orderreference = data.orderreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.contract = data.contract;
    this.signature = data.signature;
    this.buyercustomerparty = data.buyercustomerparty ?? {} as Customerpartytype;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.deliverycustomerparty = data.deliverycustomerparty;
    this.despatchsupplierparty = data.despatchsupplierparty;
    this.originatorcustomerparty = data.originatorcustomerparty;
  }

  toJSON(): Fulfilmentcancellationtype {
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
      despatchdocumentreference: this.despatchdocumentreference,
      receiptdocumentreference: this.receiptdocumentreference,
      orderreference: this.orderreference,
      additionaldocumentreference: this.additionaldocumentreference,
      contract: this.contract,
      signature: this.signature,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      deliverycustomerparty: this.deliverycustomerparty,
      despatchsupplierparty: this.despatchsupplierparty,
      originatorcustomerparty: this.originatorcustomerparty,
    };
  }

  static fromJSON(json: Fulfilmentcancellationtype): FulfilmentcancellationtypeClass {
    return new FulfilmentcancellationtypeClass(json);
  }
}

export interface Fulfilmentcancellation {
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
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  orderreference?: Orderreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  deliverycustomerparty?: Customerpartytype;
  despatchsupplierparty?: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
}


export class FulfilmentcancellationClass implements Fulfilmentcancellation {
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
  despatchdocumentreference?: Documentreferencetype[];
  receiptdocumentreference?: Documentreferencetype[];
  orderreference?: Orderreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  contract?: Contracttype[];
  signature?: Signaturetype[];
  buyercustomerparty: Customerpartytype;
  sellersupplierparty: Supplierpartytype;
  deliverycustomerparty?: Customerpartytype;
  despatchsupplierparty?: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;

  constructor(data: Partial<Fulfilmentcancellation> = {}) {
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
    this.despatchdocumentreference = data.despatchdocumentreference;
    this.receiptdocumentreference = data.receiptdocumentreference;
    this.orderreference = data.orderreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.contract = data.contract;
    this.signature = data.signature;
    this.buyercustomerparty = data.buyercustomerparty ?? {} as Customerpartytype;
    this.sellersupplierparty = data.sellersupplierparty ?? {} as Supplierpartytype;
    this.deliverycustomerparty = data.deliverycustomerparty;
    this.despatchsupplierparty = data.despatchsupplierparty;
    this.originatorcustomerparty = data.originatorcustomerparty;
  }

  toJSON(): Fulfilmentcancellation {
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
      despatchdocumentreference: this.despatchdocumentreference,
      receiptdocumentreference: this.receiptdocumentreference,
      orderreference: this.orderreference,
      additionaldocumentreference: this.additionaldocumentreference,
      contract: this.contract,
      signature: this.signature,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      deliverycustomerparty: this.deliverycustomerparty,
      despatchsupplierparty: this.despatchsupplierparty,
      originatorcustomerparty: this.originatorcustomerparty,
    };
  }

  static fromJSON(json: Fulfilmentcancellation): FulfilmentcancellationClass {
    return new FulfilmentcancellationClass(json);
  }
}
