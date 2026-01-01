// Auto-generated from UBLPE-SunatAggregateComponents-1.0.xsd
// Namespace: urn:sunat:names:specification:ubl:peru:schema:xsd:SunatAggregateComponents-1

import { Codetype, Indicatortype, Identifiertype, Amounttype, Texttype, Quantitytype } from "./CCTS_CCT_SchemaModule_2.0";
import { Attachmenttype, Partytype, Deliverytype, Transporthandlingunittype, Addresstype, Periodtype, Transportmeanstype, Customerpartytype, Roadtransporttype, Stowagetype, Airtransporttype, Railtransporttype, Maritimetransporttype, Orderlinereferencetype, Itemtype, Billingreferencetype, Statustype, Paymenttype, Allowancechargetype, Taxtotaltype, Exchangeratetype, Addresslinetype, Countrytype, Locationcoordinatetype } from "./UBL_CommonAggregateComponents_2.0";
import { Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Documenttypecodetype, Documenttypetype, Xpathtype, Handlingcodetype, Grossweightmeasuretype, Transportmodecodetype, Markattentionindicatortype, Customerassignedaccountidtype, Additionalaccountidtype, Transportauthorizationcodetype, Licenseplateidtype, Transportmeanstypecodetype, Brandnametype, Journeyidtype, Registrationnationalityidtype, Registrationnationalitytype, Directioncodetype, Notetype, Linestatuscodetype, Deliveredquantitytype, Backorderquantitytype, Backorderreasontype, Outstandingquantitytype, Outstandingreasontype, Oversupplyquantitytype, Nametype, Lineidtype, Payableamounttype, Percenttype, Valuetype, Totalinvoiceamounttype, Taxableamounttype, Descriptiontype, Streetnametype, Deliverydatetype, Descriptioncodetype, Returnabilityindicatortype, Paidamounttype, Receiveddatetype, Paiddatetype, Paidtimetype, Instructionidtype, Addresstypecodetype, Addressformatcodetype, Postboxtype, Floortype, Roomtype, Additionalstreetnametype, Blocknametype, Buildingnametype, Buildingnumbertype, Inhousemailtype, Departmenttype, Markattentiontype, Markcaretype, Plotidentificationtype, Citysubdivisionnametype, Citynametype, Postalzonetype, Countrysubentitytype, Countrysubentitycodetype, Regiontype, Districttype, Timezoneoffsettype } from "./UBL_CommonBasicComponents_2.0";

export interface Orderreferencetype {
  id: Idtype;
  ordertypecode?: Codetype;
  documentreference?: Documentreferencetype;
}


export class OrderreferencetypeClass implements Orderreferencetype {
  id: Idtype;
  ordertypecode?: Codetype;
  documentreference?: Documentreferencetype;

  constructor(data: Partial<Orderreferencetype> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.ordertypecode = data.ordertypecode;
    this.documentreference = data.documentreference;
  }

  toJSON(): Orderreferencetype {
    return {
      id: this.id,
      ordertypecode: this.ordertypecode,
      documentreference: this.documentreference,
    };
  }

  static fromJSON(json: Orderreferencetype): OrderreferencetypeClass {
    return new OrderreferencetypeClass(json);
  }
}

export interface Driverpersontype {
  id?: Idtype;
}


export class DriverpersontypeClass implements Driverpersontype {
  id?: Idtype;

  constructor(data: Partial<Driverpersontype> = {}) {
    this.id = data.id;
  }

  toJSON(): Driverpersontype {
    return {
      id: this.id,
    };
  }

  static fromJSON(json: Driverpersontype): DriverpersontypeClass {
    return new DriverpersontypeClass(json);
  }
}

export interface Documentreferencetype {
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  documenttypecode?: Documenttypecodetype;
  documenttype?: Documenttypetype;
  xpath?: Xpathtype[];
  attachment?: Attachmenttype;
  issuerparty?: Partytype;
}


export class DocumentreferencetypeClass implements Documentreferencetype {
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  documenttypecode?: Documenttypecodetype;
  documenttype?: Documenttypetype;
  xpath?: Xpathtype[];
  attachment?: Attachmenttype;
  issuerparty?: Partytype;

  constructor(data: Partial<Documentreferencetype> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.documenttypecode = data.documenttypecode;
    this.documenttype = data.documenttype;
    this.xpath = data.xpath;
    this.attachment = data.attachment;
    this.issuerparty = data.issuerparty;
  }

  toJSON(): Documentreferencetype {
    return {
      id: this.id,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      issuedate: this.issuedate,
      documenttypecode: this.documenttypecode,
      documenttype: this.documenttype,
      xpath: this.xpath,
      attachment: this.attachment,
      issuerparty: this.issuerparty,
    };
  }

  static fromJSON(json: Documentreferencetype): DocumentreferencetypeClass {
    return new DocumentreferencetypeClass(json);
  }
}

export interface Shipmenttype {
  handlingcode?: Handlingcodetype;
  grossweightmeasure?: Grossweightmeasuretype;
  shipmentstage?: Shipmentstagetype;
  delivery?: Deliverytype;
  transporthandlingunit?: Transporthandlingunittype[];
  originaddress?: Addresstype;
}


export class ShipmenttypeClass implements Shipmenttype {
  handlingcode?: Handlingcodetype;
  grossweightmeasure?: Grossweightmeasuretype;
  shipmentstage?: Shipmentstagetype;
  delivery?: Deliverytype;
  transporthandlingunit?: Transporthandlingunittype[];
  originaddress?: Addresstype;

  constructor(data: Partial<Shipmenttype> = {}) {
    this.handlingcode = data.handlingcode;
    this.grossweightmeasure = data.grossweightmeasure;
    this.shipmentstage = data.shipmentstage;
    this.delivery = data.delivery;
    this.transporthandlingunit = data.transporthandlingunit;
    this.originaddress = data.originaddress;
  }

  toJSON(): Shipmenttype {
    return {
      handlingcode: this.handlingcode,
      grossweightmeasure: this.grossweightmeasure,
      shipmentstage: this.shipmentstage,
      delivery: this.delivery,
      transporthandlingunit: this.transporthandlingunit,
      originaddress: this.originaddress,
    };
  }

  static fromJSON(json: Shipmenttype): ShipmenttypeClass {
    return new ShipmenttypeClass(json);
  }
}

export interface Shipmentstagetype {
  transportmodecode?: Transportmodecodetype;
  transitperiod?: Periodtype;
  carrierparty?: Partytype[];
  transportmeans?: Transportmeanstype;
  driverperson?: Driverpersontype[];
}


export class ShipmentstagetypeClass implements Shipmentstagetype {
  transportmodecode?: Transportmodecodetype;
  transitperiod?: Periodtype;
  carrierparty?: Partytype[];
  transportmeans?: Transportmeanstype;
  driverperson?: Driverpersontype[];

  constructor(data: Partial<Shipmentstagetype> = {}) {
    this.transportmodecode = data.transportmodecode;
    this.transitperiod = data.transitperiod;
    this.carrierparty = data.carrierparty;
    this.transportmeans = data.transportmeans;
    this.driverperson = data.driverperson;
  }

  toJSON(): Shipmentstagetype {
    return {
      transportmodecode: this.transportmodecode,
      transitperiod: this.transitperiod,
      carrierparty: this.carrierparty,
      transportmeans: this.transportmeans,
      driverperson: this.driverperson,
    };
  }

  static fromJSON(json: Shipmentstagetype): ShipmentstagetypeClass {
    return new ShipmentstagetypeClass(json);
  }
}

export interface Sunatembededdespatchadvicetype {
  deliveryaddress?: Addresstype;
  originaddress?: Addresstype;
  sunatcarrierparty?: Sunatcarrierpartytype;
  driverparty?: Driverpartytype[];
  sunatroadtransport?: Sunatroadtransporttype[];
  transportmodecode?: Transportmodecodetype;
  grossweightmeasure?: Grossweightmeasuretype;
  orderreference?: Orderreferencetype;
  deliverycustomerparty?: Customerpartytype;
  shipment?: Shipmenttype;
  markattentionindicator?: Markattentionindicatortype;
}


export class SunatembededdespatchadvicetypeClass implements Sunatembededdespatchadvicetype {
  deliveryaddress?: Addresstype;
  originaddress?: Addresstype;
  sunatcarrierparty?: Sunatcarrierpartytype;
  driverparty?: Driverpartytype[];
  sunatroadtransport?: Sunatroadtransporttype[];
  transportmodecode?: Transportmodecodetype;
  grossweightmeasure?: Grossweightmeasuretype;
  orderreference?: Orderreferencetype;
  deliverycustomerparty?: Customerpartytype;
  shipment?: Shipmenttype;
  markattentionindicator?: Markattentionindicatortype;

  constructor(data: Partial<Sunatembededdespatchadvicetype> = {}) {
    this.deliveryaddress = data.deliveryaddress;
    this.originaddress = data.originaddress;
    this.sunatcarrierparty = data.sunatcarrierparty;
    this.driverparty = data.driverparty;
    this.sunatroadtransport = data.sunatroadtransport;
    this.transportmodecode = data.transportmodecode;
    this.grossweightmeasure = data.grossweightmeasure;
    this.orderreference = data.orderreference;
    this.deliverycustomerparty = data.deliverycustomerparty;
    this.shipment = data.shipment;
    this.markattentionindicator = data.markattentionindicator;
  }

  toJSON(): Sunatembededdespatchadvicetype {
    return {
      deliveryaddress: this.deliveryaddress,
      originaddress: this.originaddress,
      sunatcarrierparty: this.sunatcarrierparty,
      driverparty: this.driverparty,
      sunatroadtransport: this.sunatroadtransport,
      transportmodecode: this.transportmodecode,
      grossweightmeasure: this.grossweightmeasure,
      orderreference: this.orderreference,
      deliverycustomerparty: this.deliverycustomerparty,
      shipment: this.shipment,
      markattentionindicator: this.markattentionindicator,
    };
  }

  static fromJSON(json: Sunatembededdespatchadvicetype): SunatembededdespatchadvicetypeClass {
    return new SunatembededdespatchadvicetypeClass(json);
  }
}

export interface Driverpartytype {
  customerassignedaccountid?: Customerassignedaccountidtype;
  additionalaccountid?: Additionalaccountidtype[];
  party?: Partytype;
}


export class DriverpartytypeClass implements Driverpartytype {
  customerassignedaccountid?: Customerassignedaccountidtype;
  additionalaccountid?: Additionalaccountidtype[];
  party?: Partytype;

  constructor(data: Partial<Driverpartytype> = {}) {
    this.customerassignedaccountid = data.customerassignedaccountid;
    this.additionalaccountid = data.additionalaccountid;
    this.party = data.party;
  }

  toJSON(): Driverpartytype {
    return {
      customerassignedaccountid: this.customerassignedaccountid,
      additionalaccountid: this.additionalaccountid,
      party: this.party,
    };
  }

  static fromJSON(json: Driverpartytype): DriverpartytypeClass {
    return new DriverpartytypeClass(json);
  }
}

export interface Sunatcarrierpartytype {
  customerassignedaccountid?: Customerassignedaccountidtype;
  additionalaccountid?: Additionalaccountidtype[];
  transportauthorizationcode?: Transportauthorizationcodetype;
  outsourcedindicator?: Indicatortype;
  party?: Partytype;
}


export class SunatcarrierpartytypeClass implements Sunatcarrierpartytype {
  customerassignedaccountid?: Customerassignedaccountidtype;
  additionalaccountid?: Additionalaccountidtype[];
  transportauthorizationcode?: Transportauthorizationcodetype;
  outsourcedindicator?: Indicatortype;
  party?: Partytype;

  constructor(data: Partial<Sunatcarrierpartytype> = {}) {
    this.customerassignedaccountid = data.customerassignedaccountid;
    this.additionalaccountid = data.additionalaccountid;
    this.transportauthorizationcode = data.transportauthorizationcode;
    this.outsourcedindicator = data.outsourcedindicator;
    this.party = data.party;
  }

  toJSON(): Sunatcarrierpartytype {
    return {
      customerassignedaccountid: this.customerassignedaccountid,
      additionalaccountid: this.additionalaccountid,
      transportauthorizationcode: this.transportauthorizationcode,
      outsourcedindicator: this.outsourcedindicator,
      party: this.party,
    };
  }

  static fromJSON(json: Sunatcarrierpartytype): SunatcarrierpartytypeClass {
    return new SunatcarrierpartytypeClass(json);
  }
}

export interface Sunatroadtransporttype {
  licenseplateid: Licenseplateidtype;
  transportmeanstypecode?: Transportmeanstypecodetype;
  transportauthorizationcode?: Transportauthorizationcodetype;
  semitrailer?: Roadtransporttype[];
  brandname?: Brandnametype;
}


export class SunatroadtransporttypeClass implements Sunatroadtransporttype {
  licenseplateid: Licenseplateidtype;
  transportmeanstypecode?: Transportmeanstypecodetype;
  transportauthorizationcode?: Transportauthorizationcodetype;
  semitrailer?: Roadtransporttype[];
  brandname?: Brandnametype;

  constructor(data: Partial<Sunatroadtransporttype> = {}) {
    this.licenseplateid = data.licenseplateid ?? {} as Licenseplateidtype;
    this.transportmeanstypecode = data.transportmeanstypecode;
    this.transportauthorizationcode = data.transportauthorizationcode;
    this.semitrailer = data.semitrailer;
    this.brandname = data.brandname;
  }

  toJSON(): Sunatroadtransporttype {
    return {
      licenseplateid: this.licenseplateid,
      transportmeanstypecode: this.transportmeanstypecode,
      transportauthorizationcode: this.transportauthorizationcode,
      semitrailer: this.semitrailer,
      brandname: this.brandname,
    };
  }

  static fromJSON(json: Sunatroadtransporttype): SunatroadtransporttypeClass {
    return new SunatroadtransporttypeClass(json);
  }
}

export interface Sunattransportmeanstype {
  journeyid?: Journeyidtype;
  registrationnationalityid?: Registrationnationalityidtype;
  registrationnationality?: Registrationnationalitytype[];
  directioncode?: Directioncodetype;
  stowage?: Stowagetype;
  airtransport?: Airtransporttype;
  roadtransport?: Roadtransporttype;
  railtransport?: Railtransporttype;
  maritimetransport?: Maritimetransporttype;
  ownerparty?: Partytype;
  driverparty?: Driverpartytype[];
  sunatroadtransport?: Sunatroadtransporttype[];
}


export class SunattransportmeanstypeClass implements Sunattransportmeanstype {
  journeyid?: Journeyidtype;
  registrationnationalityid?: Registrationnationalityidtype;
  registrationnationality?: Registrationnationalitytype[];
  directioncode?: Directioncodetype;
  stowage?: Stowagetype;
  airtransport?: Airtransporttype;
  roadtransport?: Roadtransporttype;
  railtransport?: Railtransporttype;
  maritimetransport?: Maritimetransporttype;
  ownerparty?: Partytype;
  driverparty?: Driverpartytype[];
  sunatroadtransport?: Sunatroadtransporttype[];

  constructor(data: Partial<Sunattransportmeanstype> = {}) {
    this.journeyid = data.journeyid;
    this.registrationnationalityid = data.registrationnationalityid;
    this.registrationnationality = data.registrationnationality;
    this.directioncode = data.directioncode;
    this.stowage = data.stowage;
    this.airtransport = data.airtransport;
    this.roadtransport = data.roadtransport;
    this.railtransport = data.railtransport;
    this.maritimetransport = data.maritimetransport;
    this.ownerparty = data.ownerparty;
    this.driverparty = data.driverparty;
    this.sunatroadtransport = data.sunatroadtransport;
  }

  toJSON(): Sunattransportmeanstype {
    return {
      journeyid: this.journeyid,
      registrationnationalityid: this.registrationnationalityid,
      registrationnationality: this.registrationnationality,
      directioncode: this.directioncode,
      stowage: this.stowage,
      airtransport: this.airtransport,
      roadtransport: this.roadtransport,
      railtransport: this.railtransport,
      maritimetransport: this.maritimetransport,
      ownerparty: this.ownerparty,
      driverparty: this.driverparty,
      sunatroadtransport: this.sunatroadtransport,
    };
  }

  static fromJSON(json: Sunattransportmeanstype): SunattransportmeanstypeClass {
    return new SunattransportmeanstypeClass(json);
  }
}

export interface Sunatshipmentstagetype {
  id?: Idtype;
  shipmentstagetypecode?: Idtype;
  transportmodecode?: Transportmodecodetype;
  transportmeanstypecode?: Transportmeanstypecodetype;
  sunatcarrierparty?: Sunatcarrierpartytype;
  sunattransportmeans?: Sunattransportmeanstype;
  originaddress?: Addresstype;
  deliveryaddress?: Addresstype;
}


export class SunatshipmentstagetypeClass implements Sunatshipmentstagetype {
  id?: Idtype;
  shipmentstagetypecode?: Idtype;
  transportmodecode?: Transportmodecodetype;
  transportmeanstypecode?: Transportmeanstypecodetype;
  sunatcarrierparty?: Sunatcarrierpartytype;
  sunattransportmeans?: Sunattransportmeanstype;
  originaddress?: Addresstype;
  deliveryaddress?: Addresstype;

  constructor(data: Partial<Sunatshipmentstagetype> = {}) {
    this.id = data.id;
    this.shipmentstagetypecode = data.shipmentstagetypecode;
    this.transportmodecode = data.transportmodecode;
    this.transportmeanstypecode = data.transportmeanstypecode;
    this.sunatcarrierparty = data.sunatcarrierparty;
    this.sunattransportmeans = data.sunattransportmeans;
    this.originaddress = data.originaddress;
    this.deliveryaddress = data.deliveryaddress;
  }

  toJSON(): Sunatshipmentstagetype {
    return {
      id: this.id,
      shipmentstagetypecode: this.shipmentstagetypecode,
      transportmodecode: this.transportmodecode,
      transportmeanstypecode: this.transportmeanstypecode,
      sunatcarrierparty: this.sunatcarrierparty,
      sunattransportmeans: this.sunattransportmeans,
      originaddress: this.originaddress,
      deliveryaddress: this.deliveryaddress,
    };
  }

  static fromJSON(json: Sunatshipmentstagetype): SunatshipmentstagetypeClass {
    return new SunatshipmentstagetypeClass(json);
  }
}

export interface Sunatshipmenttype {
  grossweightmeasure?: Grossweightmeasuretype;
  deliveryaddress?: Addresstype;
  originaddress?: Addresstype;
  olddeliveryaddress?: Addresstype;
  oldoriginaddress?: Addresstype;
  sunatshipmentstage?: Sunatshipmentstagetype[];
}


export class SunatshipmenttypeClass implements Sunatshipmenttype {
  grossweightmeasure?: Grossweightmeasuretype;
  deliveryaddress?: Addresstype;
  originaddress?: Addresstype;
  olddeliveryaddress?: Addresstype;
  oldoriginaddress?: Addresstype;
  sunatshipmentstage?: Sunatshipmentstagetype[];

  constructor(data: Partial<Sunatshipmenttype> = {}) {
    this.grossweightmeasure = data.grossweightmeasure;
    this.deliveryaddress = data.deliveryaddress;
    this.originaddress = data.originaddress;
    this.olddeliveryaddress = data.olddeliveryaddress;
    this.oldoriginaddress = data.oldoriginaddress;
    this.sunatshipmentstage = data.sunatshipmentstage;
  }

  toJSON(): Sunatshipmenttype {
    return {
      grossweightmeasure: this.grossweightmeasure,
      deliveryaddress: this.deliveryaddress,
      originaddress: this.originaddress,
      olddeliveryaddress: this.olddeliveryaddress,
      oldoriginaddress: this.oldoriginaddress,
      sunatshipmentstage: this.sunatshipmentstage,
    };
  }

  static fromJSON(json: Sunatshipmenttype): SunatshipmenttypeClass {
    return new SunatshipmenttypeClass(json);
  }
}

export interface Sunatdespatchlinetype {
  id: Idtype;
  uuid?: Uuidtype;
  note?: Notetype;
  linestatuscode?: Linestatuscodetype;
  deliveredquantity?: Deliveredquantitytype;
  backorderquantity?: Backorderquantitytype;
  backorderreason?: Backorderreasontype;
  outstandingquantity?: Outstandingquantitytype;
  outstandingreason?: Outstandingreasontype;
  oversupplyquantity?: Oversupplyquantitytype;
  orderlinereference?: Orderlinereferencetype[];
  documentreference?: Documentreferencetype[];
  item: Itemtype;
  grossweightmeasure?: Grossweightmeasuretype;
  shipment?: Shipmenttype[];
}


export class SunatdespatchlinetypeClass implements Sunatdespatchlinetype {
  id: Idtype;
  uuid?: Uuidtype;
  note?: Notetype;
  linestatuscode?: Linestatuscodetype;
  deliveredquantity?: Deliveredquantitytype;
  backorderquantity?: Backorderquantitytype;
  backorderreason?: Backorderreasontype;
  outstandingquantity?: Outstandingquantitytype;
  outstandingreason?: Outstandingreasontype;
  oversupplyquantity?: Oversupplyquantitytype;
  orderlinereference?: Orderlinereferencetype[];
  documentreference?: Documentreferencetype[];
  item: Itemtype;
  grossweightmeasure?: Grossweightmeasuretype;
  shipment?: Shipmenttype[];

  constructor(data: Partial<Sunatdespatchlinetype> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.uuid = data.uuid;
    this.note = data.note;
    this.linestatuscode = data.linestatuscode;
    this.deliveredquantity = data.deliveredquantity;
    this.backorderquantity = data.backorderquantity;
    this.backorderreason = data.backorderreason;
    this.outstandingquantity = data.outstandingquantity;
    this.outstandingreason = data.outstandingreason;
    this.oversupplyquantity = data.oversupplyquantity;
    this.orderlinereference = data.orderlinereference;
    this.documentreference = data.documentreference;
    this.item = data.item ?? {} as Itemtype;
    this.grossweightmeasure = data.grossweightmeasure;
    this.shipment = data.shipment;
  }

  toJSON(): Sunatdespatchlinetype {
    return {
      id: this.id,
      uuid: this.uuid,
      note: this.note,
      linestatuscode: this.linestatuscode,
      deliveredquantity: this.deliveredquantity,
      backorderquantity: this.backorderquantity,
      backorderreason: this.backorderreason,
      outstandingquantity: this.outstandingquantity,
      outstandingreason: this.outstandingreason,
      oversupplyquantity: this.oversupplyquantity,
      orderlinereference: this.orderlinereference,
      documentreference: this.documentreference,
      item: this.item,
      grossweightmeasure: this.grossweightmeasure,
      shipment: this.shipment,
    };
  }

  static fromJSON(json: Sunatdespatchlinetype): SunatdespatchlinetypeClass {
    return new SunatdespatchlinetypeClass(json);
  }
}

export interface Deliverycarrierdatetype {
}


export class DeliverycarrierdatetypeClass implements Deliverycarrierdatetype {

  constructor(data: Partial<Deliverycarrierdatetype> = {}) {
  }

  toJSON(): Deliverycarrierdatetype {
    return {
    };
  }

  static fromJSON(json: Deliverycarrierdatetype): DeliverycarrierdatetypeClass {
    return new DeliverycarrierdatetypeClass(json);
  }
}

export interface Sunatfiscalpathtype {
  id: Idtype;
  name?: Nametype;
}


export class SunatfiscalpathtypeClass implements Sunatfiscalpathtype {
  id: Idtype;
  name?: Nametype;

  constructor(data: Partial<Sunatfiscalpathtype> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.name = data.name;
  }

  toJSON(): Sunatfiscalpathtype {
    return {
      id: this.id,
      name: this.name,
    };
  }

  static fromJSON(json: Sunatfiscalpathtype): SunatfiscalpathtypeClass {
    return new SunatfiscalpathtypeClass(json);
  }
}

export interface Sunattransactiontype {
  id: Idtype;
  softwareid?: Identifiertype;
}


export class SunattransactiontypeClass implements Sunattransactiontype {
  id: Idtype;
  softwareid?: Identifiertype;

  constructor(data: Partial<Sunattransactiontype> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.softwareid = data.softwareid;
  }

  toJSON(): Sunattransactiontype {
    return {
      id: this.id,
      softwareid: this.softwareid,
    };
  }

  static fromJSON(json: Sunattransactiontype): SunattransactiontypeClass {
    return new SunattransactiontypeClass(json);
  }
}

export interface Summarydocumentslinetype {
  lineid: Lineidtype;
  documenttypecode: Documenttypecodetype;
  id?: Idtype;
  documentserialid?: Identifiertype;
  startdocumentnumberid?: Identifiertype;
  enddocumentnumberid?: Identifiertype;
  accountingcustomerparty?: Customerpartytype;
  billingreference?: Billingreferencetype;
  sunatperceptionsummarydocumentreference?: Sunatperceptionsummarydocumentreferencetype;
  status?: Statustype;
  totalamount: Amounttype;
  billingpayment?: Paymenttype[];
  allowancecharge?: Allowancechargetype[];
  taxtotal?: Taxtotaltype[];
}


export class SummarydocumentslinetypeClass implements Summarydocumentslinetype {
  lineid: Lineidtype;
  documenttypecode: Documenttypecodetype;
  id?: Idtype;
  documentserialid?: Identifiertype;
  startdocumentnumberid?: Identifiertype;
  enddocumentnumberid?: Identifiertype;
  accountingcustomerparty?: Customerpartytype;
  billingreference?: Billingreferencetype;
  sunatperceptionsummarydocumentreference?: Sunatperceptionsummarydocumentreferencetype;
  status?: Statustype;
  totalamount: Amounttype;
  billingpayment?: Paymenttype[];
  allowancecharge?: Allowancechargetype[];
  taxtotal?: Taxtotaltype[];

  constructor(data: Partial<Summarydocumentslinetype> = {}) {
    this.lineid = data.lineid ?? {} as Lineidtype;
    this.documenttypecode = data.documenttypecode ?? {} as Documenttypecodetype;
    this.id = data.id;
    this.documentserialid = data.documentserialid;
    this.startdocumentnumberid = data.startdocumentnumberid;
    this.enddocumentnumberid = data.enddocumentnumberid;
    this.accountingcustomerparty = data.accountingcustomerparty;
    this.billingreference = data.billingreference;
    this.sunatperceptionsummarydocumentreference = data.sunatperceptionsummarydocumentreference;
    this.status = data.status;
    this.totalamount = data.totalamount ?? {} as Amounttype;
    this.billingpayment = data.billingpayment;
    this.allowancecharge = data.allowancecharge;
    this.taxtotal = data.taxtotal;
  }

  toJSON(): Summarydocumentslinetype {
    return {
      lineid: this.lineid,
      documenttypecode: this.documenttypecode,
      id: this.id,
      documentserialid: this.documentserialid,
      startdocumentnumberid: this.startdocumentnumberid,
      enddocumentnumberid: this.enddocumentnumberid,
      accountingcustomerparty: this.accountingcustomerparty,
      billingreference: this.billingreference,
      sunatperceptionsummarydocumentreference: this.sunatperceptionsummarydocumentreference,
      status: this.status,
      totalamount: this.totalamount,
      billingpayment: this.billingpayment,
      allowancecharge: this.allowancecharge,
      taxtotal: this.taxtotal,
    };
  }

  static fromJSON(json: Summarydocumentslinetype): SummarydocumentslinetypeClass {
    return new SummarydocumentslinetypeClass(json);
  }
}

export interface Voideddocumentslinetype {
  lineid: Lineidtype;
  documenttypecode: Documenttypecodetype;
  documentserialid: Identifiertype;
  documentnumberid: Identifiertype;
  voidreasondescription: Texttype;
}


export class VoideddocumentslinetypeClass implements Voideddocumentslinetype {
  lineid: Lineidtype;
  documenttypecode: Documenttypecodetype;
  documentserialid: Identifiertype;
  documentnumberid: Identifiertype;
  voidreasondescription: Texttype;

  constructor(data: Partial<Voideddocumentslinetype> = {}) {
    this.lineid = data.lineid ?? {} as Lineidtype;
    this.documenttypecode = data.documenttypecode ?? {} as Documenttypecodetype;
    this.documentserialid = data.documentserialid ?? {} as Identifiertype;
    this.documentnumberid = data.documentnumberid ?? {} as Identifiertype;
    this.voidreasondescription = data.voidreasondescription ?? {} as Texttype;
  }

  toJSON(): Voideddocumentslinetype {
    return {
      lineid: this.lineid,
      documenttypecode: this.documenttypecode,
      documentserialid: this.documentserialid,
      documentnumberid: this.documentnumberid,
      voidreasondescription: this.voidreasondescription,
    };
  }

  static fromJSON(json: Voideddocumentslinetype): VoideddocumentslinetypeClass {
    return new VoideddocumentslinetypeClass(json);
  }
}

export interface Additionalinformationtype {
  additionalmonetarytotal?: Additionalmonetarytotaltype[];
  additionalproperty?: Additionalpropertytype[];
  sunattransaction?: Sunattransactiontype;
  sunatembededdespatchadvice?: Sunatembededdespatchadvicetype;
  sunatdeductions?: Sunatdeductionstype;
  sunatcosts?: Sunatcoststype;
}


export class AdditionalinformationtypeClass implements Additionalinformationtype {
  additionalmonetarytotal?: Additionalmonetarytotaltype[];
  additionalproperty?: Additionalpropertytype[];
  sunattransaction?: Sunattransactiontype;
  sunatembededdespatchadvice?: Sunatembededdespatchadvicetype;
  sunatdeductions?: Sunatdeductionstype;
  sunatcosts?: Sunatcoststype;

  constructor(data: Partial<Additionalinformationtype> = {}) {
    this.additionalmonetarytotal = data.additionalmonetarytotal;
    this.additionalproperty = data.additionalproperty;
    this.sunattransaction = data.sunattransaction;
    this.sunatembededdespatchadvice = data.sunatembededdespatchadvice;
    this.sunatdeductions = data.sunatdeductions;
    this.sunatcosts = data.sunatcosts;
  }

  toJSON(): Additionalinformationtype {
    return {
      additionalmonetarytotal: this.additionalmonetarytotal,
      additionalproperty: this.additionalproperty,
      sunattransaction: this.sunattransaction,
      sunatembededdespatchadvice: this.sunatembededdespatchadvice,
      sunatdeductions: this.sunatdeductions,
      sunatcosts: this.sunatcosts,
    };
  }

  static fromJSON(json: Additionalinformationtype): AdditionalinformationtypeClass {
    return new AdditionalinformationtypeClass(json);
  }
}

export interface Additionalmonetarytotaltype {
  id: Idtype;
  name?: Nametype;
  referenceamount?: Amounttype;
  payableamount: Payableamounttype;
  percent?: Percenttype;
  totalamount?: Amounttype;
}


export class AdditionalmonetarytotaltypeClass implements Additionalmonetarytotaltype {
  id: Idtype;
  name?: Nametype;
  referenceamount?: Amounttype;
  payableamount: Payableamounttype;
  percent?: Percenttype;
  totalamount?: Amounttype;

  constructor(data: Partial<Additionalmonetarytotaltype> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.name = data.name;
    this.referenceamount = data.referenceamount;
    this.payableamount = data.payableamount ?? {} as Payableamounttype;
    this.percent = data.percent;
    this.totalamount = data.totalamount;
  }

  toJSON(): Additionalmonetarytotaltype {
    return {
      id: this.id,
      name: this.name,
      referenceamount: this.referenceamount,
      payableamount: this.payableamount,
      percent: this.percent,
      totalamount: this.totalamount,
    };
  }

  static fromJSON(json: Additionalmonetarytotaltype): AdditionalmonetarytotaltypeClass {
    return new AdditionalmonetarytotaltypeClass(json);
  }
}

export interface Additionalpropertytype {
  id: Idtype;
  name?: Nametype;
  value: Valuetype;
}


export class AdditionalpropertytypeClass implements Additionalpropertytype {
  id: Idtype;
  name?: Nametype;
  value: Valuetype;

  constructor(data: Partial<Additionalpropertytype> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.name = data.name;
    this.value = data.value ?? {} as Valuetype;
  }

  toJSON(): Additionalpropertytype {
    return {
      id: this.id,
      name: this.name,
      value: this.value,
    };
  }

  static fromJSON(json: Additionalpropertytype): AdditionalpropertytypeClass {
    return new AdditionalpropertytypeClass(json);
  }
}

export interface Sunatperceptionsummarydocumentreferencetype {
  sunatperceptionsystemcode: Idtype;
  sunatperceptionpercent: Percenttype;
  totalinvoiceamount: Totalinvoiceamounttype;
  sunattotalcashed: Amounttype;
  taxableamount: Taxableamounttype;
}


export class SunatperceptionsummarydocumentreferencetypeClass implements Sunatperceptionsummarydocumentreferencetype {
  sunatperceptionsystemcode: Idtype;
  sunatperceptionpercent: Percenttype;
  totalinvoiceamount: Totalinvoiceamounttype;
  sunattotalcashed: Amounttype;
  taxableamount: Taxableamounttype;

  constructor(data: Partial<Sunatperceptionsummarydocumentreferencetype> = {}) {
    this.sunatperceptionsystemcode = data.sunatperceptionsystemcode ?? {} as Idtype;
    this.sunatperceptionpercent = data.sunatperceptionpercent ?? {} as Percenttype;
    this.totalinvoiceamount = data.totalinvoiceamount ?? {} as Totalinvoiceamounttype;
    this.sunattotalcashed = data.sunattotalcashed ?? {} as Amounttype;
    this.taxableamount = data.taxableamount ?? {} as Taxableamounttype;
  }

  toJSON(): Sunatperceptionsummarydocumentreferencetype {
    return {
      sunatperceptionsystemcode: this.sunatperceptionsystemcode,
      sunatperceptionpercent: this.sunatperceptionpercent,
      totalinvoiceamount: this.totalinvoiceamount,
      sunattotalcashed: this.sunattotalcashed,
      taxableamount: this.taxableamount,
    };
  }

  static fromJSON(json: Sunatperceptionsummarydocumentreferencetype): SunatperceptionsummarydocumentreferencetypeClass {
    return new SunatperceptionsummarydocumentreferencetypeClass(json);
  }
}

export interface Sunatdeductionstype {
  sunatreferencevalue?: Sunatreferencevaluetype;
  sunataquaticresources?: Sunataquaticresourcestype[];
  sunatgoldtrading?: Sunatgoldtradingtype[];
}


export class SunatdeductionstypeClass implements Sunatdeductionstype {
  sunatreferencevalue?: Sunatreferencevaluetype;
  sunataquaticresources?: Sunataquaticresourcestype[];
  sunatgoldtrading?: Sunatgoldtradingtype[];

  constructor(data: Partial<Sunatdeductionstype> = {}) {
    this.sunatreferencevalue = data.sunatreferencevalue;
    this.sunataquaticresources = data.sunataquaticresources;
    this.sunatgoldtrading = data.sunatgoldtrading;
  }

  toJSON(): Sunatdeductionstype {
    return {
      sunatreferencevalue: this.sunatreferencevalue,
      sunataquaticresources: this.sunataquaticresources,
      sunatgoldtrading: this.sunatgoldtrading,
    };
  }

  static fromJSON(json: Sunatdeductionstype): SunatdeductionstypeClass {
    return new SunatdeductionstypeClass(json);
  }
}

export interface Sunataquaticresourcestype {
  description?: Descriptiontype;
  streetname?: Streetnametype;
  deliverydate?: Deliverydatetype;
  maritimetransport?: Maritimetransporttype;
}


export class SunataquaticresourcestypeClass implements Sunataquaticresourcestype {
  description?: Descriptiontype;
  streetname?: Streetnametype;
  deliverydate?: Deliverydatetype;
  maritimetransport?: Maritimetransporttype;

  constructor(data: Partial<Sunataquaticresourcestype> = {}) {
    this.description = data.description;
    this.streetname = data.streetname;
    this.deliverydate = data.deliverydate;
    this.maritimetransport = data.maritimetransport;
  }

  toJSON(): Sunataquaticresourcestype {
    return {
      description: this.description,
      streetname: this.streetname,
      deliverydate: this.deliverydate,
      maritimetransport: this.maritimetransport,
    };
  }

  static fromJSON(json: Sunataquaticresourcestype): SunataquaticresourcestypeClass {
    return new SunataquaticresourcestypeClass(json);
  }
}

export interface Sunatgoldtradingtype {
  indicator?: Indicatortype;
  percent?: Percenttype;
  descriptioncode?: Descriptioncodetype;
}


export class SunatgoldtradingtypeClass implements Sunatgoldtradingtype {
  indicator?: Indicatortype;
  percent?: Percenttype;
  descriptioncode?: Descriptioncodetype;

  constructor(data: Partial<Sunatgoldtradingtype> = {}) {
    this.indicator = data.indicator;
    this.percent = data.percent;
    this.descriptioncode = data.descriptioncode;
  }

  toJSON(): Sunatgoldtradingtype {
    return {
      indicator: this.indicator,
      percent: this.percent,
      descriptioncode: this.descriptioncode,
    };
  }

  static fromJSON(json: Sunatgoldtradingtype): SunatgoldtradingtypeClass {
    return new SunatgoldtradingtypeClass(json);
  }
}

export interface Sunatreferencevaluetype {
  amount?: Amounttype;
  sunatvaluetravel?: Sunatvaluetraveltype[];
}


export class SunatreferencevaluetypeClass implements Sunatreferencevaluetype {
  amount?: Amounttype;
  sunatvaluetravel?: Sunatvaluetraveltype[];

  constructor(data: Partial<Sunatreferencevaluetype> = {}) {
    this.amount = data.amount;
    this.sunatvaluetravel = data.sunatvaluetravel;
  }

  toJSON(): Sunatreferencevaluetype {
    return {
      amount: this.amount,
      sunatvaluetravel: this.sunatvaluetravel,
    };
  }

  static fromJSON(json: Sunatreferencevaluetype): SunatreferencevaluetypeClass {
    return new SunatreferencevaluetypeClass(json);
  }
}

export interface Sunatvaluetraveltype {
  amount?: Amounttype;
  returnabilityindicator?: Returnabilityindicatortype;
  originaddress?: Addresstype;
  deliveryaddress?: Addresstype;
  sunatvaluevehicle?: Sunatvaluevehicletype[];
}


export class SunatvaluetraveltypeClass implements Sunatvaluetraveltype {
  amount?: Amounttype;
  returnabilityindicator?: Returnabilityindicatortype;
  originaddress?: Addresstype;
  deliveryaddress?: Addresstype;
  sunatvaluevehicle?: Sunatvaluevehicletype[];

  constructor(data: Partial<Sunatvaluetraveltype> = {}) {
    this.amount = data.amount;
    this.returnabilityindicator = data.returnabilityindicator;
    this.originaddress = data.originaddress;
    this.deliveryaddress = data.deliveryaddress;
    this.sunatvaluevehicle = data.sunatvaluevehicle;
  }

  toJSON(): Sunatvaluetraveltype {
    return {
      amount: this.amount,
      returnabilityindicator: this.returnabilityindicator,
      originaddress: this.originaddress,
      deliveryaddress: this.deliveryaddress,
      sunatvaluevehicle: this.sunatvaluevehicle,
    };
  }

  static fromJSON(json: Sunatvaluetraveltype): SunatvaluetraveltypeClass {
    return new SunatvaluetraveltypeClass(json);
  }
}

export interface Sunatvaluevehicletype {
  quantity?: Quantitytype;
  amount?: Amounttype;
  sunattransport?: Sunattransporttype[];
}


export class SunatvaluevehicletypeClass implements Sunatvaluevehicletype {
  quantity?: Quantitytype;
  amount?: Amounttype;
  sunattransport?: Sunattransporttype[];

  constructor(data: Partial<Sunatvaluevehicletype> = {}) {
    this.quantity = data.quantity;
    this.amount = data.amount;
    this.sunattransport = data.sunattransport;
  }

  toJSON(): Sunatvaluevehicletype {
    return {
      quantity: this.quantity,
      amount: this.amount,
      sunattransport: this.sunattransport,
    };
  }

  static fromJSON(json: Sunatvaluevehicletype): SunatvaluevehicletypeClass {
    return new SunatvaluevehicletypeClass(json);
  }
}

export interface Sunattransporttype {
  transportmeanstypecode?: Transportmeanstypecodetype;
  quantity?: Quantitytype;
  amount?: Amounttype;
}


export class SunattransporttypeClass implements Sunattransporttype {
  transportmeanstypecode?: Transportmeanstypecodetype;
  quantity?: Quantitytype;
  amount?: Amounttype;

  constructor(data: Partial<Sunattransporttype> = {}) {
    this.transportmeanstypecode = data.transportmeanstypecode;
    this.quantity = data.quantity;
    this.amount = data.amount;
  }

  toJSON(): Sunattransporttype {
    return {
      transportmeanstypecode: this.transportmeanstypecode,
      quantity: this.quantity,
      amount: this.amount,
    };
  }

  static fromJSON(json: Sunattransporttype): SunattransporttypeClass {
    return new SunattransporttypeClass(json);
  }
}

export interface Sunatcoststype {
  roadtransport?: Roadtransporttype[];
}


export class SunatcoststypeClass implements Sunatcoststype {
  roadtransport?: Roadtransporttype[];

  constructor(data: Partial<Sunatcoststype> = {}) {
    this.roadtransport = data.roadtransport;
  }

  toJSON(): Sunatcoststype {
    return {
      roadtransport: this.roadtransport,
    };
  }

  static fromJSON(json: Sunatcoststype): SunatcoststypeClass {
    return new SunatcoststypeClass(json);
  }
}

export interface Sunatperceptiondocumentreferencetype {
  id: Idtype;
  issuedate: Issuedatetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payment?: Paymenttype;
  sunatperceptioninformation?: Sunatperceptioninformationtype;
}


export class SunatperceptiondocumentreferencetypeClass implements Sunatperceptiondocumentreferencetype {
  id: Idtype;
  issuedate: Issuedatetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payment?: Paymenttype;
  sunatperceptioninformation?: Sunatperceptioninformationtype;

  constructor(data: Partial<Sunatperceptiondocumentreferencetype> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.totalinvoiceamount = data.totalinvoiceamount ?? {} as Totalinvoiceamounttype;
    this.payment = data.payment;
    this.sunatperceptioninformation = data.sunatperceptioninformation;
  }

  toJSON(): Sunatperceptiondocumentreferencetype {
    return {
      id: this.id,
      issuedate: this.issuedate,
      totalinvoiceamount: this.totalinvoiceamount,
      payment: this.payment,
      sunatperceptioninformation: this.sunatperceptioninformation,
    };
  }

  static fromJSON(json: Sunatperceptiondocumentreferencetype): SunatperceptiondocumentreferencetypeClass {
    return new SunatperceptiondocumentreferencetypeClass(json);
  }
}

export interface Sunatperceptioninformationtype {
  sunatperceptionamount: Amounttype;
  sunatperceptiondate: Sunatperceptiondatetype;
  sunatnettotalcashed: Amounttype;
  exchangerate?: Exchangeratetype;
}


export class SunatperceptioninformationtypeClass implements Sunatperceptioninformationtype {
  sunatperceptionamount: Amounttype;
  sunatperceptiondate: Sunatperceptiondatetype;
  sunatnettotalcashed: Amounttype;
  exchangerate?: Exchangeratetype;

  constructor(data: Partial<Sunatperceptioninformationtype> = {}) {
    this.sunatperceptionamount = data.sunatperceptionamount ?? {} as Amounttype;
    this.sunatperceptiondate = data.sunatperceptiondate ?? {} as Sunatperceptiondatetype;
    this.sunatnettotalcashed = data.sunatnettotalcashed ?? {} as Amounttype;
    this.exchangerate = data.exchangerate;
  }

  toJSON(): Sunatperceptioninformationtype {
    return {
      sunatperceptionamount: this.sunatperceptionamount,
      sunatperceptiondate: this.sunatperceptiondate,
      sunatnettotalcashed: this.sunatnettotalcashed,
      exchangerate: this.exchangerate,
    };
  }

  static fromJSON(json: Sunatperceptioninformationtype): SunatperceptioninformationtypeClass {
    return new SunatperceptioninformationtypeClass(json);
  }
}

export interface Sunatperceptiondatetype {
}


export class SunatperceptiondatetypeClass implements Sunatperceptiondatetype {

  constructor(data: Partial<Sunatperceptiondatetype> = {}) {
  }

  toJSON(): Sunatperceptiondatetype {
    return {
    };
  }

  static fromJSON(json: Sunatperceptiondatetype): SunatperceptiondatetypeClass {
    return new SunatperceptiondatetypeClass(json);
  }
}

export interface Sunatretentiondocumentreferencetype {
  id: Idtype;
  issuedate: Issuedatetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payment?: Paymenttype;
  sunatretentioninformation?: Sunatretentioninformationtype;
}


export class SunatretentiondocumentreferencetypeClass implements Sunatretentiondocumentreferencetype {
  id: Idtype;
  issuedate: Issuedatetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payment?: Paymenttype;
  sunatretentioninformation?: Sunatretentioninformationtype;

  constructor(data: Partial<Sunatretentiondocumentreferencetype> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.totalinvoiceamount = data.totalinvoiceamount ?? {} as Totalinvoiceamounttype;
    this.payment = data.payment;
    this.sunatretentioninformation = data.sunatretentioninformation;
  }

  toJSON(): Sunatretentiondocumentreferencetype {
    return {
      id: this.id,
      issuedate: this.issuedate,
      totalinvoiceamount: this.totalinvoiceamount,
      payment: this.payment,
      sunatretentioninformation: this.sunatretentioninformation,
    };
  }

  static fromJSON(json: Sunatretentiondocumentreferencetype): SunatretentiondocumentreferencetypeClass {
    return new SunatretentiondocumentreferencetypeClass(json);
  }
}

export interface Sunatretentioninformationtype {
  sunatretentionamount: Amounttype;
  sunatretentiondate: Sunatretentiondatetype;
  sunatnettotalpaid: Amounttype;
  exchangerate?: Exchangeratetype;
}


export class SunatretentioninformationtypeClass implements Sunatretentioninformationtype {
  sunatretentionamount: Amounttype;
  sunatretentiondate: Sunatretentiondatetype;
  sunatnettotalpaid: Amounttype;
  exchangerate?: Exchangeratetype;

  constructor(data: Partial<Sunatretentioninformationtype> = {}) {
    this.sunatretentionamount = data.sunatretentionamount ?? {} as Amounttype;
    this.sunatretentiondate = data.sunatretentiondate ?? {} as Sunatretentiondatetype;
    this.sunatnettotalpaid = data.sunatnettotalpaid ?? {} as Amounttype;
    this.exchangerate = data.exchangerate;
  }

  toJSON(): Sunatretentioninformationtype {
    return {
      sunatretentionamount: this.sunatretentionamount,
      sunatretentiondate: this.sunatretentiondate,
      sunatnettotalpaid: this.sunatnettotalpaid,
      exchangerate: this.exchangerate,
    };
  }

  static fromJSON(json: Sunatretentioninformationtype): SunatretentioninformationtypeClass {
    return new SunatretentioninformationtypeClass(json);
  }
}

export interface Sunatretentiondatetype {
}


export class SunatretentiondatetypeClass implements Sunatretentiondatetype {

  constructor(data: Partial<Sunatretentiondatetype> = {}) {
  }

  toJSON(): Sunatretentiondatetype {
    return {
    };
  }

  static fromJSON(json: Sunatretentiondatetype): SunatretentiondatetypeClass {
    return new SunatretentiondatetypeClass(json);
  }
}

export interface Summarydocumentsline {
  lineid: Lineidtype;
  documenttypecode: Documenttypecodetype;
  id?: Idtype;
  documentserialid?: Identifiertype;
  startdocumentnumberid?: Identifiertype;
  enddocumentnumberid?: Identifiertype;
  accountingcustomerparty?: Customerpartytype;
  billingreference?: Billingreferencetype;
  sunatperceptionsummarydocumentreference?: Sunatperceptionsummarydocumentreferencetype;
  status?: Statustype;
  totalamount: Amounttype;
  billingpayment?: Paymenttype[];
  allowancecharge?: Allowancechargetype[];
  taxtotal?: Taxtotaltype[];
}


export class SummarydocumentslineClass implements Summarydocumentsline {
  lineid: Lineidtype;
  documenttypecode: Documenttypecodetype;
  id?: Idtype;
  documentserialid?: Identifiertype;
  startdocumentnumberid?: Identifiertype;
  enddocumentnumberid?: Identifiertype;
  accountingcustomerparty?: Customerpartytype;
  billingreference?: Billingreferencetype;
  sunatperceptionsummarydocumentreference?: Sunatperceptionsummarydocumentreferencetype;
  status?: Statustype;
  totalamount: Amounttype;
  billingpayment?: Paymenttype[];
  allowancecharge?: Allowancechargetype[];
  taxtotal?: Taxtotaltype[];

  constructor(data: Partial<Summarydocumentsline> = {}) {
    this.lineid = data.lineid ?? {} as Lineidtype;
    this.documenttypecode = data.documenttypecode ?? {} as Documenttypecodetype;
    this.id = data.id;
    this.documentserialid = data.documentserialid;
    this.startdocumentnumberid = data.startdocumentnumberid;
    this.enddocumentnumberid = data.enddocumentnumberid;
    this.accountingcustomerparty = data.accountingcustomerparty;
    this.billingreference = data.billingreference;
    this.sunatperceptionsummarydocumentreference = data.sunatperceptionsummarydocumentreference;
    this.status = data.status;
    this.totalamount = data.totalamount ?? {} as Amounttype;
    this.billingpayment = data.billingpayment;
    this.allowancecharge = data.allowancecharge;
    this.taxtotal = data.taxtotal;
  }

  toJSON(): Summarydocumentsline {
    return {
      lineid: this.lineid,
      documenttypecode: this.documenttypecode,
      id: this.id,
      documentserialid: this.documentserialid,
      startdocumentnumberid: this.startdocumentnumberid,
      enddocumentnumberid: this.enddocumentnumberid,
      accountingcustomerparty: this.accountingcustomerparty,
      billingreference: this.billingreference,
      sunatperceptionsummarydocumentreference: this.sunatperceptionsummarydocumentreference,
      status: this.status,
      totalamount: this.totalamount,
      billingpayment: this.billingpayment,
      allowancecharge: this.allowancecharge,
      taxtotal: this.taxtotal,
    };
  }

  static fromJSON(json: Summarydocumentsline): SummarydocumentslineClass {
    return new SummarydocumentslineClass(json);
  }
}

export interface Voideddocumentsline {
  lineid: Lineidtype;
  documenttypecode: Documenttypecodetype;
  documentserialid: Identifiertype;
  documentnumberid: Identifiertype;
  voidreasondescription: Texttype;
}


export class VoideddocumentslineClass implements Voideddocumentsline {
  lineid: Lineidtype;
  documenttypecode: Documenttypecodetype;
  documentserialid: Identifiertype;
  documentnumberid: Identifiertype;
  voidreasondescription: Texttype;

  constructor(data: Partial<Voideddocumentsline> = {}) {
    this.lineid = data.lineid ?? {} as Lineidtype;
    this.documenttypecode = data.documenttypecode ?? {} as Documenttypecodetype;
    this.documentserialid = data.documentserialid ?? {} as Identifiertype;
    this.documentnumberid = data.documentnumberid ?? {} as Identifiertype;
    this.voidreasondescription = data.voidreasondescription ?? {} as Texttype;
  }

  toJSON(): Voideddocumentsline {
    return {
      lineid: this.lineid,
      documenttypecode: this.documenttypecode,
      documentserialid: this.documentserialid,
      documentnumberid: this.documentnumberid,
      voidreasondescription: this.voidreasondescription,
    };
  }

  static fromJSON(json: Voideddocumentsline): VoideddocumentslineClass {
    return new VoideddocumentslineClass(json);
  }
}

export interface Documentserialid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class DocumentserialidClass implements Documentserialid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Documentserialid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Documentserialid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Documentserialid): DocumentserialidClass {
    return new DocumentserialidClass(json);
  }
}

export interface Documentnumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class DocumentnumberidClass implements Documentnumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Documentnumberid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Documentnumberid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Documentnumberid): DocumentnumberidClass {
    return new DocumentnumberidClass(json);
  }
}

export interface Voidreasondescription {
  languageid?: any;
}


export class VoidreasondescriptionClass implements Voidreasondescription {
  languageid?: any;

  constructor(data: Partial<Voidreasondescription> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Voidreasondescription {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Voidreasondescription): VoidreasondescriptionClass {
    return new VoidreasondescriptionClass(json);
  }
}

export interface Startdocumentnumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class StartdocumentnumberidClass implements Startdocumentnumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Startdocumentnumberid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Startdocumentnumberid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Startdocumentnumberid): StartdocumentnumberidClass {
    return new StartdocumentnumberidClass(json);
  }
}

export interface Enddocumentnumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class EnddocumentnumberidClass implements Enddocumentnumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Enddocumentnumberid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Enddocumentnumberid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Enddocumentnumberid): EnddocumentnumberidClass {
    return new EnddocumentnumberidClass(json);
  }
}

export interface Periodid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class PeriodidClass implements Periodid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Periodid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Periodid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Periodid): PeriodidClass {
    return new PeriodidClass(json);
  }
}

export interface Softwareid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SoftwareidClass implements Softwareid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Softwareid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Softwareid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Softwareid): SoftwareidClass {
    return new SoftwareidClass(json);
  }
}

export interface Billingpayment {
  id?: Idtype;
  paidamount?: Paidamounttype;
  receiveddate?: Receiveddatetype;
  paiddate?: Paiddatetype;
  paidtime?: Paidtimetype;
  instructionid?: Instructionidtype;
}


export class BillingpaymentClass implements Billingpayment {
  id?: Idtype;
  paidamount?: Paidamounttype;
  receiveddate?: Receiveddatetype;
  paiddate?: Paiddatetype;
  paidtime?: Paidtimetype;
  instructionid?: Instructionidtype;

  constructor(data: Partial<Billingpayment> = {}) {
    this.id = data.id;
    this.paidamount = data.paidamount;
    this.receiveddate = data.receiveddate;
    this.paiddate = data.paiddate;
    this.paidtime = data.paidtime;
    this.instructionid = data.instructionid;
  }

  toJSON(): Billingpayment {
    return {
      id: this.id,
      paidamount: this.paidamount,
      receiveddate: this.receiveddate,
      paiddate: this.paiddate,
      paidtime: this.paidtime,
      instructionid: this.instructionid,
    };
  }

  static fromJSON(json: Billingpayment): BillingpaymentClass {
    return new BillingpaymentClass(json);
  }
}

export interface Additionalinformation {
  additionalmonetarytotal?: Additionalmonetarytotaltype[];
  additionalproperty?: Additionalpropertytype[];
  sunattransaction?: Sunattransactiontype;
  sunatembededdespatchadvice?: Sunatembededdespatchadvicetype;
  sunatdeductions?: Sunatdeductionstype;
  sunatcosts?: Sunatcoststype;
}


export class AdditionalinformationClass implements Additionalinformation {
  additionalmonetarytotal?: Additionalmonetarytotaltype[];
  additionalproperty?: Additionalpropertytype[];
  sunattransaction?: Sunattransactiontype;
  sunatembededdespatchadvice?: Sunatembededdespatchadvicetype;
  sunatdeductions?: Sunatdeductionstype;
  sunatcosts?: Sunatcoststype;

  constructor(data: Partial<Additionalinformation> = {}) {
    this.additionalmonetarytotal = data.additionalmonetarytotal;
    this.additionalproperty = data.additionalproperty;
    this.sunattransaction = data.sunattransaction;
    this.sunatembededdespatchadvice = data.sunatembededdespatchadvice;
    this.sunatdeductions = data.sunatdeductions;
    this.sunatcosts = data.sunatcosts;
  }

  toJSON(): Additionalinformation {
    return {
      additionalmonetarytotal: this.additionalmonetarytotal,
      additionalproperty: this.additionalproperty,
      sunattransaction: this.sunattransaction,
      sunatembededdespatchadvice: this.sunatembededdespatchadvice,
      sunatdeductions: this.sunatdeductions,
      sunatcosts: this.sunatcosts,
    };
  }

  static fromJSON(json: Additionalinformation): AdditionalinformationClass {
    return new AdditionalinformationClass(json);
  }
}

export interface Additionalmonetarytotal {
  id: Idtype;
  name?: Nametype;
  referenceamount?: Amounttype;
  payableamount: Payableamounttype;
  percent?: Percenttype;
  totalamount?: Amounttype;
}


export class AdditionalmonetarytotalClass implements Additionalmonetarytotal {
  id: Idtype;
  name?: Nametype;
  referenceamount?: Amounttype;
  payableamount: Payableamounttype;
  percent?: Percenttype;
  totalamount?: Amounttype;

  constructor(data: Partial<Additionalmonetarytotal> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.name = data.name;
    this.referenceamount = data.referenceamount;
    this.payableamount = data.payableamount ?? {} as Payableamounttype;
    this.percent = data.percent;
    this.totalamount = data.totalamount;
  }

  toJSON(): Additionalmonetarytotal {
    return {
      id: this.id,
      name: this.name,
      referenceamount: this.referenceamount,
      payableamount: this.payableamount,
      percent: this.percent,
      totalamount: this.totalamount,
    };
  }

  static fromJSON(json: Additionalmonetarytotal): AdditionalmonetarytotalClass {
    return new AdditionalmonetarytotalClass(json);
  }
}

export interface Additionalproperty {
  id: Idtype;
  name?: Nametype;
  value: Valuetype;
}


export class AdditionalpropertyClass implements Additionalproperty {
  id: Idtype;
  name?: Nametype;
  value: Valuetype;

  constructor(data: Partial<Additionalproperty> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.name = data.name;
    this.value = data.value ?? {} as Valuetype;
  }

  toJSON(): Additionalproperty {
    return {
      id: this.id,
      name: this.name,
      value: this.value,
    };
  }

  static fromJSON(json: Additionalproperty): AdditionalpropertyClass {
    return new AdditionalpropertyClass(json);
  }
}

export interface Referenceamount {
  currencyid: any;
}


export class ReferenceamountClass implements Referenceamount {
  currencyid: any;

  constructor(data: Partial<Referenceamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Referenceamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Referenceamount): ReferenceamountClass {
    return new ReferenceamountClass(json);
  }
}

export interface Totalamount {
  currencyid: any;
}


export class TotalamountClass implements Totalamount {
  currencyid: any;

  constructor(data: Partial<Totalamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Totalamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Totalamount): TotalamountClass {
    return new TotalamountClass(json);
  }
}

export interface Sunattransaction {
  id: Idtype;
  softwareid?: Identifiertype;
}


export class SunattransactionClass implements Sunattransaction {
  id: Idtype;
  softwareid?: Identifiertype;

  constructor(data: Partial<Sunattransaction> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.softwareid = data.softwareid;
  }

  toJSON(): Sunattransaction {
    return {
      id: this.id,
      softwareid: this.softwareid,
    };
  }

  static fromJSON(json: Sunattransaction): SunattransactionClass {
    return new SunattransactionClass(json);
  }
}

export interface Sunatembededdespatchadvice {
  deliveryaddress?: Addresstype;
  originaddress?: Addresstype;
  sunatcarrierparty?: Sunatcarrierpartytype;
  driverparty?: Driverpartytype[];
  sunatroadtransport?: Sunatroadtransporttype[];
  transportmodecode?: Transportmodecodetype;
  grossweightmeasure?: Grossweightmeasuretype;
  orderreference?: Orderreferencetype;
  deliverycustomerparty?: Customerpartytype;
  shipment?: Shipmenttype;
  markattentionindicator?: Markattentionindicatortype;
}


export class SunatembededdespatchadviceClass implements Sunatembededdespatchadvice {
  deliveryaddress?: Addresstype;
  originaddress?: Addresstype;
  sunatcarrierparty?: Sunatcarrierpartytype;
  driverparty?: Driverpartytype[];
  sunatroadtransport?: Sunatroadtransporttype[];
  transportmodecode?: Transportmodecodetype;
  grossweightmeasure?: Grossweightmeasuretype;
  orderreference?: Orderreferencetype;
  deliverycustomerparty?: Customerpartytype;
  shipment?: Shipmenttype;
  markattentionindicator?: Markattentionindicatortype;

  constructor(data: Partial<Sunatembededdespatchadvice> = {}) {
    this.deliveryaddress = data.deliveryaddress;
    this.originaddress = data.originaddress;
    this.sunatcarrierparty = data.sunatcarrierparty;
    this.driverparty = data.driverparty;
    this.sunatroadtransport = data.sunatroadtransport;
    this.transportmodecode = data.transportmodecode;
    this.grossweightmeasure = data.grossweightmeasure;
    this.orderreference = data.orderreference;
    this.deliverycustomerparty = data.deliverycustomerparty;
    this.shipment = data.shipment;
    this.markattentionindicator = data.markattentionindicator;
  }

  toJSON(): Sunatembededdespatchadvice {
    return {
      deliveryaddress: this.deliveryaddress,
      originaddress: this.originaddress,
      sunatcarrierparty: this.sunatcarrierparty,
      driverparty: this.driverparty,
      sunatroadtransport: this.sunatroadtransport,
      transportmodecode: this.transportmodecode,
      grossweightmeasure: this.grossweightmeasure,
      orderreference: this.orderreference,
      deliverycustomerparty: this.deliverycustomerparty,
      shipment: this.shipment,
      markattentionindicator: this.markattentionindicator,
    };
  }

  static fromJSON(json: Sunatembededdespatchadvice): SunatembededdespatchadviceClass {
    return new SunatembededdespatchadviceClass(json);
  }
}

export interface Sunatshipment {
  grossweightmeasure?: Grossweightmeasuretype;
  deliveryaddress?: Addresstype;
  originaddress?: Addresstype;
  olddeliveryaddress?: Addresstype;
  oldoriginaddress?: Addresstype;
  sunatshipmentstage?: Sunatshipmentstagetype[];
}


export class SunatshipmentClass implements Sunatshipment {
  grossweightmeasure?: Grossweightmeasuretype;
  deliveryaddress?: Addresstype;
  originaddress?: Addresstype;
  olddeliveryaddress?: Addresstype;
  oldoriginaddress?: Addresstype;
  sunatshipmentstage?: Sunatshipmentstagetype[];

  constructor(data: Partial<Sunatshipment> = {}) {
    this.grossweightmeasure = data.grossweightmeasure;
    this.deliveryaddress = data.deliveryaddress;
    this.originaddress = data.originaddress;
    this.olddeliveryaddress = data.olddeliveryaddress;
    this.oldoriginaddress = data.oldoriginaddress;
    this.sunatshipmentstage = data.sunatshipmentstage;
  }

  toJSON(): Sunatshipment {
    return {
      grossweightmeasure: this.grossweightmeasure,
      deliveryaddress: this.deliveryaddress,
      originaddress: this.originaddress,
      olddeliveryaddress: this.olddeliveryaddress,
      oldoriginaddress: this.oldoriginaddress,
      sunatshipmentstage: this.sunatshipmentstage,
    };
  }

  static fromJSON(json: Sunatshipment): SunatshipmentClass {
    return new SunatshipmentClass(json);
  }
}

export interface Sunatshipmentstage {
  id?: Idtype;
  shipmentstagetypecode?: Idtype;
  transportmodecode?: Transportmodecodetype;
  transportmeanstypecode?: Transportmeanstypecodetype;
  sunatcarrierparty?: Sunatcarrierpartytype;
  sunattransportmeans?: Sunattransportmeanstype;
  originaddress?: Addresstype;
  deliveryaddress?: Addresstype;
}


export class SunatshipmentstageClass implements Sunatshipmentstage {
  id?: Idtype;
  shipmentstagetypecode?: Idtype;
  transportmodecode?: Transportmodecodetype;
  transportmeanstypecode?: Transportmeanstypecodetype;
  sunatcarrierparty?: Sunatcarrierpartytype;
  sunattransportmeans?: Sunattransportmeanstype;
  originaddress?: Addresstype;
  deliveryaddress?: Addresstype;

  constructor(data: Partial<Sunatshipmentstage> = {}) {
    this.id = data.id;
    this.shipmentstagetypecode = data.shipmentstagetypecode;
    this.transportmodecode = data.transportmodecode;
    this.transportmeanstypecode = data.transportmeanstypecode;
    this.sunatcarrierparty = data.sunatcarrierparty;
    this.sunattransportmeans = data.sunattransportmeans;
    this.originaddress = data.originaddress;
    this.deliveryaddress = data.deliveryaddress;
  }

  toJSON(): Sunatshipmentstage {
    return {
      id: this.id,
      shipmentstagetypecode: this.shipmentstagetypecode,
      transportmodecode: this.transportmodecode,
      transportmeanstypecode: this.transportmeanstypecode,
      sunatcarrierparty: this.sunatcarrierparty,
      sunattransportmeans: this.sunattransportmeans,
      originaddress: this.originaddress,
      deliveryaddress: this.deliveryaddress,
    };
  }

  static fromJSON(json: Sunatshipmentstage): SunatshipmentstageClass {
    return new SunatshipmentstageClass(json);
  }
}

export interface Sunattransportmeans {
  journeyid?: Journeyidtype;
  registrationnationalityid?: Registrationnationalityidtype;
  registrationnationality?: Registrationnationalitytype[];
  directioncode?: Directioncodetype;
  stowage?: Stowagetype;
  airtransport?: Airtransporttype;
  roadtransport?: Roadtransporttype;
  railtransport?: Railtransporttype;
  maritimetransport?: Maritimetransporttype;
  ownerparty?: Partytype;
  driverparty?: Driverpartytype[];
  sunatroadtransport?: Sunatroadtransporttype[];
}


export class SunattransportmeansClass implements Sunattransportmeans {
  journeyid?: Journeyidtype;
  registrationnationalityid?: Registrationnationalityidtype;
  registrationnationality?: Registrationnationalitytype[];
  directioncode?: Directioncodetype;
  stowage?: Stowagetype;
  airtransport?: Airtransporttype;
  roadtransport?: Roadtransporttype;
  railtransport?: Railtransporttype;
  maritimetransport?: Maritimetransporttype;
  ownerparty?: Partytype;
  driverparty?: Driverpartytype[];
  sunatroadtransport?: Sunatroadtransporttype[];

  constructor(data: Partial<Sunattransportmeans> = {}) {
    this.journeyid = data.journeyid;
    this.registrationnationalityid = data.registrationnationalityid;
    this.registrationnationality = data.registrationnationality;
    this.directioncode = data.directioncode;
    this.stowage = data.stowage;
    this.airtransport = data.airtransport;
    this.roadtransport = data.roadtransport;
    this.railtransport = data.railtransport;
    this.maritimetransport = data.maritimetransport;
    this.ownerparty = data.ownerparty;
    this.driverparty = data.driverparty;
    this.sunatroadtransport = data.sunatroadtransport;
  }

  toJSON(): Sunattransportmeans {
    return {
      journeyid: this.journeyid,
      registrationnationalityid: this.registrationnationalityid,
      registrationnationality: this.registrationnationality,
      directioncode: this.directioncode,
      stowage: this.stowage,
      airtransport: this.airtransport,
      roadtransport: this.roadtransport,
      railtransport: this.railtransport,
      maritimetransport: this.maritimetransport,
      ownerparty: this.ownerparty,
      driverparty: this.driverparty,
      sunatroadtransport: this.sunatroadtransport,
    };
  }

  static fromJSON(json: Sunattransportmeans): SunattransportmeansClass {
    return new SunattransportmeansClass(json);
  }
}

export interface Sunatroadtransport {
  licenseplateid: Licenseplateidtype;
  transportmeanstypecode?: Transportmeanstypecodetype;
  transportauthorizationcode?: Transportauthorizationcodetype;
  semitrailer?: Roadtransporttype[];
  brandname?: Brandnametype;
}


export class SunatroadtransportClass implements Sunatroadtransport {
  licenseplateid: Licenseplateidtype;
  transportmeanstypecode?: Transportmeanstypecodetype;
  transportauthorizationcode?: Transportauthorizationcodetype;
  semitrailer?: Roadtransporttype[];
  brandname?: Brandnametype;

  constructor(data: Partial<Sunatroadtransport> = {}) {
    this.licenseplateid = data.licenseplateid ?? {} as Licenseplateidtype;
    this.transportmeanstypecode = data.transportmeanstypecode;
    this.transportauthorizationcode = data.transportauthorizationcode;
    this.semitrailer = data.semitrailer;
    this.brandname = data.brandname;
  }

  toJSON(): Sunatroadtransport {
    return {
      licenseplateid: this.licenseplateid,
      transportmeanstypecode: this.transportmeanstypecode,
      transportauthorizationcode: this.transportauthorizationcode,
      semitrailer: this.semitrailer,
      brandname: this.brandname,
    };
  }

  static fromJSON(json: Sunatroadtransport): SunatroadtransportClass {
    return new SunatroadtransportClass(json);
  }
}

export interface Sunatdespatchline {
  id: Idtype;
  uuid?: Uuidtype;
  note?: Notetype;
  linestatuscode?: Linestatuscodetype;
  deliveredquantity?: Deliveredquantitytype;
  backorderquantity?: Backorderquantitytype;
  backorderreason?: Backorderreasontype;
  outstandingquantity?: Outstandingquantitytype;
  outstandingreason?: Outstandingreasontype;
  oversupplyquantity?: Oversupplyquantitytype;
  orderlinereference?: Orderlinereferencetype[];
  documentreference?: Documentreferencetype[];
  item: Itemtype;
  grossweightmeasure?: Grossweightmeasuretype;
  shipment?: Shipmenttype[];
}


export class SunatdespatchlineClass implements Sunatdespatchline {
  id: Idtype;
  uuid?: Uuidtype;
  note?: Notetype;
  linestatuscode?: Linestatuscodetype;
  deliveredquantity?: Deliveredquantitytype;
  backorderquantity?: Backorderquantitytype;
  backorderreason?: Backorderreasontype;
  outstandingquantity?: Outstandingquantitytype;
  outstandingreason?: Outstandingreasontype;
  oversupplyquantity?: Oversupplyquantitytype;
  orderlinereference?: Orderlinereferencetype[];
  documentreference?: Documentreferencetype[];
  item: Itemtype;
  grossweightmeasure?: Grossweightmeasuretype;
  shipment?: Shipmenttype[];

  constructor(data: Partial<Sunatdespatchline> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.uuid = data.uuid;
    this.note = data.note;
    this.linestatuscode = data.linestatuscode;
    this.deliveredquantity = data.deliveredquantity;
    this.backorderquantity = data.backorderquantity;
    this.backorderreason = data.backorderreason;
    this.outstandingquantity = data.outstandingquantity;
    this.outstandingreason = data.outstandingreason;
    this.oversupplyquantity = data.oversupplyquantity;
    this.orderlinereference = data.orderlinereference;
    this.documentreference = data.documentreference;
    this.item = data.item ?? {} as Itemtype;
    this.grossweightmeasure = data.grossweightmeasure;
    this.shipment = data.shipment;
  }

  toJSON(): Sunatdespatchline {
    return {
      id: this.id,
      uuid: this.uuid,
      note: this.note,
      linestatuscode: this.linestatuscode,
      deliveredquantity: this.deliveredquantity,
      backorderquantity: this.backorderquantity,
      backorderreason: this.backorderreason,
      outstandingquantity: this.outstandingquantity,
      outstandingreason: this.outstandingreason,
      oversupplyquantity: this.oversupplyquantity,
      orderlinereference: this.orderlinereference,
      documentreference: this.documentreference,
      item: this.item,
      grossweightmeasure: this.grossweightmeasure,
      shipment: this.shipment,
    };
  }

  static fromJSON(json: Sunatdespatchline): SunatdespatchlineClass {
    return new SunatdespatchlineClass(json);
  }
}

export interface Driverparty {
  customerassignedaccountid?: Customerassignedaccountidtype;
  additionalaccountid?: Additionalaccountidtype[];
  party?: Partytype;
}


export class DriverpartyClass implements Driverparty {
  customerassignedaccountid?: Customerassignedaccountidtype;
  additionalaccountid?: Additionalaccountidtype[];
  party?: Partytype;

  constructor(data: Partial<Driverparty> = {}) {
    this.customerassignedaccountid = data.customerassignedaccountid;
    this.additionalaccountid = data.additionalaccountid;
    this.party = data.party;
  }

  toJSON(): Driverparty {
    return {
      customerassignedaccountid: this.customerassignedaccountid,
      additionalaccountid: this.additionalaccountid,
      party: this.party,
    };
  }

  static fromJSON(json: Driverparty): DriverpartyClass {
    return new DriverpartyClass(json);
  }
}

export interface Sunatcarrierparty {
  customerassignedaccountid?: Customerassignedaccountidtype;
  additionalaccountid?: Additionalaccountidtype[];
  transportauthorizationcode?: Transportauthorizationcodetype;
  outsourcedindicator?: Indicatortype;
  party?: Partytype;
}


export class SunatcarrierpartyClass implements Sunatcarrierparty {
  customerassignedaccountid?: Customerassignedaccountidtype;
  additionalaccountid?: Additionalaccountidtype[];
  transportauthorizationcode?: Transportauthorizationcodetype;
  outsourcedindicator?: Indicatortype;
  party?: Partytype;

  constructor(data: Partial<Sunatcarrierparty> = {}) {
    this.customerassignedaccountid = data.customerassignedaccountid;
    this.additionalaccountid = data.additionalaccountid;
    this.transportauthorizationcode = data.transportauthorizationcode;
    this.outsourcedindicator = data.outsourcedindicator;
    this.party = data.party;
  }

  toJSON(): Sunatcarrierparty {
    return {
      customerassignedaccountid: this.customerassignedaccountid,
      additionalaccountid: this.additionalaccountid,
      transportauthorizationcode: this.transportauthorizationcode,
      outsourcedindicator: this.outsourcedindicator,
      party: this.party,
    };
  }

  static fromJSON(json: Sunatcarrierparty): SunatcarrierpartyClass {
    return new SunatcarrierpartyClass(json);
  }
}

export interface Transportreasoncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransportreasoncodeClass implements Transportreasoncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transportreasoncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transportreasoncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transportreasoncode): TransportreasoncodeClass {
    return new TransportreasoncodeClass(json);
  }
}

export interface Semitrailer {
  licenseplateid: Licenseplateidtype;
}


export class SemitrailerClass implements Semitrailer {
  licenseplateid: Licenseplateidtype;

  constructor(data: Partial<Semitrailer> = {}) {
    this.licenseplateid = data.licenseplateid ?? {} as Licenseplateidtype;
  }

  toJSON(): Semitrailer {
    return {
      licenseplateid: this.licenseplateid,
    };
  }

  static fromJSON(json: Semitrailer): SemitrailerClass {
    return new SemitrailerClass(json);
  }
}

export interface Deliverycarrierdate {
}


export class DeliverycarrierdateClass implements Deliverycarrierdate {

  constructor(data: Partial<Deliverycarrierdate> = {}) {
  }

  toJSON(): Deliverycarrierdate {
    return {
    };
  }

  static fromJSON(json: Deliverycarrierdate): DeliverycarrierdateClass {
    return new DeliverycarrierdateClass(json);
  }
}

export interface Deliverycarriertime {
}


export class DeliverycarriertimeClass implements Deliverycarriertime {

  constructor(data: Partial<Deliverycarriertime> = {}) {
  }

  toJSON(): Deliverycarriertime {
    return {
    };
  }

  static fromJSON(json: Deliverycarriertime): DeliverycarriertimeClass {
    return new DeliverycarriertimeClass(json);
  }
}

export interface Originaldespatchdocumentreference {
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  documenttypecode?: Documenttypecodetype;
  documenttype?: Documenttypetype;
  xpath?: Xpathtype[];
  attachment?: Attachmenttype;
}


export class OriginaldespatchdocumentreferenceClass implements Originaldespatchdocumentreference {
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  documenttypecode?: Documenttypecodetype;
  documenttype?: Documenttypetype;
  xpath?: Xpathtype[];
  attachment?: Attachmenttype;

  constructor(data: Partial<Originaldespatchdocumentreference> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.documenttypecode = data.documenttypecode;
    this.documenttype = data.documenttype;
    this.xpath = data.xpath;
    this.attachment = data.attachment;
  }

  toJSON(): Originaldespatchdocumentreference {
    return {
      id: this.id,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      issuedate: this.issuedate,
      documenttypecode: this.documenttypecode,
      documenttype: this.documenttype,
      xpath: this.xpath,
      attachment: this.attachment,
    };
  }

  static fromJSON(json: Originaldespatchdocumentreference): OriginaldespatchdocumentreferenceClass {
    return new OriginaldespatchdocumentreferenceClass(json);
  }
}

export interface Despatchchangereason {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class DespatchchangereasonClass implements Despatchchangereason {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Despatchchangereason> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Despatchchangereason {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Despatchchangereason): DespatchchangereasonClass {
    return new DespatchchangereasonClass(json);
  }
}

export interface Oldoriginaddress {
  id?: Idtype;
  addresstypecode?: Addresstypecodetype;
  addressformatcode?: Addressformatcodetype;
  postbox?: Postboxtype;
  floor?: Floortype;
  room?: Roomtype;
  streetname?: Streetnametype;
  additionalstreetname?: Additionalstreetnametype;
  blockname?: Blocknametype;
  buildingname?: Buildingnametype;
  buildingnumber?: Buildingnumbertype;
  inhousemail?: Inhousemailtype;
  department?: Departmenttype;
  markattention?: Markattentiontype;
  markcare?: Markcaretype;
  plotidentification?: Plotidentificationtype;
  citysubdivisionname?: Citysubdivisionnametype;
  cityname?: Citynametype;
  postalzone?: Postalzonetype;
  countrysubentity?: Countrysubentitytype;
  countrysubentitycode?: Countrysubentitycodetype;
  region?: Regiontype;
  district?: Districttype;
  timezoneoffset?: Timezoneoffsettype;
  addressline?: Addresslinetype[];
  country?: Countrytype;
  locationcoordinate?: Locationcoordinatetype;
}


export class OldoriginaddressClass implements Oldoriginaddress {
  id?: Idtype;
  addresstypecode?: Addresstypecodetype;
  addressformatcode?: Addressformatcodetype;
  postbox?: Postboxtype;
  floor?: Floortype;
  room?: Roomtype;
  streetname?: Streetnametype;
  additionalstreetname?: Additionalstreetnametype;
  blockname?: Blocknametype;
  buildingname?: Buildingnametype;
  buildingnumber?: Buildingnumbertype;
  inhousemail?: Inhousemailtype;
  department?: Departmenttype;
  markattention?: Markattentiontype;
  markcare?: Markcaretype;
  plotidentification?: Plotidentificationtype;
  citysubdivisionname?: Citysubdivisionnametype;
  cityname?: Citynametype;
  postalzone?: Postalzonetype;
  countrysubentity?: Countrysubentitytype;
  countrysubentitycode?: Countrysubentitycodetype;
  region?: Regiontype;
  district?: Districttype;
  timezoneoffset?: Timezoneoffsettype;
  addressline?: Addresslinetype[];
  country?: Countrytype;
  locationcoordinate?: Locationcoordinatetype;

  constructor(data: Partial<Oldoriginaddress> = {}) {
    this.id = data.id;
    this.addresstypecode = data.addresstypecode;
    this.addressformatcode = data.addressformatcode;
    this.postbox = data.postbox;
    this.floor = data.floor;
    this.room = data.room;
    this.streetname = data.streetname;
    this.additionalstreetname = data.additionalstreetname;
    this.blockname = data.blockname;
    this.buildingname = data.buildingname;
    this.buildingnumber = data.buildingnumber;
    this.inhousemail = data.inhousemail;
    this.department = data.department;
    this.markattention = data.markattention;
    this.markcare = data.markcare;
    this.plotidentification = data.plotidentification;
    this.citysubdivisionname = data.citysubdivisionname;
    this.cityname = data.cityname;
    this.postalzone = data.postalzone;
    this.countrysubentity = data.countrysubentity;
    this.countrysubentitycode = data.countrysubentitycode;
    this.region = data.region;
    this.district = data.district;
    this.timezoneoffset = data.timezoneoffset;
    this.addressline = data.addressline;
    this.country = data.country;
    this.locationcoordinate = data.locationcoordinate;
  }

  toJSON(): Oldoriginaddress {
    return {
      id: this.id,
      addresstypecode: this.addresstypecode,
      addressformatcode: this.addressformatcode,
      postbox: this.postbox,
      floor: this.floor,
      room: this.room,
      streetname: this.streetname,
      additionalstreetname: this.additionalstreetname,
      blockname: this.blockname,
      buildingname: this.buildingname,
      buildingnumber: this.buildingnumber,
      inhousemail: this.inhousemail,
      department: this.department,
      markattention: this.markattention,
      markcare: this.markcare,
      plotidentification: this.plotidentification,
      citysubdivisionname: this.citysubdivisionname,
      cityname: this.cityname,
      postalzone: this.postalzone,
      countrysubentity: this.countrysubentity,
      countrysubentitycode: this.countrysubentitycode,
      region: this.region,
      district: this.district,
      timezoneoffset: this.timezoneoffset,
      addressline: this.addressline,
      country: this.country,
      locationcoordinate: this.locationcoordinate,
    };
  }

  static fromJSON(json: Oldoriginaddress): OldoriginaddressClass {
    return new OldoriginaddressClass(json);
  }
}

export interface Olddeliveryaddress {
  id?: Idtype;
  addresstypecode?: Addresstypecodetype;
  addressformatcode?: Addressformatcodetype;
  postbox?: Postboxtype;
  floor?: Floortype;
  room?: Roomtype;
  streetname?: Streetnametype;
  additionalstreetname?: Additionalstreetnametype;
  blockname?: Blocknametype;
  buildingname?: Buildingnametype;
  buildingnumber?: Buildingnumbertype;
  inhousemail?: Inhousemailtype;
  department?: Departmenttype;
  markattention?: Markattentiontype;
  markcare?: Markcaretype;
  plotidentification?: Plotidentificationtype;
  citysubdivisionname?: Citysubdivisionnametype;
  cityname?: Citynametype;
  postalzone?: Postalzonetype;
  countrysubentity?: Countrysubentitytype;
  countrysubentitycode?: Countrysubentitycodetype;
  region?: Regiontype;
  district?: Districttype;
  timezoneoffset?: Timezoneoffsettype;
  addressline?: Addresslinetype[];
  country?: Countrytype;
  locationcoordinate?: Locationcoordinatetype;
}


export class OlddeliveryaddressClass implements Olddeliveryaddress {
  id?: Idtype;
  addresstypecode?: Addresstypecodetype;
  addressformatcode?: Addressformatcodetype;
  postbox?: Postboxtype;
  floor?: Floortype;
  room?: Roomtype;
  streetname?: Streetnametype;
  additionalstreetname?: Additionalstreetnametype;
  blockname?: Blocknametype;
  buildingname?: Buildingnametype;
  buildingnumber?: Buildingnumbertype;
  inhousemail?: Inhousemailtype;
  department?: Departmenttype;
  markattention?: Markattentiontype;
  markcare?: Markcaretype;
  plotidentification?: Plotidentificationtype;
  citysubdivisionname?: Citysubdivisionnametype;
  cityname?: Citynametype;
  postalzone?: Postalzonetype;
  countrysubentity?: Countrysubentitytype;
  countrysubentitycode?: Countrysubentitycodetype;
  region?: Regiontype;
  district?: Districttype;
  timezoneoffset?: Timezoneoffsettype;
  addressline?: Addresslinetype[];
  country?: Countrytype;
  locationcoordinate?: Locationcoordinatetype;

  constructor(data: Partial<Olddeliveryaddress> = {}) {
    this.id = data.id;
    this.addresstypecode = data.addresstypecode;
    this.addressformatcode = data.addressformatcode;
    this.postbox = data.postbox;
    this.floor = data.floor;
    this.room = data.room;
    this.streetname = data.streetname;
    this.additionalstreetname = data.additionalstreetname;
    this.blockname = data.blockname;
    this.buildingname = data.buildingname;
    this.buildingnumber = data.buildingnumber;
    this.inhousemail = data.inhousemail;
    this.department = data.department;
    this.markattention = data.markattention;
    this.markcare = data.markcare;
    this.plotidentification = data.plotidentification;
    this.citysubdivisionname = data.citysubdivisionname;
    this.cityname = data.cityname;
    this.postalzone = data.postalzone;
    this.countrysubentity = data.countrysubentity;
    this.countrysubentitycode = data.countrysubentitycode;
    this.region = data.region;
    this.district = data.district;
    this.timezoneoffset = data.timezoneoffset;
    this.addressline = data.addressline;
    this.country = data.country;
    this.locationcoordinate = data.locationcoordinate;
  }

  toJSON(): Olddeliveryaddress {
    return {
      id: this.id,
      addresstypecode: this.addresstypecode,
      addressformatcode: this.addressformatcode,
      postbox: this.postbox,
      floor: this.floor,
      room: this.room,
      streetname: this.streetname,
      additionalstreetname: this.additionalstreetname,
      blockname: this.blockname,
      buildingname: this.buildingname,
      buildingnumber: this.buildingnumber,
      inhousemail: this.inhousemail,
      department: this.department,
      markattention: this.markattention,
      markcare: this.markcare,
      plotidentification: this.plotidentification,
      citysubdivisionname: this.citysubdivisionname,
      cityname: this.cityname,
      postalzone: this.postalzone,
      countrysubentity: this.countrysubentity,
      countrysubentitycode: this.countrysubentitycode,
      region: this.region,
      district: this.district,
      timezoneoffset: this.timezoneoffset,
      addressline: this.addressline,
      country: this.country,
      locationcoordinate: this.locationcoordinate,
    };
  }

  static fromJSON(json: Olddeliveryaddress): OlddeliveryaddressClass {
    return new OlddeliveryaddressClass(json);
  }
}

export interface Outsourcedindicator {
}


export class OutsourcedindicatorClass implements Outsourcedindicator {

  constructor(data: Partial<Outsourcedindicator> = {}) {
  }

  toJSON(): Outsourcedindicator {
    return {
    };
  }

  static fromJSON(json: Outsourcedindicator): OutsourcedindicatorClass {
    return new OutsourcedindicatorClass(json);
  }
}

export interface Multistageindicator {
}


export class MultistageindicatorClass implements Multistageindicator {

  constructor(data: Partial<Multistageindicator> = {}) {
  }

  toJSON(): Multistageindicator {
    return {
    };
  }

  static fromJSON(json: Multistageindicator): MultistageindicatorClass {
    return new MultistageindicatorClass(json);
  }
}

export interface Shipmentstagetypecode {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ShipmentstagetypecodeClass implements Shipmentstagetypecode {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Shipmentstagetypecode> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Shipmentstagetypecode {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Shipmentstagetypecode): ShipmentstagetypecodeClass {
    return new ShipmentstagetypecodeClass(json);
  }
}

export interface Sunatfiscalpath {
  id: Idtype;
  name?: Nametype;
}


export class SunatfiscalpathClass implements Sunatfiscalpath {
  id: Idtype;
  name?: Nametype;

  constructor(data: Partial<Sunatfiscalpath> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.name = data.name;
  }

  toJSON(): Sunatfiscalpath {
    return {
      id: this.id,
      name: this.name,
    };
  }

  static fromJSON(json: Sunatfiscalpath): SunatfiscalpathClass {
    return new SunatfiscalpathClass(json);
  }
}

export interface Sunatverificationcode {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SunatverificationcodeClass implements Sunatverificationcode {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Sunatverificationcode> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Sunatverificationcode {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Sunatverificationcode): SunatverificationcodeClass {
    return new SunatverificationcodeClass(json);
  }
}

export interface Sunatdeductions {
  sunatreferencevalue?: Sunatreferencevaluetype;
  sunataquaticresources?: Sunataquaticresourcestype[];
  sunatgoldtrading?: Sunatgoldtradingtype[];
}


export class SunatdeductionsClass implements Sunatdeductions {
  sunatreferencevalue?: Sunatreferencevaluetype;
  sunataquaticresources?: Sunataquaticresourcestype[];
  sunatgoldtrading?: Sunatgoldtradingtype[];

  constructor(data: Partial<Sunatdeductions> = {}) {
    this.sunatreferencevalue = data.sunatreferencevalue;
    this.sunataquaticresources = data.sunataquaticresources;
    this.sunatgoldtrading = data.sunatgoldtrading;
  }

  toJSON(): Sunatdeductions {
    return {
      sunatreferencevalue: this.sunatreferencevalue,
      sunataquaticresources: this.sunataquaticresources,
      sunatgoldtrading: this.sunatgoldtrading,
    };
  }

  static fromJSON(json: Sunatdeductions): SunatdeductionsClass {
    return new SunatdeductionsClass(json);
  }
}

export interface Sunataquaticresources {
  description?: Descriptiontype;
  streetname?: Streetnametype;
  deliverydate?: Deliverydatetype;
  maritimetransport?: Maritimetransporttype;
}


export class SunataquaticresourcesClass implements Sunataquaticresources {
  description?: Descriptiontype;
  streetname?: Streetnametype;
  deliverydate?: Deliverydatetype;
  maritimetransport?: Maritimetransporttype;

  constructor(data: Partial<Sunataquaticresources> = {}) {
    this.description = data.description;
    this.streetname = data.streetname;
    this.deliverydate = data.deliverydate;
    this.maritimetransport = data.maritimetransport;
  }

  toJSON(): Sunataquaticresources {
    return {
      description: this.description,
      streetname: this.streetname,
      deliverydate: this.deliverydate,
      maritimetransport: this.maritimetransport,
    };
  }

  static fromJSON(json: Sunataquaticresources): SunataquaticresourcesClass {
    return new SunataquaticresourcesClass(json);
  }
}

export interface Sunatgoldtrading {
  indicator?: Indicatortype;
  percent?: Percenttype;
  descriptioncode?: Descriptioncodetype;
}


export class SunatgoldtradingClass implements Sunatgoldtrading {
  indicator?: Indicatortype;
  percent?: Percenttype;
  descriptioncode?: Descriptioncodetype;

  constructor(data: Partial<Sunatgoldtrading> = {}) {
    this.indicator = data.indicator;
    this.percent = data.percent;
    this.descriptioncode = data.descriptioncode;
  }

  toJSON(): Sunatgoldtrading {
    return {
      indicator: this.indicator,
      percent: this.percent,
      descriptioncode: this.descriptioncode,
    };
  }

  static fromJSON(json: Sunatgoldtrading): SunatgoldtradingClass {
    return new SunatgoldtradingClass(json);
  }
}

export interface Sunatreferencevalue {
  amount?: Amounttype;
  sunatvaluetravel?: Sunatvaluetraveltype[];
}


export class SunatreferencevalueClass implements Sunatreferencevalue {
  amount?: Amounttype;
  sunatvaluetravel?: Sunatvaluetraveltype[];

  constructor(data: Partial<Sunatreferencevalue> = {}) {
    this.amount = data.amount;
    this.sunatvaluetravel = data.sunatvaluetravel;
  }

  toJSON(): Sunatreferencevalue {
    return {
      amount: this.amount,
      sunatvaluetravel: this.sunatvaluetravel,
    };
  }

  static fromJSON(json: Sunatreferencevalue): SunatreferencevalueClass {
    return new SunatreferencevalueClass(json);
  }
}

export interface Sunatvaluetravel {
  amount?: Amounttype;
  returnabilityindicator?: Returnabilityindicatortype;
  originaddress?: Addresstype;
  deliveryaddress?: Addresstype;
  sunatvaluevehicle?: Sunatvaluevehicletype[];
}


export class SunatvaluetravelClass implements Sunatvaluetravel {
  amount?: Amounttype;
  returnabilityindicator?: Returnabilityindicatortype;
  originaddress?: Addresstype;
  deliveryaddress?: Addresstype;
  sunatvaluevehicle?: Sunatvaluevehicletype[];

  constructor(data: Partial<Sunatvaluetravel> = {}) {
    this.amount = data.amount;
    this.returnabilityindicator = data.returnabilityindicator;
    this.originaddress = data.originaddress;
    this.deliveryaddress = data.deliveryaddress;
    this.sunatvaluevehicle = data.sunatvaluevehicle;
  }

  toJSON(): Sunatvaluetravel {
    return {
      amount: this.amount,
      returnabilityindicator: this.returnabilityindicator,
      originaddress: this.originaddress,
      deliveryaddress: this.deliveryaddress,
      sunatvaluevehicle: this.sunatvaluevehicle,
    };
  }

  static fromJSON(json: Sunatvaluetravel): SunatvaluetravelClass {
    return new SunatvaluetravelClass(json);
  }
}

export interface Sunatvaluevehicle {
  quantity?: Quantitytype;
  amount?: Amounttype;
  sunattransport?: Sunattransporttype[];
}


export class SunatvaluevehicleClass implements Sunatvaluevehicle {
  quantity?: Quantitytype;
  amount?: Amounttype;
  sunattransport?: Sunattransporttype[];

  constructor(data: Partial<Sunatvaluevehicle> = {}) {
    this.quantity = data.quantity;
    this.amount = data.amount;
    this.sunattransport = data.sunattransport;
  }

  toJSON(): Sunatvaluevehicle {
    return {
      quantity: this.quantity,
      amount: this.amount,
      sunattransport: this.sunattransport,
    };
  }

  static fromJSON(json: Sunatvaluevehicle): SunatvaluevehicleClass {
    return new SunatvaluevehicleClass(json);
  }
}

export interface Sunattransport {
  transportmeanstypecode?: Transportmeanstypecodetype;
  quantity?: Quantitytype;
  amount?: Amounttype;
}


export class SunattransportClass implements Sunattransport {
  transportmeanstypecode?: Transportmeanstypecodetype;
  quantity?: Quantitytype;
  amount?: Amounttype;

  constructor(data: Partial<Sunattransport> = {}) {
    this.transportmeanstypecode = data.transportmeanstypecode;
    this.quantity = data.quantity;
    this.amount = data.amount;
  }

  toJSON(): Sunattransport {
    return {
      transportmeanstypecode: this.transportmeanstypecode,
      quantity: this.quantity,
      amount: this.amount,
    };
  }

  static fromJSON(json: Sunattransport): SunattransportClass {
    return new SunattransportClass(json);
  }
}

export interface Sunatcosts {
  roadtransport?: Roadtransporttype[];
}


export class SunatcostsClass implements Sunatcosts {
  roadtransport?: Roadtransporttype[];

  constructor(data: Partial<Sunatcosts> = {}) {
    this.roadtransport = data.roadtransport;
  }

  toJSON(): Sunatcosts {
    return {
      roadtransport: this.roadtransport,
    };
  }

  static fromJSON(json: Sunatcosts): SunatcostsClass {
    return new SunatcostsClass(json);
  }
}

export interface Sunatperceptionsystemcode {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SunatperceptionsystemcodeClass implements Sunatperceptionsystemcode {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Sunatperceptionsystemcode> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Sunatperceptionsystemcode {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Sunatperceptionsystemcode): SunatperceptionsystemcodeClass {
    return new SunatperceptionsystemcodeClass(json);
  }
}

export interface Sunatperceptionpercent {
}


export class SunatperceptionpercentClass implements Sunatperceptionpercent {

  constructor(data: Partial<Sunatperceptionpercent> = {}) {
  }

  toJSON(): Sunatperceptionpercent {
    return {
    };
  }

  static fromJSON(json: Sunatperceptionpercent): SunatperceptionpercentClass {
    return new SunatperceptionpercentClass(json);
  }
}

export interface Exceptionalindicator {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ExceptionalindicatorClass implements Exceptionalindicator {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Exceptionalindicator> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Exceptionalindicator {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Exceptionalindicator): ExceptionalindicatorClass {
    return new ExceptionalindicatorClass(json);
  }
}

export interface Sunattotalcashed {
  currencyid: any;
}


export class SunattotalcashedClass implements Sunattotalcashed {
  currencyid: any;

  constructor(data: Partial<Sunattotalcashed> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Sunattotalcashed {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Sunattotalcashed): SunattotalcashedClass {
    return new SunattotalcashedClass(json);
  }
}

export interface Sunatperceptiondocumentreference {
  id: Idtype;
  issuedate: Issuedatetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payment?: Paymenttype;
  sunatperceptioninformation?: Sunatperceptioninformationtype;
}


export class SunatperceptiondocumentreferenceClass implements Sunatperceptiondocumentreference {
  id: Idtype;
  issuedate: Issuedatetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payment?: Paymenttype;
  sunatperceptioninformation?: Sunatperceptioninformationtype;

  constructor(data: Partial<Sunatperceptiondocumentreference> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.totalinvoiceamount = data.totalinvoiceamount ?? {} as Totalinvoiceamounttype;
    this.payment = data.payment;
    this.sunatperceptioninformation = data.sunatperceptioninformation;
  }

  toJSON(): Sunatperceptiondocumentreference {
    return {
      id: this.id,
      issuedate: this.issuedate,
      totalinvoiceamount: this.totalinvoiceamount,
      payment: this.payment,
      sunatperceptioninformation: this.sunatperceptioninformation,
    };
  }

  static fromJSON(json: Sunatperceptiondocumentreference): SunatperceptiondocumentreferenceClass {
    return new SunatperceptiondocumentreferenceClass(json);
  }
}

export interface Sunatperceptioninformation {
  sunatperceptionamount: Amounttype;
  sunatperceptiondate: Sunatperceptiondatetype;
  sunatnettotalcashed: Amounttype;
  exchangerate?: Exchangeratetype;
}


export class SunatperceptioninformationClass implements Sunatperceptioninformation {
  sunatperceptionamount: Amounttype;
  sunatperceptiondate: Sunatperceptiondatetype;
  sunatnettotalcashed: Amounttype;
  exchangerate?: Exchangeratetype;

  constructor(data: Partial<Sunatperceptioninformation> = {}) {
    this.sunatperceptionamount = data.sunatperceptionamount ?? {} as Amounttype;
    this.sunatperceptiondate = data.sunatperceptiondate ?? {} as Sunatperceptiondatetype;
    this.sunatnettotalcashed = data.sunatnettotalcashed ?? {} as Amounttype;
    this.exchangerate = data.exchangerate;
  }

  toJSON(): Sunatperceptioninformation {
    return {
      sunatperceptionamount: this.sunatperceptionamount,
      sunatperceptiondate: this.sunatperceptiondate,
      sunatnettotalcashed: this.sunatnettotalcashed,
      exchangerate: this.exchangerate,
    };
  }

  static fromJSON(json: Sunatperceptioninformation): SunatperceptioninformationClass {
    return new SunatperceptioninformationClass(json);
  }
}

export interface Sunatperceptionamount {
  currencyid: any;
}


export class SunatperceptionamountClass implements Sunatperceptionamount {
  currencyid: any;

  constructor(data: Partial<Sunatperceptionamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Sunatperceptionamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Sunatperceptionamount): SunatperceptionamountClass {
    return new SunatperceptionamountClass(json);
  }
}

export interface Sunatperceptiondate {
}


export class SunatperceptiondateClass implements Sunatperceptiondate {

  constructor(data: Partial<Sunatperceptiondate> = {}) {
  }

  toJSON(): Sunatperceptiondate {
    return {
    };
  }

  static fromJSON(json: Sunatperceptiondate): SunatperceptiondateClass {
    return new SunatperceptiondateClass(json);
  }
}

export interface Sunatnettotalcashed {
  currencyid: any;
}


export class SunatnettotalcashedClass implements Sunatnettotalcashed {
  currencyid: any;

  constructor(data: Partial<Sunatnettotalcashed> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Sunatnettotalcashed {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Sunatnettotalcashed): SunatnettotalcashedClass {
    return new SunatnettotalcashedClass(json);
  }
}

export interface Sunatperceptionsummarydocumentreference {
  sunatperceptionsystemcode: Idtype;
  sunatperceptionpercent: Percenttype;
  totalinvoiceamount: Totalinvoiceamounttype;
  sunattotalcashed: Amounttype;
  taxableamount: Taxableamounttype;
}


export class SunatperceptionsummarydocumentreferenceClass implements Sunatperceptionsummarydocumentreference {
  sunatperceptionsystemcode: Idtype;
  sunatperceptionpercent: Percenttype;
  totalinvoiceamount: Totalinvoiceamounttype;
  sunattotalcashed: Amounttype;
  taxableamount: Taxableamounttype;

  constructor(data: Partial<Sunatperceptionsummarydocumentreference> = {}) {
    this.sunatperceptionsystemcode = data.sunatperceptionsystemcode ?? {} as Idtype;
    this.sunatperceptionpercent = data.sunatperceptionpercent ?? {} as Percenttype;
    this.totalinvoiceamount = data.totalinvoiceamount ?? {} as Totalinvoiceamounttype;
    this.sunattotalcashed = data.sunattotalcashed ?? {} as Amounttype;
    this.taxableamount = data.taxableamount ?? {} as Taxableamounttype;
  }

  toJSON(): Sunatperceptionsummarydocumentreference {
    return {
      sunatperceptionsystemcode: this.sunatperceptionsystemcode,
      sunatperceptionpercent: this.sunatperceptionpercent,
      totalinvoiceamount: this.totalinvoiceamount,
      sunattotalcashed: this.sunattotalcashed,
      taxableamount: this.taxableamount,
    };
  }

  static fromJSON(json: Sunatperceptionsummarydocumentreference): SunatperceptionsummarydocumentreferenceClass {
    return new SunatperceptionsummarydocumentreferenceClass(json);
  }
}

export interface Sunatretentionsystemcode {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SunatretentionsystemcodeClass implements Sunatretentionsystemcode {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Sunatretentionsystemcode> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Sunatretentionsystemcode {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Sunatretentionsystemcode): SunatretentionsystemcodeClass {
    return new SunatretentionsystemcodeClass(json);
  }
}

export interface Sunatretentionpercent {
}


export class SunatretentionpercentClass implements Sunatretentionpercent {

  constructor(data: Partial<Sunatretentionpercent> = {}) {
  }

  toJSON(): Sunatretentionpercent {
    return {
    };
  }

  static fromJSON(json: Sunatretentionpercent): SunatretentionpercentClass {
    return new SunatretentionpercentClass(json);
  }
}

export interface Sunattotalpaidbeforerounding {
  currencyid: any;
}


export class SunattotalpaidbeforeroundingClass implements Sunattotalpaidbeforerounding {
  currencyid: any;

  constructor(data: Partial<Sunattotalpaidbeforerounding> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Sunattotalpaidbeforerounding {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Sunattotalpaidbeforerounding): SunattotalpaidbeforeroundingClass {
    return new SunattotalpaidbeforeroundingClass(json);
  }
}

export interface Sunattotalpaid {
  currencyid: any;
}


export class SunattotalpaidClass implements Sunattotalpaid {
  currencyid: any;

  constructor(data: Partial<Sunattotalpaid> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Sunattotalpaid {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Sunattotalpaid): SunattotalpaidClass {
    return new SunattotalpaidClass(json);
  }
}

export interface Sunatretentiondocumentreference {
  id: Idtype;
  issuedate: Issuedatetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payment?: Paymenttype;
  sunatretentioninformation?: Sunatretentioninformationtype;
}


export class SunatretentiondocumentreferenceClass implements Sunatretentiondocumentreference {
  id: Idtype;
  issuedate: Issuedatetype;
  totalinvoiceamount: Totalinvoiceamounttype;
  payment?: Paymenttype;
  sunatretentioninformation?: Sunatretentioninformationtype;

  constructor(data: Partial<Sunatretentiondocumentreference> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.totalinvoiceamount = data.totalinvoiceamount ?? {} as Totalinvoiceamounttype;
    this.payment = data.payment;
    this.sunatretentioninformation = data.sunatretentioninformation;
  }

  toJSON(): Sunatretentiondocumentreference {
    return {
      id: this.id,
      issuedate: this.issuedate,
      totalinvoiceamount: this.totalinvoiceamount,
      payment: this.payment,
      sunatretentioninformation: this.sunatretentioninformation,
    };
  }

  static fromJSON(json: Sunatretentiondocumentreference): SunatretentiondocumentreferenceClass {
    return new SunatretentiondocumentreferenceClass(json);
  }
}

export interface Sunatretentioninformation {
  sunatretentionamount: Amounttype;
  sunatretentiondate: Sunatretentiondatetype;
  sunatnettotalpaid: Amounttype;
  exchangerate?: Exchangeratetype;
}


export class SunatretentioninformationClass implements Sunatretentioninformation {
  sunatretentionamount: Amounttype;
  sunatretentiondate: Sunatretentiondatetype;
  sunatnettotalpaid: Amounttype;
  exchangerate?: Exchangeratetype;

  constructor(data: Partial<Sunatretentioninformation> = {}) {
    this.sunatretentionamount = data.sunatretentionamount ?? {} as Amounttype;
    this.sunatretentiondate = data.sunatretentiondate ?? {} as Sunatretentiondatetype;
    this.sunatnettotalpaid = data.sunatnettotalpaid ?? {} as Amounttype;
    this.exchangerate = data.exchangerate;
  }

  toJSON(): Sunatretentioninformation {
    return {
      sunatretentionamount: this.sunatretentionamount,
      sunatretentiondate: this.sunatretentiondate,
      sunatnettotalpaid: this.sunatnettotalpaid,
      exchangerate: this.exchangerate,
    };
  }

  static fromJSON(json: Sunatretentioninformation): SunatretentioninformationClass {
    return new SunatretentioninformationClass(json);
  }
}

export interface Sunatretentionamount {
  currencyid: any;
}


export class SunatretentionamountClass implements Sunatretentionamount {
  currencyid: any;

  constructor(data: Partial<Sunatretentionamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Sunatretentionamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Sunatretentionamount): SunatretentionamountClass {
    return new SunatretentionamountClass(json);
  }
}

export interface Sunatretentiondate {
}


export class SunatretentiondateClass implements Sunatretentiondate {

  constructor(data: Partial<Sunatretentiondate> = {}) {
  }

  toJSON(): Sunatretentiondate {
    return {
    };
  }

  static fromJSON(json: Sunatretentiondate): SunatretentiondateClass {
    return new SunatretentiondateClass(json);
  }
}

export interface Sunatnettotalpaid {
  currencyid: any;
}


export class SunatnettotalpaidClass implements Sunatnettotalpaid {
  currencyid: any;

  constructor(data: Partial<Sunatnettotalpaid> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Sunatnettotalpaid {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Sunatnettotalpaid): SunatnettotalpaidClass {
    return new SunatnettotalpaidClass(json);
  }
}

export interface Orderreference {
  id: Idtype;
  ordertypecode?: Codetype;
  documentreference?: Documentreferencetype;
}


export class OrderreferenceClass implements Orderreference {
  id: Idtype;
  ordertypecode?: Codetype;
  documentreference?: Documentreferencetype;

  constructor(data: Partial<Orderreference> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.ordertypecode = data.ordertypecode;
    this.documentreference = data.documentreference;
  }

  toJSON(): Orderreference {
    return {
      id: this.id,
      ordertypecode: this.ordertypecode,
      documentreference: this.documentreference,
    };
  }

  static fromJSON(json: Orderreference): OrderreferenceClass {
    return new OrderreferenceClass(json);
  }
}

export interface Driverperson {
  id?: Idtype;
}


export class DriverpersonClass implements Driverperson {
  id?: Idtype;

  constructor(data: Partial<Driverperson> = {}) {
    this.id = data.id;
  }

  toJSON(): Driverperson {
    return {
      id: this.id,
    };
  }

  static fromJSON(json: Driverperson): DriverpersonClass {
    return new DriverpersonClass(json);
  }
}

export interface Documentreference {
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  documenttypecode?: Documenttypecodetype;
  documenttype?: Documenttypetype;
  xpath?: Xpathtype[];
  attachment?: Attachmenttype;
  issuerparty?: Partytype;
}


export class DocumentreferenceClass implements Documentreference {
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  documenttypecode?: Documenttypecodetype;
  documenttype?: Documenttypetype;
  xpath?: Xpathtype[];
  attachment?: Attachmenttype;
  issuerparty?: Partytype;

  constructor(data: Partial<Documentreference> = {}) {
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.documenttypecode = data.documenttypecode;
    this.documenttype = data.documenttype;
    this.xpath = data.xpath;
    this.attachment = data.attachment;
    this.issuerparty = data.issuerparty;
  }

  toJSON(): Documentreference {
    return {
      id: this.id,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      issuedate: this.issuedate,
      documenttypecode: this.documenttypecode,
      documenttype: this.documenttype,
      xpath: this.xpath,
      attachment: this.attachment,
      issuerparty: this.issuerparty,
    };
  }

  static fromJSON(json: Documentreference): DocumentreferenceClass {
    return new DocumentreferenceClass(json);
  }
}

export interface Shipment {
  handlingcode?: Handlingcodetype;
  grossweightmeasure?: Grossweightmeasuretype;
  shipmentstage?: Shipmentstagetype;
  delivery?: Deliverytype;
  transporthandlingunit?: Transporthandlingunittype[];
  originaddress?: Addresstype;
}


export class ShipmentClass implements Shipment {
  handlingcode?: Handlingcodetype;
  grossweightmeasure?: Grossweightmeasuretype;
  shipmentstage?: Shipmentstagetype;
  delivery?: Deliverytype;
  transporthandlingunit?: Transporthandlingunittype[];
  originaddress?: Addresstype;

  constructor(data: Partial<Shipment> = {}) {
    this.handlingcode = data.handlingcode;
    this.grossweightmeasure = data.grossweightmeasure;
    this.shipmentstage = data.shipmentstage;
    this.delivery = data.delivery;
    this.transporthandlingunit = data.transporthandlingunit;
    this.originaddress = data.originaddress;
  }

  toJSON(): Shipment {
    return {
      handlingcode: this.handlingcode,
      grossweightmeasure: this.grossweightmeasure,
      shipmentstage: this.shipmentstage,
      delivery: this.delivery,
      transporthandlingunit: this.transporthandlingunit,
      originaddress: this.originaddress,
    };
  }

  static fromJSON(json: Shipment): ShipmentClass {
    return new ShipmentClass(json);
  }
}

export interface Shipmentstage {
  transportmodecode?: Transportmodecodetype;
  transitperiod?: Periodtype;
  carrierparty?: Partytype[];
  transportmeans?: Transportmeanstype;
  driverperson?: Driverpersontype[];
}


export class ShipmentstageClass implements Shipmentstage {
  transportmodecode?: Transportmodecodetype;
  transitperiod?: Periodtype;
  carrierparty?: Partytype[];
  transportmeans?: Transportmeanstype;
  driverperson?: Driverpersontype[];

  constructor(data: Partial<Shipmentstage> = {}) {
    this.transportmodecode = data.transportmodecode;
    this.transitperiod = data.transitperiod;
    this.carrierparty = data.carrierparty;
    this.transportmeans = data.transportmeans;
    this.driverperson = data.driverperson;
  }

  toJSON(): Shipmentstage {
    return {
      transportmodecode: this.transportmodecode,
      transitperiod: this.transitperiod,
      carrierparty: this.carrierparty,
      transportmeans: this.transportmeans,
      driverperson: this.driverperson,
    };
  }

  static fromJSON(json: Shipmentstage): ShipmentstageClass {
    return new ShipmentstageClass(json);
  }
}

export interface Ordertypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class OrdertypecodeClass implements Ordertypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Ordertypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Ordertypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Ordertypecode): OrdertypecodeClass {
    return new OrdertypecodeClass(json);
  }
}
