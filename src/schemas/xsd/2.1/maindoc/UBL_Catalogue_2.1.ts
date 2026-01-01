// Auto-generated from UBL-Catalogue-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:Catalogue-2

import {
  Periodtype,
  Contracttype,
  Cataloguereferencetype,
  Documentreferencetype,
  Signaturetype,
  Partytype,
  Supplierpartytype,
  Customerpartytype,
  Tradingtermstype,
  Cataloguelinetype,
} from '../common/UBL_CommonAggregateComponents_2.1';
import {
  Ublversionidtype,
  Customizationidtype,
  Profileidtype,
  Profileexecutionidtype,
  Idtype,
  Uuidtype,
  Actioncodetype,
  Nametype,
  Issuedatetype,
  Issuetimetype,
  Revisiondatetype,
  Revisiontimetype,
  Notetype,
  Descriptiontype,
  Versionidtype,
  Previousversionidtype,
  Linecountnumerictype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Cataloguetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  actioncode?: Actioncodetype;
  name?: Nametype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  revisiondate?: Revisiondatetype;
  revisiontime?: Revisiontimetype;
  note?: Notetype[];
  description?: Descriptiontype[];
  versionid?: Versionidtype;
  previousversionid?: Previousversionidtype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  referencedcontract?: Contracttype[];
  sourcecataloguereference?: Cataloguereferencetype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  providerparty: Partytype;
  receiverparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
  tradingterms?: Tradingtermstype[];
  catalogueline: Cataloguelinetype[];
}

export class CataloguetypeClass implements Cataloguetype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  actioncode?: Actioncodetype;
  name?: Nametype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  revisiondate?: Revisiondatetype;
  revisiontime?: Revisiontimetype;
  note?: Notetype[];
  description?: Descriptiontype[];
  versionid?: Versionidtype;
  previousversionid?: Previousversionidtype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  referencedcontract?: Contracttype[];
  sourcecataloguereference?: Cataloguereferencetype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  providerparty: Partytype;
  receiverparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
  tradingterms?: Tradingtermstype[];
  catalogueline: Cataloguelinetype[];

  constructor(data: Partial<Cataloguetype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.uuid = data.uuid;
    this.actioncode = data.actioncode;
    this.name = data.name;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.revisiondate = data.revisiondate;
    this.revisiontime = data.revisiontime;
    this.note = data.note;
    this.description = data.description;
    this.versionid = data.versionid;
    this.previousversionid = data.previousversionid;
    this.linecountnumeric = data.linecountnumeric;
    this.validityperiod = data.validityperiod;
    this.referencedcontract = data.referencedcontract;
    this.sourcecataloguereference = data.sourcecataloguereference;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.providerparty = data.providerparty ?? ({} as Partytype);
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.sellersupplierparty = data.sellersupplierparty;
    this.contractorcustomerparty = data.contractorcustomerparty;
    this.tradingterms = data.tradingterms;
    this.catalogueline = data.catalogueline ?? [];
  }

  toJSON(): Cataloguetype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      uuid: this.uuid,
      actioncode: this.actioncode,
      name: this.name,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      revisiondate: this.revisiondate,
      revisiontime: this.revisiontime,
      note: this.note,
      description: this.description,
      versionid: this.versionid,
      previousversionid: this.previousversionid,
      linecountnumeric: this.linecountnumeric,
      validityperiod: this.validityperiod,
      referencedcontract: this.referencedcontract,
      sourcecataloguereference: this.sourcecataloguereference,
      documentreference: this.documentreference,
      signature: this.signature,
      providerparty: this.providerparty,
      receiverparty: this.receiverparty,
      sellersupplierparty: this.sellersupplierparty,
      contractorcustomerparty: this.contractorcustomerparty,
      tradingterms: this.tradingterms,
      catalogueline: this.catalogueline,
    };
  }

  static fromJSON(json: Cataloguetype): CataloguetypeClass {
    return new CataloguetypeClass(json);
  }
}

export interface Catalogue {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  actioncode?: Actioncodetype;
  name?: Nametype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  revisiondate?: Revisiondatetype;
  revisiontime?: Revisiontimetype;
  note?: Notetype[];
  description?: Descriptiontype[];
  versionid?: Versionidtype;
  previousversionid?: Previousversionidtype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  referencedcontract?: Contracttype[];
  sourcecataloguereference?: Cataloguereferencetype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  providerparty: Partytype;
  receiverparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
  tradingterms?: Tradingtermstype[];
  catalogueline: Cataloguelinetype[];
}

export class CatalogueClass implements Catalogue {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  uuid?: Uuidtype;
  actioncode?: Actioncodetype;
  name?: Nametype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  revisiondate?: Revisiondatetype;
  revisiontime?: Revisiontimetype;
  note?: Notetype[];
  description?: Descriptiontype[];
  versionid?: Versionidtype;
  previousversionid?: Previousversionidtype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  referencedcontract?: Contracttype[];
  sourcecataloguereference?: Cataloguereferencetype;
  documentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  providerparty: Partytype;
  receiverparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
  tradingterms?: Tradingtermstype[];
  catalogueline: Cataloguelinetype[];

  constructor(data: Partial<Catalogue> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.uuid = data.uuid;
    this.actioncode = data.actioncode;
    this.name = data.name;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.revisiondate = data.revisiondate;
    this.revisiontime = data.revisiontime;
    this.note = data.note;
    this.description = data.description;
    this.versionid = data.versionid;
    this.previousversionid = data.previousversionid;
    this.linecountnumeric = data.linecountnumeric;
    this.validityperiod = data.validityperiod;
    this.referencedcontract = data.referencedcontract;
    this.sourcecataloguereference = data.sourcecataloguereference;
    this.documentreference = data.documentreference;
    this.signature = data.signature;
    this.providerparty = data.providerparty ?? ({} as Partytype);
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.sellersupplierparty = data.sellersupplierparty;
    this.contractorcustomerparty = data.contractorcustomerparty;
    this.tradingterms = data.tradingterms;
    this.catalogueline = data.catalogueline ?? [];
  }

  toJSON(): Catalogue {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      uuid: this.uuid,
      actioncode: this.actioncode,
      name: this.name,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      revisiondate: this.revisiondate,
      revisiontime: this.revisiontime,
      note: this.note,
      description: this.description,
      versionid: this.versionid,
      previousversionid: this.previousversionid,
      linecountnumeric: this.linecountnumeric,
      validityperiod: this.validityperiod,
      referencedcontract: this.referencedcontract,
      sourcecataloguereference: this.sourcecataloguereference,
      documentreference: this.documentreference,
      signature: this.signature,
      providerparty: this.providerparty,
      receiverparty: this.receiverparty,
      sellersupplierparty: this.sellersupplierparty,
      contractorcustomerparty: this.contractorcustomerparty,
      tradingterms: this.tradingterms,
      catalogueline: this.catalogueline,
    };
  }

  static fromJSON(json: Catalogue): CatalogueClass {
    return new CatalogueClass(json);
  }
}
