// Auto-generated from UBL-DespatchAdvice-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:DespatchAdvice-2

import { Orderreferencetype, Documentreferencetype, Signaturetype, Supplierpartytype, Customerpartytype, Shipmenttype, Despatchlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Documentstatuscodetype, Despatchadvicetypecodetype, Notetype, Linecountnumerictype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Despatchadvicetype {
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
  despatchadvicetypecode?: Despatchadvicetypecodetype;
  note?: Notetype[];
  linecountnumeric?: Linecountnumerictype;
  orderreference?: Orderreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  despatchsupplierparty: Supplierpartytype;
  deliverycustomerparty: Customerpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  shipment?: Shipmenttype;
  despatchline: Despatchlinetype[];
}


export class DespatchadvicetypeClass implements Despatchadvicetype {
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
  despatchadvicetypecode?: Despatchadvicetypecodetype;
  note?: Notetype[];
  linecountnumeric?: Linecountnumerictype;
  orderreference?: Orderreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  despatchsupplierparty: Supplierpartytype;
  deliverycustomerparty: Customerpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  shipment?: Shipmenttype;
  despatchline: Despatchlinetype[];

  constructor(data: Partial<Despatchadvicetype> = {}) {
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
    this.despatchadvicetypecode = data.despatchadvicetypecode;
    this.note = data.note;
    this.linecountnumeric = data.linecountnumeric;
    this.orderreference = data.orderreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.despatchsupplierparty = data.despatchsupplierparty ?? {} as Supplierpartytype;
    this.deliverycustomerparty = data.deliverycustomerparty ?? {} as Customerpartytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.shipment = data.shipment;
    this.despatchline = data.despatchline ?? [];
  }

  toJSON(): Despatchadvicetype {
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
      despatchadvicetypecode: this.despatchadvicetypecode,
      note: this.note,
      linecountnumeric: this.linecountnumeric,
      orderreference: this.orderreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      despatchsupplierparty: this.despatchsupplierparty,
      deliverycustomerparty: this.deliverycustomerparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      originatorcustomerparty: this.originatorcustomerparty,
      shipment: this.shipment,
      despatchline: this.despatchline,
    };
  }

  static fromJSON(json: Despatchadvicetype): DespatchadvicetypeClass {
    return new DespatchadvicetypeClass(json);
  }
}

export interface Despatchadvice {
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
  despatchadvicetypecode?: Despatchadvicetypecodetype;
  note?: Notetype[];
  linecountnumeric?: Linecountnumerictype;
  orderreference?: Orderreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  despatchsupplierparty: Supplierpartytype;
  deliverycustomerparty: Customerpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  shipment?: Shipmenttype;
  despatchline: Despatchlinetype[];
}


export class DespatchadviceClass implements Despatchadvice {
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
  despatchadvicetypecode?: Despatchadvicetypecodetype;
  note?: Notetype[];
  linecountnumeric?: Linecountnumerictype;
  orderreference?: Orderreferencetype[];
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  despatchsupplierparty: Supplierpartytype;
  deliverycustomerparty: Customerpartytype;
  buyercustomerparty?: Customerpartytype;
  sellersupplierparty?: Supplierpartytype;
  originatorcustomerparty?: Customerpartytype;
  shipment?: Shipmenttype;
  despatchline: Despatchlinetype[];

  constructor(data: Partial<Despatchadvice> = {}) {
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
    this.despatchadvicetypecode = data.despatchadvicetypecode;
    this.note = data.note;
    this.linecountnumeric = data.linecountnumeric;
    this.orderreference = data.orderreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.despatchsupplierparty = data.despatchsupplierparty ?? {} as Supplierpartytype;
    this.deliverycustomerparty = data.deliverycustomerparty ?? {} as Customerpartytype;
    this.buyercustomerparty = data.buyercustomerparty;
    this.sellersupplierparty = data.sellersupplierparty;
    this.originatorcustomerparty = data.originatorcustomerparty;
    this.shipment = data.shipment;
    this.despatchline = data.despatchline ?? [];
  }

  toJSON(): Despatchadvice {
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
      despatchadvicetypecode: this.despatchadvicetypecode,
      note: this.note,
      linecountnumeric: this.linecountnumeric,
      orderreference: this.orderreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      despatchsupplierparty: this.despatchsupplierparty,
      deliverycustomerparty: this.deliverycustomerparty,
      buyercustomerparty: this.buyercustomerparty,
      sellersupplierparty: this.sellersupplierparty,
      originatorcustomerparty: this.originatorcustomerparty,
      shipment: this.shipment,
      despatchline: this.despatchline,
    };
  }

  static fromJSON(json: Despatchadvice): DespatchadviceClass {
    return new DespatchadviceClass(json);
  }
}
