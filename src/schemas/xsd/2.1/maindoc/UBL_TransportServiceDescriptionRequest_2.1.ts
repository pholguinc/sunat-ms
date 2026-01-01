// Auto-generated from UBL-TransportServiceDescriptionRequest-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:TransportServiceDescriptionRequest-2

import {
  Signaturetype,
  Transportationservicetype,
} from '../common/UBL_CommonAggregateComponents_2.1';
import {
  Copyindicatortype,
  Customizationidtype,
  Idtype,
  Issuedatetype,
  Issuetimetype,
  Notetype,
  Partytype,
  Profileexecutionidtype,
  Profileidtype,
  Serviceinformationpreferencecodetype,
  Ublversionidtype,
  Uuidtype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Transportservicedescriptionrequesttype {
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
  serviceinformationpreferencecode?: Serviceinformationpreferencecodetype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportserviceproviderparty?: Partytype;
  transportationservice: Transportationservicetype[];
}

export class TransportservicedescriptionrequesttypeClass
  implements Transportservicedescriptionrequesttype
{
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
  serviceinformationpreferencecode?: Serviceinformationpreferencecodetype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportserviceproviderparty?: Partytype;
  transportationservice: Transportationservicetype[];

  constructor(data: Partial<Transportservicedescriptionrequesttype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime ?? ({} as Issuetimetype);
    this.note = data.note;
    this.serviceinformationpreferencecode =
      data.serviceinformationpreferencecode;
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.transportserviceproviderparty = data.transportserviceproviderparty;
    this.transportationservice = data.transportationservice ?? [];
  }

  toJSON(): Transportservicedescriptionrequesttype {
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
      serviceinformationpreferencecode: this.serviceinformationpreferencecode,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      transportserviceproviderparty: this.transportserviceproviderparty,
      transportationservice: this.transportationservice,
    };
  }

  static fromJSON(
    json: Transportservicedescriptionrequesttype,
  ): TransportservicedescriptionrequesttypeClass {
    return new TransportservicedescriptionrequesttypeClass(json);
  }
}

export interface Transportservicedescriptionrequest {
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
  serviceinformationpreferencecode?: Serviceinformationpreferencecodetype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportserviceproviderparty?: Partytype;
  transportationservice: Transportationservicetype[];
}

export class TransportservicedescriptionrequestClass
  implements Transportservicedescriptionrequest
{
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
  serviceinformationpreferencecode?: Serviceinformationpreferencecodetype;
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportserviceproviderparty?: Partytype;
  transportationservice: Transportationservicetype[];

  constructor(data: Partial<Transportservicedescriptionrequest> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime ?? ({} as Issuetimetype);
    this.note = data.note;
    this.serviceinformationpreferencecode =
      data.serviceinformationpreferencecode;
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.transportserviceproviderparty = data.transportserviceproviderparty;
    this.transportationservice = data.transportationservice ?? [];
  }

  toJSON(): Transportservicedescriptionrequest {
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
      serviceinformationpreferencecode: this.serviceinformationpreferencecode,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      transportserviceproviderparty: this.transportserviceproviderparty,
      transportationservice: this.transportationservice,
    };
  }

  static fromJSON(
    json: Transportservicedescriptionrequest,
  ): TransportservicedescriptionrequestClass {
    return new TransportservicedescriptionrequestClass(json);
  }
}
