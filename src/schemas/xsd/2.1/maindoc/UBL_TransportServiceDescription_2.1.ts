// Auto-generated from UBL-TransportServiceDescription-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:TransportServiceDescription-2

import {
  Signaturetype,
  Partytype,
  Documentreferencetype,
  Paymenttermstype,
  Periodtype,
  Transportationservicetype,
} from '../common/UBL_CommonAggregateComponents_2.1';
import {
  Ublversionidtype,
  Customizationidtype,
  Profileidtype,
  Profileexecutionidtype,
  Idtype,
  Copyindicatortype,
  Uuidtype,
  Issuedatetype,
  Issuetimetype,
  Notetype,
  Servicenametype,
  Responsecodetype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Transportservicedescriptiontype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  servicename?: Servicenametype;
  responsecode?: Responsecodetype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportservicedescriptionrequestdocumentreference?: Documentreferencetype;
  transportserviceproviderparty?: Partytype;
  servicechargepaymentterms?: Paymenttermstype;
  validityperiod?: Periodtype;
  transportationservice?: Transportationservicetype[];
}

export class TransportservicedescriptiontypeClass
  implements Transportservicedescriptiontype
{
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  servicename?: Servicenametype;
  responsecode?: Responsecodetype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportservicedescriptionrequestdocumentreference?: Documentreferencetype;
  transportserviceproviderparty?: Partytype;
  servicechargepaymentterms?: Paymenttermstype;
  validityperiod?: Periodtype;
  transportationservice?: Transportationservicetype[];

  constructor(data: Partial<Transportservicedescriptiontype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.servicename = data.servicename;
    this.responsecode = data.responsecode;
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.transportservicedescriptionrequestdocumentreference =
      data.transportservicedescriptionrequestdocumentreference;
    this.transportserviceproviderparty = data.transportserviceproviderparty;
    this.servicechargepaymentterms = data.servicechargepaymentterms;
    this.validityperiod = data.validityperiod;
    this.transportationservice = data.transportationservice;
  }

  toJSON(): Transportservicedescriptiontype {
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
      servicename: this.servicename,
      responsecode: this.responsecode,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      transportservicedescriptionrequestdocumentreference:
        this.transportservicedescriptionrequestdocumentreference,
      transportserviceproviderparty: this.transportserviceproviderparty,
      servicechargepaymentterms: this.servicechargepaymentterms,
      validityperiod: this.validityperiod,
      transportationservice: this.transportationservice,
    };
  }

  static fromJSON(
    json: Transportservicedescriptiontype,
  ): TransportservicedescriptiontypeClass {
    return new TransportservicedescriptiontypeClass(json);
  }
}

export interface Transportservicedescription {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  servicename?: Servicenametype;
  responsecode?: Responsecodetype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportservicedescriptionrequestdocumentreference?: Documentreferencetype;
  transportserviceproviderparty?: Partytype;
  servicechargepaymentterms?: Paymenttermstype;
  validityperiod?: Periodtype;
  transportationservice?: Transportationservicetype[];
}

export class TransportservicedescriptionClass
  implements Transportservicedescription
{
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate?: Issuedatetype;
  issuetime?: Issuetimetype;
  note?: Notetype[];
  servicename?: Servicenametype;
  responsecode?: Responsecodetype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportservicedescriptionrequestdocumentreference?: Documentreferencetype;
  transportserviceproviderparty?: Partytype;
  servicechargepaymentterms?: Paymenttermstype;
  validityperiod?: Periodtype;
  transportationservice?: Transportationservicetype[];

  constructor(data: Partial<Transportservicedescription> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate;
    this.issuetime = data.issuetime;
    this.note = data.note;
    this.servicename = data.servicename;
    this.responsecode = data.responsecode;
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.transportservicedescriptionrequestdocumentreference =
      data.transportservicedescriptionrequestdocumentreference;
    this.transportserviceproviderparty = data.transportserviceproviderparty;
    this.servicechargepaymentterms = data.servicechargepaymentterms;
    this.validityperiod = data.validityperiod;
    this.transportationservice = data.transportationservice;
  }

  toJSON(): Transportservicedescription {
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
      servicename: this.servicename,
      responsecode: this.responsecode,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      transportservicedescriptionrequestdocumentreference:
        this.transportservicedescriptionrequestdocumentreference,
      transportserviceproviderparty: this.transportserviceproviderparty,
      servicechargepaymentterms: this.servicechargepaymentterms,
      validityperiod: this.validityperiod,
      transportationservice: this.transportationservice,
    };
  }

  static fromJSON(
    json: Transportservicedescription,
  ): TransportservicedescriptionClass {
    return new TransportservicedescriptionClass(json);
  }
}
