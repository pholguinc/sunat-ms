// Auto-generated from UBL-GoodsItemItinerary-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:GoodsItemItinerary-2

import { Signaturetype, Partytype, Consignmenttype, Transportequipmenttype, Packagetype, Goodsitemtype, Transportationsegmenttype } from "../common/UBL_CommonAggregateComponents_2.1";
import { Ublversionidtype, Customizationidtype, Profileidtype, Profileexecutionidtype, Idtype, Copyindicatortype, Uuidtype, Issuedatetype, Issuetimetype, Notetype, Versionidtype, Transportexecutionplanreferenceidtype } from "../common/UBL_CommonBasicComponents_2.1";
import { Ublextensionstype } from "../common/UBL_CommonExtensionComponents_2.1";

export interface Goodsitemitinerarytype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime: Issuetimetype;
  note?: Notetype[];
  versionid: Versionidtype;
  transportexecutionplanreferenceid: Transportexecutionplanreferenceidtype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  referencedconsignment?: Consignmenttype[];
  referencedtransportequipment?: Transportequipmenttype[];
  referencedpackage?: Packagetype[];
  referencedgoodsitem?: Goodsitemtype[];
  transportationsegment: Transportationsegmenttype[];
}


export class GoodsitemitinerarytypeClass implements Goodsitemitinerarytype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime: Issuetimetype;
  note?: Notetype[];
  versionid: Versionidtype;
  transportexecutionplanreferenceid: Transportexecutionplanreferenceidtype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  referencedconsignment?: Consignmenttype[];
  referencedtransportequipment?: Transportequipmenttype[];
  referencedpackage?: Packagetype[];
  referencedgoodsitem?: Goodsitemtype[];
  transportationsegment: Transportationsegmenttype[];

  constructor(data: Partial<Goodsitemitinerarytype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime ?? {} as Issuetimetype;
    this.note = data.note;
    this.versionid = data.versionid ?? {} as Versionidtype;
    this.transportexecutionplanreferenceid = data.transportexecutionplanreferenceid ?? {} as Transportexecutionplanreferenceidtype;
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.referencedconsignment = data.referencedconsignment;
    this.referencedtransportequipment = data.referencedtransportequipment;
    this.referencedpackage = data.referencedpackage;
    this.referencedgoodsitem = data.referencedgoodsitem;
    this.transportationsegment = data.transportationsegment ?? [];
  }

  toJSON(): Goodsitemitinerarytype {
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
      versionid: this.versionid,
      transportexecutionplanreferenceid: this.transportexecutionplanreferenceid,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      referencedconsignment: this.referencedconsignment,
      referencedtransportequipment: this.referencedtransportequipment,
      referencedpackage: this.referencedpackage,
      referencedgoodsitem: this.referencedgoodsitem,
      transportationsegment: this.transportationsegment,
    };
  }

  static fromJSON(json: Goodsitemitinerarytype): GoodsitemitinerarytypeClass {
    return new GoodsitemitinerarytypeClass(json);
  }
}

export interface Goodsitemitinerary {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime: Issuetimetype;
  note?: Notetype[];
  versionid: Versionidtype;
  transportexecutionplanreferenceid: Transportexecutionplanreferenceidtype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  referencedconsignment?: Consignmenttype[];
  referencedtransportequipment?: Transportequipmenttype[];
  referencedpackage?: Packagetype[];
  referencedgoodsitem?: Goodsitemtype[];
  transportationsegment: Transportationsegmenttype[];
}


export class GoodsitemitineraryClass implements Goodsitemitinerary {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime: Issuetimetype;
  note?: Notetype[];
  versionid: Versionidtype;
  transportexecutionplanreferenceid: Transportexecutionplanreferenceidtype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  referencedconsignment?: Consignmenttype[];
  referencedtransportequipment?: Transportequipmenttype[];
  referencedpackage?: Packagetype[];
  referencedgoodsitem?: Goodsitemtype[];
  transportationsegment: Transportationsegmenttype[];

  constructor(data: Partial<Goodsitemitinerary> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? {} as Idtype;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? {} as Issuedatetype;
    this.issuetime = data.issuetime ?? {} as Issuetimetype;
    this.note = data.note;
    this.versionid = data.versionid ?? {} as Versionidtype;
    this.transportexecutionplanreferenceid = data.transportexecutionplanreferenceid ?? {} as Transportexecutionplanreferenceidtype;
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.referencedconsignment = data.referencedconsignment;
    this.referencedtransportequipment = data.referencedtransportequipment;
    this.referencedpackage = data.referencedpackage;
    this.referencedgoodsitem = data.referencedgoodsitem;
    this.transportationsegment = data.transportationsegment ?? [];
  }

  toJSON(): Goodsitemitinerary {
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
      versionid: this.versionid,
      transportexecutionplanreferenceid: this.transportexecutionplanreferenceid,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      referencedconsignment: this.referencedconsignment,
      referencedtransportequipment: this.referencedtransportequipment,
      referencedpackage: this.referencedpackage,
      referencedgoodsitem: this.referencedgoodsitem,
      transportationsegment: this.transportationsegment,
    };
  }

  static fromJSON(json: Goodsitemitinerary): GoodsitemitineraryClass {
    return new GoodsitemitineraryClass(json);
  }
}
