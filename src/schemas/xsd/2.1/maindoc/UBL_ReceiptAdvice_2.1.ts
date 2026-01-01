// Auto-generated from UBL-ReceiptAdvice-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:ReceiptAdvice-2

import { Orderreferencetype, Documentreferencetype, Signaturetype, Customerpartytype, Supplierpartytype, Shipmenttype, Receiptlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Documentstatuscodetype, Receiptadvicetypecodetype, Notetype, Linecountnumerictype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Receiptadvicetype {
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
  documentstatuscode?: Documentstatuscodetype;
  receiptadvicetypecode?: Receiptadvicetypecodetype;
  note?: Notetype[];
  linecountnumeric?: Linecountnumerictype;
  orderreference?: Orderreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  deliverycustomerparty: Customerpartytype;
  despatchsupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  shipment?: Shipmenttype;
  receiptline: Receiptlinetype[];
}


export class ReceiptadvicetypeClass implements Receiptadvicetype {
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
  documentstatuscode?: Documentstatuscodetype;
  receiptadvicetypecode?: Receiptadvicetypecodetype;
  note?: Notetype[];
  linecountnumeric?: Linecountnumerictype;
  orderreference?: Orderreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  deliverycustomerparty: Customerpartytype;
  despatchsupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  shipment?: Shipmenttype;
  receiptline: Receiptlinetype[];

  constructor(data: Partial<Receiptadvicetype> = {}) {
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
    this.documentstatuscode = data.documentstatuscode;
    this.receiptadvicetypecode = data.receiptadvicetypecode;
    this.note = data.note;
    this.linecountnumeric = data.linecountnumeric;
    this.orderreference = data.orderreference;
    this.despatchdocumentreference = data.despatchdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.deliverycustomerparty = data.deliverycustomerparty ?? {} as Customerpartytype;
    this.despatchsupplierparty = data.despatchsupplierparty ?? {} as Supplierpartytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.shipment = data.shipment;
    this.receiptline = data.receiptline ?? [];
  }

  toJSON(): Receiptadvicetype {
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
      documentstatuscode: this.documentstatuscode,
      receiptadvicetypecode: this.receiptadvicetypecode,
      note: this.note,
      linecountnumeric: this.linecountnumeric,
      orderreference: this.orderreference,
      despatchdocumentreference: this.despatchdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      deliverycustomerparty: this.deliverycustomerparty,
      despatchsupplierparty: this.despatchsupplierparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      shipment: this.shipment,
      receiptline: this.receiptline,
    };
  }

  static fromJSON(json: Receiptadvicetype): ReceiptadvicetypeClass {
    return new ReceiptadvicetypeClass(json);
  }
}

export interface Receiptadvice {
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
  documentstatuscode?: Documentstatuscodetype;
  receiptadvicetypecode?: Receiptadvicetypecodetype;
  note?: Notetype[];
  linecountnumeric?: Linecountnumerictype;
  orderreference?: Orderreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  deliverycustomerparty: Customerpartytype;
  despatchsupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  shipment?: Shipmenttype;
  receiptline: Receiptlinetype[];
}


export class ReceiptadviceClass implements Receiptadvice {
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
  documentstatuscode?: Documentstatuscodetype;
  receiptadvicetypecode?: Receiptadvicetypecodetype;
  note?: Notetype[];
  linecountnumeric?: Linecountnumerictype;
  orderreference?: Orderreferencetype[];
  despatchdocumentreference?: Documentreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  deliverycustomerparty: Customerpartytype;
  despatchsupplierparty: Supplierpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  shipment?: Shipmenttype;
  receiptline: Receiptlinetype[];

  constructor(data: Partial<Receiptadvice> = {}) {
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
    this.documentstatuscode = data.documentstatuscode;
    this.receiptadvicetypecode = data.receiptadvicetypecode;
    this.note = data.note;
    this.linecountnumeric = data.linecountnumeric;
    this.orderreference = data.orderreference;
    this.despatchdocumentreference = data.despatchdocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.deliverycustomerparty = data.deliverycustomerparty ?? {} as Customerpartytype;
    this.despatchsupplierparty = data.despatchsupplierparty ?? {} as Supplierpartytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.shipment = data.shipment;
    this.receiptline = data.receiptline ?? [];
  }

  toJSON(): Receiptadvice {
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
      documentstatuscode: this.documentstatuscode,
      receiptadvicetypecode: this.receiptadvicetypecode,
      note: this.note,
      linecountnumeric: this.linecountnumeric,
      orderreference: this.orderreference,
      despatchdocumentreference: this.despatchdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      deliverycustomerparty: this.deliverycustomerparty,
      despatchsupplierparty: this.despatchsupplierparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      shipment: this.shipment,
      receiptline: this.receiptline,
    };
  }

  static fromJSON(json: Receiptadvice): ReceiptadviceClass {
    return new ReceiptadviceClass(json);
  }
}
