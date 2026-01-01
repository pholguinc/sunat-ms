// Auto-generated from UBL-CatalogueItemSpecificationUpdate-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:CatalogueItemSpecificationUpdate-2

import {
  Periodtype,
  Cataloguereferencetype,
  Contracttype,
  Signaturetype,
  Partytype,
  Supplierpartytype,
  Customerpartytype,
  Tradingtermstype,
  Languagetype,
  Catalogueitemspecificationupdatelinetype,
} from '../common/UBL_CommonAggregateComponents_2.1';
import {
  Ublversionidtype,
  Customizationidtype,
  Profileidtype,
  Profileexecutionidtype,
  Idtype,
  Uuidtype,
  Nametype,
  Issuedatetype,
  Issuetimetype,
  Revisiondatetype,
  Revisiontimetype,
  Notetype,
  Descriptiontype,
  Versionidtype,
  Linecountnumerictype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Catalogueitemspecificationupdatetype {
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
  revisiondate?: Revisiondatetype;
  revisiontime?: Revisiontimetype;
  note?: Notetype[];
  description?: Descriptiontype[];
  versionid?: Versionidtype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  relatedcataloguereference: Cataloguereferencetype;
  referencedcontract?: Contracttype[];
  signature?: Signaturetype[];
  providerparty: Partytype;
  receiverparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
  tradingterms?: Tradingtermstype;
  defaultlanguage?: Languagetype;
  catalogueitemspecificationupdateline: Catalogueitemspecificationupdatelinetype[];
}

export class CatalogueitemspecificationupdatetypeClass
  implements Catalogueitemspecificationupdatetype
{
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
  revisiondate?: Revisiondatetype;
  revisiontime?: Revisiontimetype;
  note?: Notetype[];
  description?: Descriptiontype[];
  versionid?: Versionidtype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  relatedcataloguereference: Cataloguereferencetype;
  referencedcontract?: Contracttype[];
  signature?: Signaturetype[];
  providerparty: Partytype;
  receiverparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
  tradingterms?: Tradingtermstype;
  defaultlanguage?: Languagetype;
  catalogueitemspecificationupdateline: Catalogueitemspecificationupdatelinetype[];

  constructor(data: Partial<Catalogueitemspecificationupdatetype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.uuid = data.uuid;
    this.name = data.name;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.revisiondate = data.revisiondate;
    this.revisiontime = data.revisiontime;
    this.note = data.note;
    this.description = data.description;
    this.versionid = data.versionid;
    this.linecountnumeric = data.linecountnumeric;
    this.validityperiod = data.validityperiod;
    this.relatedcataloguereference =
      data.relatedcataloguereference ?? ({} as Cataloguereferencetype);
    this.referencedcontract = data.referencedcontract;
    this.signature = data.signature;
    this.providerparty = data.providerparty ?? ({} as Partytype);
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.sellersupplierparty = data.sellersupplierparty;
    this.contractorcustomerparty = data.contractorcustomerparty;
    this.tradingterms = data.tradingterms;
    this.defaultlanguage = data.defaultlanguage;
    this.catalogueitemspecificationupdateline =
      data.catalogueitemspecificationupdateline ?? [];
  }

  toJSON(): Catalogueitemspecificationupdatetype {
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
      revisiondate: this.revisiondate,
      revisiontime: this.revisiontime,
      note: this.note,
      description: this.description,
      versionid: this.versionid,
      linecountnumeric: this.linecountnumeric,
      validityperiod: this.validityperiod,
      relatedcataloguereference: this.relatedcataloguereference,
      referencedcontract: this.referencedcontract,
      signature: this.signature,
      providerparty: this.providerparty,
      receiverparty: this.receiverparty,
      sellersupplierparty: this.sellersupplierparty,
      contractorcustomerparty: this.contractorcustomerparty,
      tradingterms: this.tradingterms,
      defaultlanguage: this.defaultlanguage,
      catalogueitemspecificationupdateline:
        this.catalogueitemspecificationupdateline,
    };
  }

  static fromJSON(
    json: Catalogueitemspecificationupdatetype,
  ): CatalogueitemspecificationupdatetypeClass {
    return new CatalogueitemspecificationupdatetypeClass(json);
  }
}

export interface Catalogueitemspecificationupdate {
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
  revisiondate?: Revisiondatetype;
  revisiontime?: Revisiontimetype;
  note?: Notetype[];
  description?: Descriptiontype[];
  versionid?: Versionidtype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  relatedcataloguereference: Cataloguereferencetype;
  referencedcontract?: Contracttype[];
  signature?: Signaturetype[];
  providerparty: Partytype;
  receiverparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
  tradingterms?: Tradingtermstype;
  defaultlanguage?: Languagetype;
  catalogueitemspecificationupdateline: Catalogueitemspecificationupdatelinetype[];
}

export class CatalogueitemspecificationupdateClass
  implements Catalogueitemspecificationupdate
{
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
  revisiondate?: Revisiondatetype;
  revisiontime?: Revisiontimetype;
  note?: Notetype[];
  description?: Descriptiontype[];
  versionid?: Versionidtype;
  linecountnumeric?: Linecountnumerictype;
  validityperiod?: Periodtype[];
  relatedcataloguereference: Cataloguereferencetype;
  referencedcontract?: Contracttype[];
  signature?: Signaturetype[];
  providerparty: Partytype;
  receiverparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
  tradingterms?: Tradingtermstype;
  defaultlanguage?: Languagetype;
  catalogueitemspecificationupdateline: Catalogueitemspecificationupdatelinetype[];

  constructor(data: Partial<Catalogueitemspecificationupdate> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.uuid = data.uuid;
    this.name = data.name;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.revisiondate = data.revisiondate;
    this.revisiontime = data.revisiontime;
    this.note = data.note;
    this.description = data.description;
    this.versionid = data.versionid;
    this.linecountnumeric = data.linecountnumeric;
    this.validityperiod = data.validityperiod;
    this.relatedcataloguereference =
      data.relatedcataloguereference ?? ({} as Cataloguereferencetype);
    this.referencedcontract = data.referencedcontract;
    this.signature = data.signature;
    this.providerparty = data.providerparty ?? ({} as Partytype);
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.sellersupplierparty = data.sellersupplierparty;
    this.contractorcustomerparty = data.contractorcustomerparty;
    this.tradingterms = data.tradingterms;
    this.defaultlanguage = data.defaultlanguage;
    this.catalogueitemspecificationupdateline =
      data.catalogueitemspecificationupdateline ?? [];
  }

  toJSON(): Catalogueitemspecificationupdate {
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
      revisiondate: this.revisiondate,
      revisiontime: this.revisiontime,
      note: this.note,
      description: this.description,
      versionid: this.versionid,
      linecountnumeric: this.linecountnumeric,
      validityperiod: this.validityperiod,
      relatedcataloguereference: this.relatedcataloguereference,
      referencedcontract: this.referencedcontract,
      signature: this.signature,
      providerparty: this.providerparty,
      receiverparty: this.receiverparty,
      sellersupplierparty: this.sellersupplierparty,
      contractorcustomerparty: this.contractorcustomerparty,
      tradingterms: this.tradingterms,
      defaultlanguage: this.defaultlanguage,
      catalogueitemspecificationupdateline:
        this.catalogueitemspecificationupdateline,
    };
  }

  static fromJSON(
    json: Catalogueitemspecificationupdate,
  ): CatalogueitemspecificationupdateClass {
    return new CatalogueitemspecificationupdateClass(json);
  }
}
