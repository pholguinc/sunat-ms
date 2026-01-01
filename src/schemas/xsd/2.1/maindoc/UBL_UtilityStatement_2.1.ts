// Auto-generated from UBL-UtilityStatement-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:UtilityStatement-2

import {
  Documentreferencetype,
  Signaturetype,
  Partytype,
  Customerpartytype,
  Onaccountpaymenttype,
  Subscriberconsumptiontype,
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
  Utilitystatementtypecodetype,
  Notetype,
  Documentcurrencycodetype,
  Accountingcostcodetype,
  Accountingcosttype,
} from '../common/UBL_CommonBasicComponents_2.1';
import { Ublextensionstype } from '../common/UBL_CommonExtensionComponents_2.1';

export interface Utilitystatementtype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  utilitystatementtypecode: Utilitystatementtypecodetype;
  note?: Notetype[];
  documentcurrencycode: Documentcurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  parentdocumentreference: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  customerparty?: Customerpartytype;
  subscriberparty?: Partytype;
  mainonaccountpayment?: Onaccountpaymenttype[];
  subscriberconsumption?: Subscriberconsumptiontype[];
}

export class UtilitystatementtypeClass implements Utilitystatementtype {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  utilitystatementtypecode: Utilitystatementtypecodetype;
  note?: Notetype[];
  documentcurrencycode: Documentcurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  parentdocumentreference: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  customerparty?: Customerpartytype;
  subscriberparty?: Partytype;
  mainonaccountpayment?: Onaccountpaymenttype[];
  subscriberconsumption?: Subscriberconsumptiontype[];

  constructor(data: Partial<Utilitystatementtype> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.utilitystatementtypecode =
      data.utilitystatementtypecode ?? ({} as Utilitystatementtypecodetype);
    this.note = data.note;
    this.documentcurrencycode =
      data.documentcurrencycode ?? ({} as Documentcurrencycodetype);
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.parentdocumentreference =
      data.parentdocumentreference ?? ({} as Documentreferencetype);
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? ({} as Partytype);
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.customerparty = data.customerparty;
    this.subscriberparty = data.subscriberparty;
    this.mainonaccountpayment = data.mainonaccountpayment;
    this.subscriberconsumption = data.subscriberconsumption;
  }

  toJSON(): Utilitystatementtype {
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
      utilitystatementtypecode: this.utilitystatementtypecode,
      note: this.note,
      documentcurrencycode: this.documentcurrencycode,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      parentdocumentreference: this.parentdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      customerparty: this.customerparty,
      subscriberparty: this.subscriberparty,
      mainonaccountpayment: this.mainonaccountpayment,
      subscriberconsumption: this.subscriberconsumption,
    };
  }

  static fromJSON(json: Utilitystatementtype): UtilitystatementtypeClass {
    return new UtilitystatementtypeClass(json);
  }
}

export interface Utilitystatement {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  utilitystatementtypecode: Utilitystatementtypecodetype;
  note?: Notetype[];
  documentcurrencycode: Documentcurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  parentdocumentreference: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  customerparty?: Customerpartytype;
  subscriberparty?: Partytype;
  mainonaccountpayment?: Onaccountpaymenttype[];
  subscriberconsumption?: Subscriberconsumptiontype[];
}

export class UtilitystatementClass implements Utilitystatement {
  ublextensions?: Ublextensionstype;
  ublversionid?: Ublversionidtype;
  customizationid?: Customizationidtype;
  profileid?: Profileidtype;
  profileexecutionid?: Profileexecutionidtype;
  id: Idtype;
  copyindicator?: Copyindicatortype;
  uuid?: Uuidtype;
  issuedate: Issuedatetype;
  issuetime?: Issuetimetype;
  utilitystatementtypecode: Utilitystatementtypecodetype;
  note?: Notetype[];
  documentcurrencycode: Documentcurrencycodetype;
  accountingcostcode?: Accountingcostcodetype;
  accountingcost?: Accountingcosttype;
  parentdocumentreference: Documentreferencetype;
  additionaldocumentreference?: Documentreferencetype[];
  signature?: Signaturetype[];
  senderparty: Partytype;
  receiverparty: Partytype;
  customerparty?: Customerpartytype;
  subscriberparty?: Partytype;
  mainonaccountpayment?: Onaccountpaymenttype[];
  subscriberconsumption?: Subscriberconsumptiontype[];

  constructor(data: Partial<Utilitystatement> = {}) {
    this.ublextensions = data.ublextensions;
    this.ublversionid = data.ublversionid;
    this.customizationid = data.customizationid;
    this.profileid = data.profileid;
    this.profileexecutionid = data.profileexecutionid;
    this.id = data.id ?? ({} as Idtype);
    this.copyindicator = data.copyindicator;
    this.uuid = data.uuid;
    this.issuedate = data.issuedate ?? ({} as Issuedatetype);
    this.issuetime = data.issuetime;
    this.utilitystatementtypecode =
      data.utilitystatementtypecode ?? ({} as Utilitystatementtypecodetype);
    this.note = data.note;
    this.documentcurrencycode =
      data.documentcurrencycode ?? ({} as Documentcurrencycodetype);
    this.accountingcostcode = data.accountingcostcode;
    this.accountingcost = data.accountingcost;
    this.parentdocumentreference =
      data.parentdocumentreference ?? ({} as Documentreferencetype);
    this.additionaldocumentreference = data.additionaldocumentreference;
    this.signature = data.signature;
    this.senderparty = data.senderparty ?? ({} as Partytype);
    this.receiverparty = data.receiverparty ?? ({} as Partytype);
    this.customerparty = data.customerparty;
    this.subscriberparty = data.subscriberparty;
    this.mainonaccountpayment = data.mainonaccountpayment;
    this.subscriberconsumption = data.subscriberconsumption;
  }

  toJSON(): Utilitystatement {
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
      utilitystatementtypecode: this.utilitystatementtypecode,
      note: this.note,
      documentcurrencycode: this.documentcurrencycode,
      accountingcostcode: this.accountingcostcode,
      accountingcost: this.accountingcost,
      parentdocumentreference: this.parentdocumentreference,
      additionaldocumentreference: this.additionaldocumentreference,
      signature: this.signature,
      senderparty: this.senderparty,
      receiverparty: this.receiverparty,
      customerparty: this.customerparty,
      subscriberparty: this.subscriberparty,
      mainonaccountpayment: this.mainonaccountpayment,
      subscriberconsumption: this.subscriberconsumption,
    };
  }

  static fromJSON(json: Utilitystatement): UtilitystatementClass {
    return new UtilitystatementClass(json);
  }
}
