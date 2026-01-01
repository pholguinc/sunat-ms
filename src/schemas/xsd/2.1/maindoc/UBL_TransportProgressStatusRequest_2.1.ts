// Auto-generated from UBL-TransportProgressStatusRequest-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:TransportProgressStatusRequest-2

import {
  Locationtype,
  Partytype,
  Signaturetype,
  Transportmeanstype,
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
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Transportprogressstatusrequesttype {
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
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportmeans: Transportmeanstype;
  statuslocation?: Locationtype[];
}

export class TransportprogressstatusrequesttypeClass
  implements Transportprogressstatusrequesttype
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
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportmeans: Transportmeanstype;
  statuslocation?: Locationtype[];

  constructor(data: Partial<Transportprogressstatusrequesttype> = {}) {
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
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.transportmeans = data.transportmeans ?? ({} as Transportmeanstype);
    this.statuslocation = data.statuslocation;
  }

  toJSON(): Transportprogressstatusrequesttype {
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
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      transportmeans: this.transportmeans,
      statuslocation: this.statuslocation,
    };
  }

  static fromJSON(
    json: Transportprogressstatusrequesttype,
  ): TransportprogressstatusrequesttypeClass {
    return new TransportprogressstatusrequesttypeClass(json);
  }
}

export interface Transportprogressstatusrequest {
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
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportmeans: Transportmeanstype;
  statuslocation?: Locationtype[];
}

export class TransportprogressstatusrequestClass
  implements Transportprogressstatusrequest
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
  signature?: Signaturetype[];
  senderparty?: Partytype;
  receiverparty?: Partytype;
  transportmeans: Transportmeanstype;
  statuslocation?: Locationtype[];

  constructor(data: Partial<Transportprogressstatusrequest> = {}) {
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
    this.signature = data.signature;
    this.senderparty = data.senderparty;
    this.receiverparty = data.receiverparty;
    this.transportmeans = data.transportmeans ?? ({} as Transportmeanstype);
    this.statuslocation = data.statuslocation;
  }

  toJSON(): Transportprogressstatusrequest {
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
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      transportmeans: this.transportmeans,
      statuslocation: this.statuslocation,
    };
  }

  static fromJSON(
    json: Transportprogressstatusrequest,
  ): TransportprogressstatusrequestClass {
    return new TransportprogressstatusrequestClass(json);
  }
}
