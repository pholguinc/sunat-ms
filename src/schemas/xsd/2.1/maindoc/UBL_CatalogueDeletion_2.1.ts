// Auto-generated from UBL-CatalogueDeletion-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:CatalogueDeletion-2

import {
  Periodtype,
  Cataloguereferencetype,
  Contracttype,
  Signaturetype,
  Partytype,
  Supplierpartytype,
  Customerpartytype,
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
  Effectivedatetype,
  Effectivetimetype,
  Notetype,
  Versionidtype,
  Descriptiontype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Cataloguedeletiontype {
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
  effectivedate?: Effectivedatetype;
  effectivetime?: Effectivetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  description?: Descriptiontype[];
  validityperiod?: Periodtype[];
  deletedcataloguereference: Cataloguereferencetype;
  referencedcontract?: Contracttype[];
  signature?: Signaturetype[];
  receiverparty: Partytype;
  providerparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
}

export class CataloguedeletiontypeClass implements Cataloguedeletiontype {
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
  effectivedate?: Effectivedatetype;
  effectivetime?: Effectivetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  description?: Descriptiontype[];
  validityperiod?: Periodtype[];
  deletedcataloguereference: Cataloguereferencetype;
  referencedcontract?: Contracttype[];
  signature?: Signaturetype[];
  receiverparty: Partytype;
  providerparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;

  constructor(data: Partial<Cataloguedeletiontype> = {}) {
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
    this.effectivedate = data.effectivedate;
    this.effectivetime = data.effectivetime;
    this.note = data.note;
    this.versionid = data.versionid;
    this.description = data.description;
    this.validityperiod = data.validityperiod;
    this.deletedcataloguereference =
      data.deletedcataloguereference ?? ({} as Cataloguereferencetype);
    this.referencedcontract = data.referencedcontract;
    this.signature = data.signature;
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.providerparty = data.providerparty ?? ({} as Partytype);
    this.sellersupplierparty = data.sellersupplierparty;
    this.contractorcustomerparty = data.contractorcustomerparty;
  }

  toJSON(): Cataloguedeletiontype {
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
      effectivedate: this.effectivedate,
      effectivetime: this.effectivetime,
      note: this.note,
      versionid: this.versionid,
      description: this.description,
      validityperiod: this.validityperiod,
      deletedcataloguereference: this.deletedcataloguereference,
      referencedcontract: this.referencedcontract,
      signature: this.signature,
      receiverparty: this.receiverparty,
      providerparty: this.providerparty,
      sellersupplierparty: this.sellersupplierparty,
      contractorcustomerparty: this.contractorcustomerparty,
    };
  }

  static fromJSON(json: Cataloguedeletiontype): CataloguedeletiontypeClass {
    return new CataloguedeletiontypeClass(json);
  }
}

export interface Cataloguedeletion {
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
  effectivedate?: Effectivedatetype;
  effectivetime?: Effectivetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  description?: Descriptiontype[];
  validityperiod?: Periodtype[];
  deletedcataloguereference: Cataloguereferencetype;
  referencedcontract?: Contracttype[];
  signature?: Signaturetype[];
  receiverparty: Partytype;
  providerparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;
}

export class CataloguedeletionClass implements Cataloguedeletion {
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
  effectivedate?: Effectivedatetype;
  effectivetime?: Effectivetimetype;
  note?: Notetype[];
  versionid?: Versionidtype;
  description?: Descriptiontype[];
  validityperiod?: Periodtype[];
  deletedcataloguereference: Cataloguereferencetype;
  referencedcontract?: Contracttype[];
  signature?: Signaturetype[];
  receiverparty: Partytype;
  providerparty: Partytype;
  sellersupplierparty?: Supplierpartytype;
  contractorcustomerparty?: Customerpartytype;

  constructor(data: Partial<Cataloguedeletion> = {}) {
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
    this.effectivedate = data.effectivedate;
    this.effectivetime = data.effectivetime;
    this.note = data.note;
    this.versionid = data.versionid;
    this.description = data.description;
    this.validityperiod = data.validityperiod;
    this.deletedcataloguereference =
      data.deletedcataloguereference ?? ({} as Cataloguereferencetype);
    this.referencedcontract = data.referencedcontract;
    this.signature = data.signature;
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.providerparty = data.providerparty ?? ({} as Partytype);
    this.sellersupplierparty = data.sellersupplierparty;
    this.contractorcustomerparty = data.contractorcustomerparty;
  }

  toJSON(): Cataloguedeletion {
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
      effectivedate: this.effectivedate,
      effectivetime: this.effectivetime,
      note: this.note,
      versionid: this.versionid,
      description: this.description,
      validityperiod: this.validityperiod,
      deletedcataloguereference: this.deletedcataloguereference,
      referencedcontract: this.referencedcontract,
      signature: this.signature,
      receiverparty: this.receiverparty,
      providerparty: this.providerparty,
      sellersupplierparty: this.sellersupplierparty,
      contractorcustomerparty: this.contractorcustomerparty,
    };
  }

  static fromJSON(json: Cataloguedeletion): CataloguedeletionClass {
    return new CataloguedeletionClass(json);
  }
}
