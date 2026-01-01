// Auto-generated from UBL-TransportExecutionPlan-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:TransportExecutionPlan-2

import {
  Partytype,
  Signaturetype,
  Documentreferencetype,
  Contracttype,
  Periodtype,
  Transportationservicetype,
  Locationtype,
  Transportexecutiontermstype,
  Consignmenttype,
} from '../common/UBL_CommonAggregateComponents_2.1';
import {
  Ublversionidtype,
  Customizationidtype,
  Profileidtype,
  Profileexecutionidtype,
  Idtype,
  Versionidtype,
  Copyindicatortype,
  Uuidtype,
  Issuedatetype,
  Issuetimetype,
  Documentstatuscodetype,
  Documentstatusreasoncodetype,
  Documentstatusreasondescriptiontype,
  Notetype,
  Transportuserremarkstype,
  Transportserviceproviderremarkstype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Transportexecutionplantype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  versionid?: Versionidtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  documentstatuscode?: Documentstatuscodetype;
  documentstatusreasoncode?: Documentstatusreasoncodetype;
  documentstatusreasondescription?: Documentstatusreasondescriptiontype[];
  note?: Notetype[];
  transportuserremarks?: Transportuserremarkstype[];
  transportserviceproviderremarks?: Transportserviceproviderremarkstype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportuserparty: Partytype;
  transportserviceproviderparty: Partytype;
  billtoparty?: Partytype;
  signature?: Signaturetype[];
  transportexecutionplanrequestdocumentreference?: Documentreferencetype;
  transportexecutionplandocumentreference?: Documentreferencetype;
  transportservicedescriptiondocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  transportcontract?: Contracttype;
  transportserviceproviderresponserequiredperiod?: Periodtype;
  transportuserresponserequiredperiod?: Periodtype[];
  validityperiod?: Periodtype[];
  maintransportationservice?: Transportationservicetype;
  additionaltransportationservice?: Transportationservicetype[];
  servicestarttimeperiod?: Periodtype;
  serviceendtimeperiod?: Periodtype;
  fromlocation?: Locationtype;
  tolocation?: Locationtype;
  atlocation?: Locationtype;
  transportexecutionterms?: Transportexecutiontermstype;
  consignment: Consignmenttype[];
}

export class TransportexecutionplantypeClass
  implements Transportexecutionplantype
{
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  versionid?: Versionidtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  documentstatuscode?: Documentstatuscodetype;
  documentstatusreasoncode?: Documentstatusreasoncodetype;
  documentstatusreasondescription?: Documentstatusreasondescriptiontype[];
  note?: Notetype[];
  transportuserremarks?: Transportuserremarkstype[];
  transportserviceproviderremarks?: Transportserviceproviderremarkstype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportuserparty: Partytype;
  transportserviceproviderparty: Partytype;
  billtoparty?: Partytype;
  signature?: Signaturetype[];
  transportexecutionplanrequestdocumentreference?: Documentreferencetype;
  transportexecutionplandocumentreference?: Documentreferencetype;
  transportservicedescriptiondocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  transportcontract?: Contracttype;
  transportserviceproviderresponserequiredperiod?: Periodtype;
  transportuserresponserequiredperiod?: Periodtype[];
  validityperiod?: Periodtype[];
  maintransportationservice?: Transportationservicetype;
  additionaltransportationservice?: Transportationservicetype[];
  servicestarttimeperiod?: Periodtype;
  serviceendtimeperiod?: Periodtype;
  fromlocation?: Locationtype;
  tolocation?: Locationtype;
  atlocation?: Locationtype;
  transportexecutionterms?: Transportexecutiontermstype;
  consignment: Consignmenttype[];

  constructor(data: Partial<Transportexecutionplantype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.versionid = data.versionid;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.documentstatuscode = data.documentstatuscode;
    this.documentstatusreasoncode = data.documentstatusreasoncode;
    this.documentstatusreasondescription = data.documentstatusreasondescription;
    this.note = data.note;
    this.transportuserremarks = data.transportuserremarks;
    this.transportserviceproviderremarks = data.transportserviceproviderremarks;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.transportuserparty = data.transportuserparty ?? ({} as Partytype);
    this.transportserviceproviderparty =
      data.transportserviceproviderparty ?? ({} as Partytype);
    this.billtoparty = data.billtoparty;
    this.signature = data.signature;
    this.transportexecutionplanrequestdocumentreference =
      data.transportexecutionplanrequestdocumentreference;
    this.transportexecutionplandocumentreference =
      data.transportexecutionplandocumentreference;
    this.transportservicedescriptiondocumentreference =
      data.transportservicedescriptiondocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.transportcontract = data.transportcontract;
    this.transportserviceproviderresponserequiredperiod =
      data.transportserviceproviderresponserequiredperiod;
    this.transportuserresponserequiredperiod =
      data.transportuserresponserequiredperiod;
    this.validityperiod = data.validityperiod;
    this.maintransportationservice = data.maintransportationservice;
    this.additionaltransportationservice = data.additionaltransportationservice;
    this.servicestarttimeperiod = data.servicestarttimeperiod;
    this.serviceendtimeperiod = data.serviceendtimeperiod;
    this.fromlocation = data.fromlocation;
    this.tolocation = data.tolocation;
    this.atlocation = data.atlocation;
    this.transportexecutionterms = data.transportexecutionterms;
    this.consignment = data.consignment ?? [];
  }

  toJSON(): Transportexecutionplantype {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      versionid: this.versionid,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      documentstatuscode: this.documentstatuscode,
      documentstatusreasoncode: this.documentstatusreasoncode,
      documentstatusreasondescription: this.documentstatusreasondescription,
      note: this.note,
      transportuserremarks: this.transportuserremarks,
      transportserviceproviderremarks: this.transportserviceproviderremarks,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      transportuserparty: this.transportuserparty,
      transportserviceproviderparty: this.transportserviceproviderparty,
      billtoparty: this.billtoparty,
      signature: this.signature,
      transportexecutionplanrequestdocumentreference:
        this.transportexecutionplanrequestdocumentreference,
      transportexecutionplandocumentreference:
        this.transportexecutionplandocumentreference,
      transportservicedescriptiondocumentreference:
        this.transportservicedescriptiondocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      transportcontract: this.transportcontract,
      transportserviceproviderresponserequiredperiod:
        this.transportserviceproviderresponserequiredperiod,
      transportuserresponserequiredperiod:
        this.transportuserresponserequiredperiod,
      validityperiod: this.validityperiod,
      maintransportationservice: this.maintransportationservice,
      additionaltransportationservice: this.additionaltransportationservice,
      servicestarttimeperiod: this.servicestarttimeperiod,
      serviceendtimeperiod: this.serviceendtimeperiod,
      fromlocation: this.fromlocation,
      tolocation: this.tolocation,
      atlocation: this.atlocation,
      transportexecutionterms: this.transportexecutionterms,
      consignment: this.consignment,
    };
  }

  static fromJSON(
    json: Transportexecutionplantype,
  ): TransportexecutionplantypeClass {
    return new TransportexecutionplantypeClass(json);
  }
}

export interface Transportexecutionplan {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  versionid?: Versionidtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  documentstatuscode?: Documentstatuscodetype;
  documentstatusreasoncode?: Documentstatusreasoncodetype;
  documentstatusreasondescription?: Documentstatusreasondescriptiontype[];
  note?: Notetype[];
  transportuserremarks?: Transportuserremarkstype[];
  transportserviceproviderremarks?: Transportserviceproviderremarkstype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportuserparty: Partytype;
  transportserviceproviderparty: Partytype;
  billtoparty?: Partytype;
  signature?: Signaturetype[];
  transportexecutionplanrequestdocumentreference?: Documentreferencetype;
  transportexecutionplandocumentreference?: Documentreferencetype;
  transportservicedescriptiondocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  transportcontract?: Contracttype;
  transportserviceproviderresponserequiredperiod?: Periodtype;
  transportuserresponserequiredperiod?: Periodtype[];
  validityperiod?: Periodtype[];
  maintransportationservice?: Transportationservicetype;
  additionaltransportationservice?: Transportationservicetype[];
  servicestarttimeperiod?: Periodtype;
  serviceendtimeperiod?: Periodtype;
  fromlocation?: Locationtype;
  tolocation?: Locationtype;
  atlocation?: Locationtype;
  transportexecutionterms?: Transportexecutiontermstype;
  consignment: Consignmenttype[];
}

export class TransportexecutionplanClass implements Transportexecutionplan {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  versionid?: Versionidtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  documentstatuscode?: Documentstatuscodetype;
  documentstatusreasoncode?: Documentstatusreasoncodetype;
  documentstatusreasondescription?: Documentstatusreasondescriptiontype[];
  note?: Notetype[];
  transportuserremarks?: Transportuserremarkstype[];
  transportserviceproviderremarks?: Transportserviceproviderremarkstype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportuserparty: Partytype;
  transportserviceproviderparty: Partytype;
  billtoparty?: Partytype;
  signature?: Signaturetype[];
  transportexecutionplanrequestdocumentreference?: Documentreferencetype;
  transportexecutionplandocumentreference?: Documentreferencetype;
  transportservicedescriptiondocumentreference?: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  transportcontract?: Contracttype;
  transportserviceproviderresponserequiredperiod?: Periodtype;
  transportuserresponserequiredperiod?: Periodtype[];
  validityperiod?: Periodtype[];
  maintransportationservice?: Transportationservicetype;
  additionaltransportationservice?: Transportationservicetype[];
  servicestarttimeperiod?: Periodtype;
  serviceendtimeperiod?: Periodtype;
  fromlocation?: Locationtype;
  tolocation?: Locationtype;
  atlocation?: Locationtype;
  transportexecutionterms?: Transportexecutiontermstype;
  consignment: Consignmenttype[];

  constructor(data: Partial<Transportexecutionplan> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.versionid = data.versionid;
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.documentstatuscode = data.documentstatuscode;
    this.documentstatusreasoncode = data.documentstatusreasoncode;
    this.documentstatusreasondescription = data.documentstatusreasondescription;
    this.note = data.note;
    this.transportuserremarks = data.transportuserremarks;
    this.transportserviceproviderremarks = data.transportserviceproviderremarks;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.transportuserparty = data.transportuserparty ?? ({} as Partytype);
    this.transportserviceproviderparty =
      data.transportserviceproviderparty ?? ({} as Partytype);
    this.billtoparty = data.billtoparty;
    this.signature = data.signature;
    this.transportexecutionplanrequestdocumentreference =
      data.transportexecutionplanrequestdocumentreference;
    this.transportexecutionplandocumentreference =
      data.transportexecutionplandocumentreference;
    this.transportservicedescriptiondocumentreference =
      data.transportservicedescriptiondocumentreference;
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.transportcontract = data.transportcontract;
    this.transportserviceproviderresponserequiredperiod =
      data.transportserviceproviderresponserequiredperiod;
    this.transportuserresponserequiredperiod =
      data.transportuserresponserequiredperiod;
    this.validityperiod = data.validityperiod;
    this.maintransportationservice = data.maintransportationservice;
    this.additionaltransportationservice = data.additionaltransportationservice;
    this.servicestarttimeperiod = data.servicestarttimeperiod;
    this.serviceendtimeperiod = data.serviceendtimeperiod;
    this.fromlocation = data.fromlocation;
    this.tolocation = data.tolocation;
    this.atlocation = data.atlocation;
    this.transportexecutionterms = data.transportexecutionterms;
    this.consignment = data.consignment ?? [];
  }

  toJSON(): Transportexecutionplan {
    return {
      ublextensions: this.ublextensions,
      ublversionid: this.ublversionid,
      customizationid: this.customizationid,
      profileid: this.profileid,
      profileexecutionid: this.profileexecutionid,
      id: this.id,
      versionid: this.versionid,
      copyindicator: this.copyindicator,
      uuid: this.uuid,
      issuedate: this.issuedate,
      issuetime: this.issuetime,
      documentstatuscode: this.documentstatuscode,
      documentstatusreasoncode: this.documentstatusreasoncode,
      documentstatusreasondescription: this.documentstatusreasondescription,
      note: this.note,
      transportuserremarks: this.transportuserremarks,
      transportserviceproviderremarks: this.transportserviceproviderremarks,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      transportuserparty: this.transportuserparty,
      transportserviceproviderparty: this.transportserviceproviderparty,
      billtoparty: this.billtoparty,
      signature: this.signature,
      transportexecutionplanrequestdocumentreference:
        this.transportexecutionplanrequestdocumentreference,
      transportexecutionplandocumentreference:
        this.transportexecutionplandocumentreference,
      transportservicedescriptiondocumentreference:
        this.transportservicedescriptiondocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      transportcontract: this.transportcontract,
      transportserviceproviderresponserequiredperiod:
        this.transportserviceproviderresponserequiredperiod,
      transportuserresponserequiredperiod:
        this.transportuserresponserequiredperiod,
      validityperiod: this.validityperiod,
      maintransportationservice: this.maintransportationservice,
      additionaltransportationservice: this.additionaltransportationservice,
      servicestarttimeperiod: this.servicestarttimeperiod,
      serviceendtimeperiod: this.serviceendtimeperiod,
      fromlocation: this.fromlocation,
      tolocation: this.tolocation,
      atlocation: this.atlocation,
      transportexecutionterms: this.transportexecutionterms,
      consignment: this.consignment,
    };
  }

  static fromJSON(json: Transportexecutionplan): TransportexecutionplanClass {
    return new TransportexecutionplanClass(json);
  }
}
