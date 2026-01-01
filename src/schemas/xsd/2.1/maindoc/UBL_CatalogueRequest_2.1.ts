// Auto-generated from UBL-CatalogueRequest-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:CatalogueRequest-2

import { Periodtype, Signaturetype, Partytype, Supplierpartytype, Customerpartytype, Cataloguereferencetype, Contracttype, Tradingtermstype, Documentreferencetype, Addresstype, Languagetype, Classificationschemetype, Cataloguerequestlinetype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Uuidtype, Nametype, Issuedatetype, Issuetimetype, Notetype, Descriptiontype, Pricingupdaterequestindicatortype, Itemupdaterequestindicatortype, Linecountnumerictype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Cataloguerequesttype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  name?: Nametype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  description?: Descriptiontype[];
  pricingupdaterequestindicator?: Pricingupdaterequestindicatortype;
  itemupdaterequestindicator?: Itemupdaterequestindicatortype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  signature?: Signaturetype[];
  receiverparty: Partytype;
  providerparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
  requestedcataloguereference?: Cataloguereferencetype;
  referencedcontract?: Contracttype[];
  tradingterms?: Tradingtermstype;
  documentreference?: Documentreferencetype[];
  applicableterritoryaddress?: Addresstype[];
  requestedlanguage?: Languagetype;
  requestedclassificationscheme?: Classificationschemetype[];
  cataloguerequestline?: Cataloguerequestlinetype[];
}


export class CataloguerequesttypeClass implements Cataloguerequesttype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  name?: Nametype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  description?: Descriptiontype[];
  pricingupdaterequestindicator?: Pricingupdaterequestindicatortype;
  itemupdaterequestindicator?: Itemupdaterequestindicatortype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  signature?: Signaturetype[];
  receiverparty: Partytype;
  providerparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
  requestedcataloguereference?: Cataloguereferencetype;
  referencedcontract?: Contracttype[];
  tradingterms?: Tradingtermstype;
  documentreference?: Documentreferencetype[];
  applicableterritoryaddress?: Addresstype[];
  requestedlanguage?: Languagetype;
  requestedclassificationscheme?: Classificationschemetype[];
  cataloguerequestline?: Cataloguerequestlinetype[];

  constructor(data: Partial<Cataloguerequesttype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.uuid = data.uuid;
    this.name = data.name;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.description = data.description;
    this.pricingupdaterequestindicator = data.pricingupdaterequestindicator;
    this.itemupdaterequestindicator = data.itemupdaterequestindicator;
    this.linecountnumeric = data.linecountnumeric;
    this.validityperiod = data.validityperiod;
    this.signature = data.signature;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.providerparty = data.providerparty ?? {} as Partytype;
    this.sellersupplierparty = data.sellersupplierparty;
    this.contractorcustomerparty = data.contractorcustomerparty;
    this.requestedcataloguereference = data.requestedcataloguereference;
    this.referencedcontract = data.referencedcontract;
    this.tradingterms = data.tradingterms;
    this.documentreference = data.documentreference;
    this.applicableterritoryaddress = data.applicableterritoryaddress;
    this.requestedlanguage = data.requestedlanguage;
    this.requestedclassificationscheme = data.requestedclassificationscheme;
    this.cataloguerequestline = data.cataloguerequestline;
  }

  toJSON(): Cataloguerequesttype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      uuid: this.uuid,
      name: this.name,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      note: this.note,
      description: this.description,
      pricingupdaterequestindicator: this.pricingupdaterequestindicator,
      itemupdaterequestindicator: this.itemupdaterequestindicator,
      linecountnumeric: this.linecountnumeric,
      validityperiod: this.validityperiod,
      signature: this.signature,
      receiverparty: this.receiverparty,
      providerparty: this.providerparty,
      sellersupplierparty: this.sellersupplierparty,
      contractorcustomerparty: this.contractorcustomerparty,
      requestedcataloguereference: this.requestedcataloguereference,
      referencedcontract: this.referencedcontract,
      tradingterms: this.tradingterms,
      documentreference: this.documentreference,
      applicableterritoryaddress: this.applicableterritoryaddress,
      requestedlanguage: this.requestedlanguage,
      requestedclassificationscheme: this.requestedclassificationscheme,
      cataloguerequestline: this.cataloguerequestline,
    };
  }

  static fromJSON(json: Cataloguerequesttype): CataloguerequesttypeClass {
    return new CataloguerequesttypeClass(json);
  }
}

export interface Cataloguerequest {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  name?: Nametype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  description?: Descriptiontype[];
  pricingupdaterequestindicator?: Pricingupdaterequestindicatortype;
  itemupdaterequestindicator?: Itemupdaterequestindicatortype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  signature?: Signaturetype[];
  receiverparty: Partytype;
  providerparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
  requestedcataloguereference?: Cataloguereferencetype;
  referencedcontract?: Contracttype[];
  tradingterms?: Tradingtermstype;
  documentreference?: Documentreferencetype[];
  applicableterritoryaddress?: Addresstype[];
  requestedlanguage?: Languagetype;
  requestedclassificationscheme?: Classificationschemetype[];
  cataloguerequestline?: Cataloguerequestlinetype[];
}


export class CataloguerequestClass implements Cataloguerequest {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  name?: Nametype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  description?: Descriptiontype[];
  pricingupdaterequestindicator?: Pricingupdaterequestindicatortype;
  itemupdaterequestindicator?: Itemupdaterequestindicatortype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  signature?: Signaturetype[];
  receiverparty: Partytype;
  providerparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
  requestedcataloguereference?: Cataloguereferencetype;
  referencedcontract?: Contracttype[];
  tradingterms?: Tradingtermstype;
  documentreference?: Documentreferencetype[];
  applicableterritoryaddress?: Addresstype[];
  requestedlanguage?: Languagetype;
  requestedclassificationscheme?: Classificationschemetype[];
  cataloguerequestline?: Cataloguerequestlinetype[];

  constructor(data: Partial<Cataloguerequest> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.uuid = data.uuid;
    this.name = data.name;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.description = data.description;
    this.pricingupdaterequestindicator = data.pricingupdaterequestindicator;
    this.itemupdaterequestindicator = data.itemupdaterequestindicator;
    this.linecountnumeric = data.linecountnumeric;
    this.validityperiod = data.validityperiod;
    this.signature = data.signature;
    this.receiverparty = data.receiverparty ?? {} as Partytype;
    this.providerparty = data.providerparty ?? {} as Partytype;
    this.sellersupplierparty = data.sellersupplierparty;
    this.contractorcustomerparty = data.contractorcustomerparty;
    this.requestedcataloguereference = data.requestedcataloguereference;
    this.referencedcontract = data.referencedcontract;
    this.tradingterms = data.tradingterms;
    this.documentreference = data.documentreference;
    this.applicableterritoryaddress = data.applicableterritoryaddress;
    this.requestedlanguage = data.requestedlanguage;
    this.requestedclassificationscheme = data.requestedclassificationscheme;
    this.cataloguerequestline = data.cataloguerequestline;
  }

  toJSON(): Cataloguerequest {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      uuid: this.uuid,
      name: this.name,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      note: this.note,
      description: this.description,
      pricingupdaterequestindicator: this.pricingupdaterequestindicator,
      itemupdaterequestindicator: this.itemupdaterequestindicator,
      linecountnumeric: this.linecountnumeric,
      validityperiod: this.validityperiod,
      signature: this.signature,
      receiverparty: this.receiverparty,
      providerparty: this.providerparty,
      sellersupplierparty: this.sellersupplierparty,
      contractorcustomerparty: this.contractorcustomerparty,
      requestedcataloguereference: this.requestedcataloguereference,
      referencedcontract: this.referencedcontract,
      tradingterms: this.tradingterms,
      documentreference: this.documentreference,
      applicableterritoryaddress: this.applicableterritoryaddress,
      requestedlanguage: this.requestedlanguage,
      requestedclassificationscheme: this.requestedclassificationscheme,
      cataloguerequestline: this.cataloguerequestline,
    };
  }

  static fromJSON(json: Cataloguerequest): CataloguerequestClass {
    return new CataloguerequestClass(json);
  }
}
