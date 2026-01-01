// Auto-generated from UBL-CommonBasicComponents-2.0.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2

export interface Acceptedindicatortype {
}


export class AcceptedindicatortypeClass implements Acceptedindicatortype {

  constructor(data: Partial<Acceptedindicatortype> = {}) {
  }

  toJSON(): Acceptedindicatortype {
    return {
    };
  }

  static fromJSON(json: Acceptedindicatortype): AcceptedindicatortypeClass {
    return new AcceptedindicatortypeClass(json);
  }
}

export interface Accountidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class AccountidtypeClass implements Accountidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Accountidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Accountidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Accountidtype): AccountidtypeClass {
    return new AccountidtypeClass(json);
  }
}

export interface Accountingcosttype {
  languageid?: any;
}


export class AccountingcosttypeClass implements Accountingcosttype {
  languageid?: any;

  constructor(data: Partial<Accountingcosttype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Accountingcosttype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Accountingcosttype): AccountingcosttypeClass {
    return new AccountingcosttypeClass(json);
  }
}

export interface Accountingcostcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class AccountingcostcodetypeClass implements Accountingcostcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Accountingcostcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Accountingcostcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Accountingcostcodetype): AccountingcostcodetypeClass {
    return new AccountingcostcodetypeClass(json);
  }
}

export interface Accountnumberidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class AccountnumberidtypeClass implements Accountnumberidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Accountnumberidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Accountnumberidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Accountnumberidtype): AccountnumberidtypeClass {
    return new AccountnumberidtypeClass(json);
  }
}

export interface Accounttypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class AccounttypecodetypeClass implements Accounttypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Accounttypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Accounttypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Accounttypecodetype): AccounttypecodetypeClass {
    return new AccounttypecodetypeClass(json);
  }
}

export interface Actioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ActioncodetypeClass implements Actioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Actioncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Actioncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Actioncodetype): ActioncodetypeClass {
    return new ActioncodetypeClass(json);
  }
}

export interface Actualdeliverydatetype {
}


export class ActualdeliverydatetypeClass implements Actualdeliverydatetype {

  constructor(data: Partial<Actualdeliverydatetype> = {}) {
  }

  toJSON(): Actualdeliverydatetype {
    return {
    };
  }

  static fromJSON(json: Actualdeliverydatetype): ActualdeliverydatetypeClass {
    return new ActualdeliverydatetypeClass(json);
  }
}

export interface Actualdeliverytimetype {
}


export class ActualdeliverytimetypeClass implements Actualdeliverytimetype {

  constructor(data: Partial<Actualdeliverytimetype> = {}) {
  }

  toJSON(): Actualdeliverytimetype {
    return {
    };
  }

  static fromJSON(json: Actualdeliverytimetype): ActualdeliverytimetypeClass {
    return new ActualdeliverytimetypeClass(json);
  }
}

export interface Actualdespatchdatetype {
}


export class ActualdespatchdatetypeClass implements Actualdespatchdatetype {

  constructor(data: Partial<Actualdespatchdatetype> = {}) {
  }

  toJSON(): Actualdespatchdatetype {
    return {
    };
  }

  static fromJSON(json: Actualdespatchdatetype): ActualdespatchdatetypeClass {
    return new ActualdespatchdatetypeClass(json);
  }
}

export interface Actualdespatchtimetype {
}


export class ActualdespatchtimetypeClass implements Actualdespatchtimetype {

  constructor(data: Partial<Actualdespatchtimetype> = {}) {
  }

  toJSON(): Actualdespatchtimetype {
    return {
    };
  }

  static fromJSON(json: Actualdespatchtimetype): ActualdespatchtimetypeClass {
    return new ActualdespatchtimetypeClass(json);
  }
}

export interface Additionalaccountidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class AdditionalaccountidtypeClass implements Additionalaccountidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Additionalaccountidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Additionalaccountidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Additionalaccountidtype): AdditionalaccountidtypeClass {
    return new AdditionalaccountidtypeClass(json);
  }
}

export interface Additionalinformationtype {
  languageid?: any;
}


export class AdditionalinformationtypeClass implements Additionalinformationtype {
  languageid?: any;

  constructor(data: Partial<Additionalinformationtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Additionalinformationtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Additionalinformationtype): AdditionalinformationtypeClass {
    return new AdditionalinformationtypeClass(json);
  }
}

export interface Additionalstreetnametype {
  languageid?: any;
}


export class AdditionalstreetnametypeClass implements Additionalstreetnametype {
  languageid?: any;

  constructor(data: Partial<Additionalstreetnametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Additionalstreetnametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Additionalstreetnametype): AdditionalstreetnametypeClass {
    return new AdditionalstreetnametypeClass(json);
  }
}

export interface Addressformatcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class AddressformatcodetypeClass implements Addressformatcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Addressformatcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Addressformatcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Addressformatcodetype): AddressformatcodetypeClass {
    return new AddressformatcodetypeClass(json);
  }
}

export interface Addresstypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class AddresstypecodetypeClass implements Addresstypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Addresstypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Addresstypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Addresstypecodetype): AddresstypecodetypeClass {
    return new AddresstypecodetypeClass(json);
  }
}

export interface Advaloremindicatortype {
}


export class AdvaloremindicatortypeClass implements Advaloremindicatortype {

  constructor(data: Partial<Advaloremindicatortype> = {}) {
  }

  toJSON(): Advaloremindicatortype {
    return {
    };
  }

  static fromJSON(json: Advaloremindicatortype): AdvaloremindicatortypeClass {
    return new AdvaloremindicatortypeClass(json);
  }
}

export interface Agencyidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class AgencyidtypeClass implements Agencyidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Agencyidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Agencyidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Agencyidtype): AgencyidtypeClass {
    return new AgencyidtypeClass(json);
  }
}

export interface Agencynametype {
  languageid?: any;
}


export class AgencynametypeClass implements Agencynametype {
  languageid?: any;

  constructor(data: Partial<Agencynametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Agencynametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Agencynametype): AgencynametypeClass {
    return new AgencynametypeClass(json);
  }
}

export interface Aircraftidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class AircraftidtypeClass implements Aircraftidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Aircraftidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Aircraftidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Aircraftidtype): AircraftidtypeClass {
    return new AircraftidtypeClass(json);
  }
}

export interface Allowancechargereasontype {
  languageid?: any;
}


export class AllowancechargereasontypeClass implements Allowancechargereasontype {
  languageid?: any;

  constructor(data: Partial<Allowancechargereasontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Allowancechargereasontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Allowancechargereasontype): AllowancechargereasontypeClass {
    return new AllowancechargereasontypeClass(json);
  }
}

export interface Allowancechargereasoncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class AllowancechargereasoncodetypeClass implements Allowancechargereasoncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Allowancechargereasoncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Allowancechargereasoncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Allowancechargereasoncodetype): AllowancechargereasoncodetypeClass {
    return new AllowancechargereasoncodetypeClass(json);
  }
}

export interface Allowancetotalamounttype {
  currencyid: any;
}


export class AllowancetotalamounttypeClass implements Allowancetotalamounttype {
  currencyid: any;

  constructor(data: Partial<Allowancetotalamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Allowancetotalamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Allowancetotalamounttype): AllowancetotalamounttypeClass {
    return new AllowancetotalamounttypeClass(json);
  }
}

export interface Amounttype {
  currencyid: any;
}


export class AmounttypeClass implements Amounttype {
  currencyid: any;

  constructor(data: Partial<Amounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Amounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Amounttype): AmounttypeClass {
    return new AmounttypeClass(json);
  }
}

export interface Applicationidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ApplicationidtypeClass implements Applicationidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Applicationidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Applicationidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Applicationidtype): ApplicationidtypeClass {
    return new ApplicationidtypeClass(json);
  }
}

export interface Applicationstatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ApplicationstatuscodetypeClass implements Applicationstatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Applicationstatuscodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Applicationstatuscodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Applicationstatuscodetype): ApplicationstatuscodetypeClass {
    return new ApplicationstatuscodetypeClass(json);
  }
}

export interface Approvalstatustype {
  languageid?: any;
}


export class ApprovalstatustypeClass implements Approvalstatustype {
  languageid?: any;

  constructor(data: Partial<Approvalstatustype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Approvalstatustype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Approvalstatustype): ApprovalstatustypeClass {
    return new ApprovalstatustypeClass(json);
  }
}

export interface Attributeidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class AttributeidtypeClass implements Attributeidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Attributeidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Attributeidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Attributeidtype): AttributeidtypeClass {
    return new AttributeidtypeClass(json);
  }
}

export interface Backorderallowedindicatortype {
}


export class BackorderallowedindicatortypeClass implements Backorderallowedindicatortype {

  constructor(data: Partial<Backorderallowedindicatortype> = {}) {
  }

  toJSON(): Backorderallowedindicatortype {
    return {
    };
  }

  static fromJSON(json: Backorderallowedindicatortype): BackorderallowedindicatortypeClass {
    return new BackorderallowedindicatortypeClass(json);
  }
}

export interface Backorderquantitytype {
  unitcode?: any;
}


export class BackorderquantitytypeClass implements Backorderquantitytype {
  unitcode?: any;

  constructor(data: Partial<Backorderquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Backorderquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Backorderquantitytype): BackorderquantitytypeClass {
    return new BackorderquantitytypeClass(json);
  }
}

export interface Backorderreasontype {
  languageid?: any;
}


export class BackorderreasontypeClass implements Backorderreasontype {
  languageid?: any;

  constructor(data: Partial<Backorderreasontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Backorderreasontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Backorderreasontype): BackorderreasontypeClass {
    return new BackorderreasontypeClass(json);
  }
}

export interface Balanceamounttype {
  currencyid: any;
}


export class BalanceamounttypeClass implements Balanceamounttype {
  currencyid: any;

  constructor(data: Partial<Balanceamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Balanceamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Balanceamounttype): BalanceamounttypeClass {
    return new BalanceamounttypeClass(json);
  }
}

export interface Balancebroughtforwardindicatortype {
}


export class BalancebroughtforwardindicatortypeClass implements Balancebroughtforwardindicatortype {

  constructor(data: Partial<Balancebroughtforwardindicatortype> = {}) {
  }

  toJSON(): Balancebroughtforwardindicatortype {
    return {
    };
  }

  static fromJSON(json: Balancebroughtforwardindicatortype): BalancebroughtforwardindicatortypeClass {
    return new BalancebroughtforwardindicatortypeClass(json);
  }
}

export interface Baseamounttype {
  currencyid: any;
}


export class BaseamounttypeClass implements Baseamounttype {
  currencyid: any;

  constructor(data: Partial<Baseamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Baseamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Baseamounttype): BaseamounttypeClass {
    return new BaseamounttypeClass(json);
  }
}

export interface Basequantitytype {
  unitcode?: any;
}


export class BasequantitytypeClass implements Basequantitytype {
  unitcode?: any;

  constructor(data: Partial<Basequantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Basequantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Basequantitytype): BasequantitytypeClass {
    return new BasequantitytypeClass(json);
  }
}

export interface Baseunitmeasuretype {
  unitcode: any;
}


export class BaseunitmeasuretypeClass implements Baseunitmeasuretype {
  unitcode: any;

  constructor(data: Partial<Baseunitmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Baseunitmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Baseunitmeasuretype): BaseunitmeasuretypeClass {
    return new BaseunitmeasuretypeClass(json);
  }
}

export interface Batchquantitytype {
  unitcode?: any;
}


export class BatchquantitytypeClass implements Batchquantitytype {
  unitcode?: any;

  constructor(data: Partial<Batchquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Batchquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Batchquantitytype): BatchquantitytypeClass {
    return new BatchquantitytypeClass(json);
  }
}

export interface Blocknametype {
  languageid?: any;
}


export class BlocknametypeClass implements Blocknametype {
  languageid?: any;

  constructor(data: Partial<Blocknametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Blocknametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Blocknametype): BlocknametypeClass {
    return new BlocknametypeClass(json);
  }
}

export interface Brandnametype {
  languageid?: any;
}


export class BrandnametypeClass implements Brandnametype {
  languageid?: any;

  constructor(data: Partial<Brandnametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Brandnametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Brandnametype): BrandnametypeClass {
    return new BrandnametypeClass(json);
  }
}

export interface Buildingnametype {
  languageid?: any;
}


export class BuildingnametypeClass implements Buildingnametype {
  languageid?: any;

  constructor(data: Partial<Buildingnametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Buildingnametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Buildingnametype): BuildingnametypeClass {
    return new BuildingnametypeClass(json);
  }
}

export interface Buildingnumbertype {
  languageid?: any;
}


export class BuildingnumbertypeClass implements Buildingnumbertype {
  languageid?: any;

  constructor(data: Partial<Buildingnumbertype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Buildingnumbertype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Buildingnumbertype): BuildingnumbertypeClass {
    return new BuildingnumbertypeClass(json);
  }
}

export interface Calculationratetype {
}


export class CalculationratetypeClass implements Calculationratetype {

  constructor(data: Partial<Calculationratetype> = {}) {
  }

  toJSON(): Calculationratetype {
    return {
    };
  }

  static fromJSON(json: Calculationratetype): CalculationratetypeClass {
    return new CalculationratetypeClass(json);
  }
}

export interface Calculationsequencenumerictype {
}


export class CalculationsequencenumerictypeClass implements Calculationsequencenumerictype {

  constructor(data: Partial<Calculationsequencenumerictype> = {}) {
  }

  toJSON(): Calculationsequencenumerictype {
    return {
    };
  }

  static fromJSON(json: Calculationsequencenumerictype): CalculationsequencenumerictypeClass {
    return new CalculationsequencenumerictypeClass(json);
  }
}

export interface Cancellationnotetype {
  languageid?: any;
}


export class CancellationnotetypeClass implements Cancellationnotetype {
  languageid?: any;

  constructor(data: Partial<Cancellationnotetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Cancellationnotetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Cancellationnotetype): CancellationnotetypeClass {
    return new CancellationnotetypeClass(json);
  }
}

export interface Canonicalizationmethodtype {
  languageid?: any;
}


export class CanonicalizationmethodtypeClass implements Canonicalizationmethodtype {
  languageid?: any;

  constructor(data: Partial<Canonicalizationmethodtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Canonicalizationmethodtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Canonicalizationmethodtype): CanonicalizationmethodtypeClass {
    return new CanonicalizationmethodtypeClass(json);
  }
}

export interface Cardchipcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CardchipcodetypeClass implements Cardchipcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Cardchipcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Cardchipcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Cardchipcodetype): CardchipcodetypeClass {
    return new CardchipcodetypeClass(json);
  }
}

export interface Cardtypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CardtypecodetypeClass implements Cardtypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Cardtypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Cardtypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Cardtypecodetype): CardtypecodetypeClass {
    return new CardtypecodetypeClass(json);
  }
}

export interface Cargotypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CargotypecodetypeClass implements Cargotypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Cargotypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Cargotypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Cargotypecodetype): CargotypecodetypeClass {
    return new CargotypecodetypeClass(json);
  }
}

export interface Carrierassignedidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class CarrierassignedidtypeClass implements Carrierassignedidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Carrierassignedidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Carrierassignedidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Carrierassignedidtype): CarrierassignedidtypeClass {
    return new CarrierassignedidtypeClass(json);
  }
}

export interface Catalogueindicatortype {
}


export class CatalogueindicatortypeClass implements Catalogueindicatortype {

  constructor(data: Partial<Catalogueindicatortype> = {}) {
  }

  toJSON(): Catalogueindicatortype {
    return {
    };
  }

  static fromJSON(json: Catalogueindicatortype): CatalogueindicatortypeClass {
    return new CatalogueindicatortypeClass(json);
  }
}

export interface Categorynametype {
  languageid?: any;
}


export class CategorynametypeClass implements Categorynametype {
  languageid?: any;

  constructor(data: Partial<Categorynametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Categorynametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Categorynametype): CategorynametypeClass {
    return new CategorynametypeClass(json);
  }
}

export interface Certificatetypetype {
  languageid?: any;
}


export class CertificatetypetypeClass implements Certificatetypetype {
  languageid?: any;

  constructor(data: Partial<Certificatetypetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Certificatetypetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Certificatetypetype): CertificatetypetypeClass {
    return new CertificatetypetypeClass(json);
  }
}

export interface Channeltype {
  languageid?: any;
}


export class ChanneltypeClass implements Channeltype {
  languageid?: any;

  constructor(data: Partial<Channeltype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Channeltype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Channeltype): ChanneltypeClass {
    return new ChanneltypeClass(json);
  }
}

export interface Channelcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ChannelcodetypeClass implements Channelcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Channelcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Channelcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Channelcodetype): ChannelcodetypeClass {
    return new ChannelcodetypeClass(json);
  }
}

export interface Chargeableweightmeasuretype {
  unitcode: any;
}


export class ChargeableweightmeasuretypeClass implements Chargeableweightmeasuretype {
  unitcode: any;

  constructor(data: Partial<Chargeableweightmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Chargeableweightmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Chargeableweightmeasuretype): ChargeableweightmeasuretypeClass {
    return new ChargeableweightmeasuretypeClass(json);
  }
}

export interface Chargeindicatortype {
}


export class ChargeindicatortypeClass implements Chargeindicatortype {

  constructor(data: Partial<Chargeindicatortype> = {}) {
  }

  toJSON(): Chargeindicatortype {
    return {
    };
  }

  static fromJSON(json: Chargeindicatortype): ChargeindicatortypeClass {
    return new ChargeindicatortypeClass(json);
  }
}

export interface Chargetotalamounttype {
  currencyid: any;
}


export class ChargetotalamounttypeClass implements Chargetotalamounttype {
  currencyid: any;

  constructor(data: Partial<Chargetotalamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Chargetotalamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Chargetotalamounttype): ChargetotalamounttypeClass {
    return new ChargetotalamounttypeClass(json);
  }
}

export interface Chipapplicationidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ChipapplicationidtypeClass implements Chipapplicationidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Chipapplicationidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Chipapplicationidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Chipapplicationidtype): ChipapplicationidtypeClass {
    return new ChipapplicationidtypeClass(json);
  }
}

export interface Citynametype {
  languageid?: any;
}


export class CitynametypeClass implements Citynametype {
  languageid?: any;

  constructor(data: Partial<Citynametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Citynametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Citynametype): CitynametypeClass {
    return new CitynametypeClass(json);
  }
}

export interface Citysubdivisionnametype {
  languageid?: any;
}


export class CitysubdivisionnametypeClass implements Citysubdivisionnametype {
  languageid?: any;

  constructor(data: Partial<Citysubdivisionnametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Citysubdivisionnametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Citysubdivisionnametype): CitysubdivisionnametypeClass {
    return new CitysubdivisionnametypeClass(json);
  }
}

export interface Classifiedindicatortype {
}


export class ClassifiedindicatortypeClass implements Classifiedindicatortype {

  constructor(data: Partial<Classifiedindicatortype> = {}) {
  }

  toJSON(): Classifiedindicatortype {
    return {
    };
  }

  static fromJSON(json: Classifiedindicatortype): ClassifiedindicatortypeClass {
    return new ClassifiedindicatortypeClass(json);
  }
}

export interface Codevaluetype {
  languageid?: any;
}


export class CodevaluetypeClass implements Codevaluetype {
  languageid?: any;

  constructor(data: Partial<Codevaluetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Codevaluetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Codevaluetype): CodevaluetypeClass {
    return new CodevaluetypeClass(json);
  }
}

export interface Commoditycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CommoditycodetypeClass implements Commoditycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Commoditycodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Commoditycodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Commoditycodetype): CommoditycodetypeClass {
    return new CommoditycodetypeClass(json);
  }
}

export interface Companyidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class CompanyidtypeClass implements Companyidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Companyidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Companyidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Companyidtype): CompanyidtypeClass {
    return new CompanyidtypeClass(json);
  }
}

export interface Completionindicatortype {
}


export class CompletionindicatortypeClass implements Completionindicatortype {

  constructor(data: Partial<Completionindicatortype> = {}) {
  }

  toJSON(): Completionindicatortype {
    return {
    };
  }

  static fromJSON(json: Completionindicatortype): CompletionindicatortypeClass {
    return new CompletionindicatortypeClass(json);
  }
}

export interface Conditiontype {
  languageid?: any;
}


export class ConditiontypeClass implements Conditiontype {
  languageid?: any;

  constructor(data: Partial<Conditiontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Conditiontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Conditiontype): ConditiontypeClass {
    return new ConditiontypeClass(json);
  }
}

export interface Conditioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ConditioncodetypeClass implements Conditioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Conditioncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Conditioncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Conditioncodetype): ConditioncodetypeClass {
    return new ConditioncodetypeClass(json);
  }
}

export interface Conditionstype {
  languageid?: any;
}


export class ConditionstypeClass implements Conditionstype {
  languageid?: any;

  constructor(data: Partial<Conditionstype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Conditionstype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Conditionstype): ConditionstypeClass {
    return new ConditionstypeClass(json);
  }
}

export interface Consumerunitquantitytype {
  unitcode?: any;
}


export class ConsumerunitquantitytypeClass implements Consumerunitquantitytype {
  unitcode?: any;

  constructor(data: Partial<Consumerunitquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Consumerunitquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Consumerunitquantitytype): ConsumerunitquantitytypeClass {
    return new ConsumerunitquantitytypeClass(json);
  }
}

export interface Contentunitquantitytype {
  unitcode?: any;
}


export class ContentunitquantitytypeClass implements Contentunitquantitytype {
  unitcode?: any;

  constructor(data: Partial<Contentunitquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Contentunitquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Contentunitquantitytype): ContentunitquantitytypeClass {
    return new ContentunitquantitytypeClass(json);
  }
}

export interface Contractsubdivisiontype {
  languageid?: any;
}


export class ContractsubdivisiontypeClass implements Contractsubdivisiontype {
  languageid?: any;

  constructor(data: Partial<Contractsubdivisiontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Contractsubdivisiontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Contractsubdivisiontype): ContractsubdivisiontypeClass {
    return new ContractsubdivisiontypeClass(json);
  }
}

export interface Contracttypetype {
  languageid?: any;
}


export class ContracttypetypeClass implements Contracttypetype {
  languageid?: any;

  constructor(data: Partial<Contracttypetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Contracttypetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Contracttypetype): ContracttypetypeClass {
    return new ContracttypetypeClass(json);
  }
}

export interface Contracttypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ContracttypecodetypeClass implements Contracttypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Contracttypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Contracttypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Contracttypecodetype): ContracttypecodetypeClass {
    return new ContracttypecodetypeClass(json);
  }
}

export interface Coordinatesystemcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CoordinatesystemcodetypeClass implements Coordinatesystemcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Coordinatesystemcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Coordinatesystemcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Coordinatesystemcodetype): CoordinatesystemcodetypeClass {
    return new CoordinatesystemcodetypeClass(json);
  }
}

export interface Copiesnumerictype {
}


export class CopiesnumerictypeClass implements Copiesnumerictype {

  constructor(data: Partial<Copiesnumerictype> = {}) {
  }

  toJSON(): Copiesnumerictype {
    return {
    };
  }

  static fromJSON(json: Copiesnumerictype): CopiesnumerictypeClass {
    return new CopiesnumerictypeClass(json);
  }
}

export interface Copyindicatortype {
}


export class CopyindicatortypeClass implements Copyindicatortype {

  constructor(data: Partial<Copyindicatortype> = {}) {
  }

  toJSON(): Copyindicatortype {
    return {
    };
  }

  static fromJSON(json: Copyindicatortype): CopyindicatortypeClass {
    return new CopyindicatortypeClass(json);
  }
}

export interface Corporateregistrationtypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CorporateregistrationtypecodetypeClass implements Corporateregistrationtypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Corporateregistrationtypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Corporateregistrationtypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Corporateregistrationtypecodetype): CorporateregistrationtypecodetypeClass {
    return new CorporateregistrationtypecodetypeClass(json);
  }
}

export interface Countrysubentitytype {
  languageid?: any;
}


export class CountrysubentitytypeClass implements Countrysubentitytype {
  languageid?: any;

  constructor(data: Partial<Countrysubentitytype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Countrysubentitytype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Countrysubentitytype): CountrysubentitytypeClass {
    return new CountrysubentitytypeClass(json);
  }
}

export interface Countrysubentitycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CountrysubentitycodetypeClass implements Countrysubentitycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Countrysubentitycodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Countrysubentitycodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Countrysubentitycodetype): CountrysubentitycodetypeClass {
    return new CountrysubentitycodetypeClass(json);
  }
}

export interface Creditamounttype {
  currencyid: any;
}


export class CreditamounttypeClass implements Creditamounttype {
  currencyid: any;

  constructor(data: Partial<Creditamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Creditamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Creditamounttype): CreditamounttypeClass {
    return new CreditamounttypeClass(json);
  }
}

export interface Creditedquantitytype {
  unitcode?: any;
}


export class CreditedquantitytypeClass implements Creditedquantitytype {
  unitcode?: any;

  constructor(data: Partial<Creditedquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Creditedquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Creditedquantitytype): CreditedquantitytypeClass {
    return new CreditedquantitytypeClass(json);
  }
}

export interface Creditlineamounttype {
  currencyid: any;
}


export class CreditlineamounttypeClass implements Creditlineamounttype {
  currencyid: any;

  constructor(data: Partial<Creditlineamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Creditlineamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Creditlineamounttype): CreditlineamounttypeClass {
    return new CreditlineamounttypeClass(json);
  }
}

export interface Currencybaseratetype {
}


export class CurrencybaseratetypeClass implements Currencybaseratetype {

  constructor(data: Partial<Currencybaseratetype> = {}) {
  }

  toJSON(): Currencybaseratetype {
    return {
    };
  }

  static fromJSON(json: Currencybaseratetype): CurrencybaseratetypeClass {
    return new CurrencybaseratetypeClass(json);
  }
}

export interface Currencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CurrencycodetypeClass implements Currencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Currencycodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Currencycodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Currencycodetype): CurrencycodetypeClass {
    return new CurrencycodetypeClass(json);
  }
}

export interface Customerassignedaccountidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class CustomerassignedaccountidtypeClass implements Customerassignedaccountidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Customerassignedaccountidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Customerassignedaccountidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Customerassignedaccountidtype): CustomerassignedaccountidtypeClass {
    return new CustomerassignedaccountidtypeClass(json);
  }
}

export interface Customerreferencetype {
  languageid?: any;
}


export class CustomerreferencetypeClass implements Customerreferencetype {
  languageid?: any;

  constructor(data: Partial<Customerreferencetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Customerreferencetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Customerreferencetype): CustomerreferencetypeClass {
    return new CustomerreferencetypeClass(json);
  }
}

export interface Customizationidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class CustomizationidtypeClass implements Customizationidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Customizationidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Customizationidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Customizationidtype): CustomizationidtypeClass {
    return new CustomizationidtypeClass(json);
  }
}

export interface Customsidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class CustomsidtypeClass implements Customsidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Customsidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Customsidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Customsidtype): CustomsidtypeClass {
    return new CustomsidtypeClass(json);
  }
}

export interface Customsimportclassifiedindicatortype {
}


export class CustomsimportclassifiedindicatortypeClass implements Customsimportclassifiedindicatortype {

  constructor(data: Partial<Customsimportclassifiedindicatortype> = {}) {
  }

  toJSON(): Customsimportclassifiedindicatortype {
    return {
    };
  }

  static fromJSON(json: Customsimportclassifiedindicatortype): CustomsimportclassifiedindicatortypeClass {
    return new CustomsimportclassifiedindicatortypeClass(json);
  }
}

export interface Customsstatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CustomsstatuscodetypeClass implements Customsstatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Customsstatuscodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Customsstatuscodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Customsstatuscodetype): CustomsstatuscodetypeClass {
    return new CustomsstatuscodetypeClass(json);
  }
}

export interface Customstariffquantitytype {
  unitcode?: any;
}


export class CustomstariffquantitytypeClass implements Customstariffquantitytype {
  unitcode?: any;

  constructor(data: Partial<Customstariffquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Customstariffquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Customstariffquantitytype): CustomstariffquantitytypeClass {
    return new CustomstariffquantitytypeClass(json);
  }
}

export interface Cv2idtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class Cv2idtypeClass implements Cv2idtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Cv2idtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Cv2idtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Cv2idtype): Cv2idtypeClass {
    return new Cv2idtypeClass(json);
  }
}

export interface Damageremarkstype {
  languageid?: any;
}


export class DamageremarkstypeClass implements Damageremarkstype {
  languageid?: any;

  constructor(data: Partial<Damageremarkstype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Damageremarkstype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Damageremarkstype): DamageremarkstypeClass {
    return new DamageremarkstypeClass(json);
  }
}

export interface Datasendingcapabilitytype {
  languageid?: any;
}


export class DatasendingcapabilitytypeClass implements Datasendingcapabilitytype {
  languageid?: any;

  constructor(data: Partial<Datasendingcapabilitytype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Datasendingcapabilitytype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Datasendingcapabilitytype): DatasendingcapabilitytypeClass {
    return new DatasendingcapabilitytypeClass(json);
  }
}

export interface Datetype {
}


export class DatetypeClass implements Datetype {

  constructor(data: Partial<Datetype> = {}) {
  }

  toJSON(): Datetype {
    return {
    };
  }

  static fromJSON(json: Datetype): DatetypeClass {
    return new DatetypeClass(json);
  }
}

export interface Debitamounttype {
  currencyid: any;
}


export class DebitamounttypeClass implements Debitamounttype {
  currencyid: any;

  constructor(data: Partial<Debitamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Debitamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Debitamounttype): DebitamounttypeClass {
    return new DebitamounttypeClass(json);
  }
}

export interface Debitedquantitytype {
  unitcode?: any;
}


export class DebitedquantitytypeClass implements Debitedquantitytype {
  unitcode?: any;

  constructor(data: Partial<Debitedquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Debitedquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Debitedquantitytype): DebitedquantitytypeClass {
    return new DebitedquantitytypeClass(json);
  }
}

export interface Debitlineamounttype {
  currencyid: any;
}


export class DebitlineamounttypeClass implements Debitlineamounttype {
  currencyid: any;

  constructor(data: Partial<Debitlineamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Debitlineamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Debitlineamounttype): DebitlineamounttypeClass {
    return new DebitlineamounttypeClass(json);
  }
}

export interface Declaredcarriagevalueamounttype {
  currencyid: any;
}


export class DeclaredcarriagevalueamounttypeClass implements Declaredcarriagevalueamounttype {
  currencyid: any;

  constructor(data: Partial<Declaredcarriagevalueamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Declaredcarriagevalueamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Declaredcarriagevalueamounttype): DeclaredcarriagevalueamounttypeClass {
    return new DeclaredcarriagevalueamounttypeClass(json);
  }
}

export interface Declaredcustomsvalueamounttype {
  currencyid: any;
}


export class DeclaredcustomsvalueamounttypeClass implements Declaredcustomsvalueamounttype {
  currencyid: any;

  constructor(data: Partial<Declaredcustomsvalueamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Declaredcustomsvalueamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Declaredcustomsvalueamounttype): DeclaredcustomsvalueamounttypeClass {
    return new DeclaredcustomsvalueamounttypeClass(json);
  }
}

export interface Declaredforcarriagevalueamounttype {
  currencyid: any;
}


export class DeclaredforcarriagevalueamounttypeClass implements Declaredforcarriagevalueamounttype {
  currencyid: any;

  constructor(data: Partial<Declaredforcarriagevalueamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Declaredforcarriagevalueamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Declaredforcarriagevalueamounttype): DeclaredforcarriagevalueamounttypeClass {
    return new DeclaredforcarriagevalueamounttypeClass(json);
  }
}

export interface Declaredstatisticsvalueamounttype {
  currencyid: any;
}


export class DeclaredstatisticsvalueamounttypeClass implements Declaredstatisticsvalueamounttype {
  currencyid: any;

  constructor(data: Partial<Declaredstatisticsvalueamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Declaredstatisticsvalueamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Declaredstatisticsvalueamounttype): DeclaredstatisticsvalueamounttypeClass {
    return new DeclaredstatisticsvalueamounttypeClass(json);
  }
}

export interface Degreesmeasuretype {
  unitcode: any;
}


export class DegreesmeasuretypeClass implements Degreesmeasuretype {
  unitcode: any;

  constructor(data: Partial<Degreesmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Degreesmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Degreesmeasuretype): DegreesmeasuretypeClass {
    return new DegreesmeasuretypeClass(json);
  }
}

export interface Deliveredquantitytype {
  unitcode?: any;
}


export class DeliveredquantitytypeClass implements Deliveredquantitytype {
  unitcode?: any;

  constructor(data: Partial<Deliveredquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Deliveredquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Deliveredquantitytype): DeliveredquantitytypeClass {
    return new DeliveredquantitytypeClass(json);
  }
}

export interface Deliverydatetype {
}


export class DeliverydatetypeClass implements Deliverydatetype {

  constructor(data: Partial<Deliverydatetype> = {}) {
  }

  toJSON(): Deliverydatetype {
    return {
    };
  }

  static fromJSON(json: Deliverydatetype): DeliverydatetypeClass {
    return new DeliverydatetypeClass(json);
  }
}

export interface Deliveryinstructionstype {
  languageid?: any;
}


export class DeliveryinstructionstypeClass implements Deliveryinstructionstype {
  languageid?: any;

  constructor(data: Partial<Deliveryinstructionstype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Deliveryinstructionstype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Deliveryinstructionstype): DeliveryinstructionstypeClass {
    return new DeliveryinstructionstypeClass(json);
  }
}

export interface Deliverytimetype {
}


export class DeliverytimetypeClass implements Deliverytimetype {

  constructor(data: Partial<Deliverytimetype> = {}) {
  }

  toJSON(): Deliverytimetype {
    return {
    };
  }

  static fromJSON(json: Deliverytimetype): DeliverytimetypeClass {
    return new DeliverytimetypeClass(json);
  }
}

export interface Departmenttype {
  languageid?: any;
}


export class DepartmenttypeClass implements Departmenttype {
  languageid?: any;

  constructor(data: Partial<Departmenttype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Departmenttype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Departmenttype): DepartmenttypeClass {
    return new DepartmenttypeClass(json);
  }
}

export interface Descriptiontype {
  languageid?: any;
}


export class DescriptiontypeClass implements Descriptiontype {
  languageid?: any;

  constructor(data: Partial<Descriptiontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Descriptiontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Descriptiontype): DescriptiontypeClass {
    return new DescriptiontypeClass(json);
  }
}

export interface Descriptioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DescriptioncodetypeClass implements Descriptioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Descriptioncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Descriptioncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Descriptioncodetype): DescriptioncodetypeClass {
    return new DescriptioncodetypeClass(json);
  }
}

export interface Despatchadvicetypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DespatchadvicetypecodetypeClass implements Despatchadvicetypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Despatchadvicetypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Despatchadvicetypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Despatchadvicetypecodetype): DespatchadvicetypecodetypeClass {
    return new DespatchadvicetypecodetypeClass(json);
  }
}

export interface Despatchdatetype {
}


export class DespatchdatetypeClass implements Despatchdatetype {

  constructor(data: Partial<Despatchdatetype> = {}) {
  }

  toJSON(): Despatchdatetype {
    return {
    };
  }

  static fromJSON(json: Despatchdatetype): DespatchdatetypeClass {
    return new DespatchdatetypeClass(json);
  }
}

export interface Despatchtimetype {
}


export class DespatchtimetypeClass implements Despatchtimetype {

  constructor(data: Partial<Despatchtimetype> = {}) {
  }

  toJSON(): Despatchtimetype {
    return {
    };
  }

  static fromJSON(json: Despatchtimetype): DespatchtimetypeClass {
    return new DespatchtimetypeClass(json);
  }
}

export interface Directioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DirectioncodetypeClass implements Directioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Directioncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Directioncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Directioncodetype): DirectioncodetypeClass {
    return new DirectioncodetypeClass(json);
  }
}

export interface Discountpercenttype {
}


export class DiscountpercenttypeClass implements Discountpercenttype {

  constructor(data: Partial<Discountpercenttype> = {}) {
  }

  toJSON(): Discountpercenttype {
    return {
    };
  }

  static fromJSON(json: Discountpercenttype): DiscountpercenttypeClass {
    return new DiscountpercenttypeClass(json);
  }
}

export interface Dispositioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DispositioncodetypeClass implements Dispositioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Dispositioncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Dispositioncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Dispositioncodetype): DispositioncodetypeClass {
    return new DispositioncodetypeClass(json);
  }
}

export interface Districttype {
  languageid?: any;
}


export class DistricttypeClass implements Districttype {
  languageid?: any;

  constructor(data: Partial<Districttype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Districttype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Districttype): DistricttypeClass {
    return new DistricttypeClass(json);
  }
}

export interface Documentbinaryobjecttype {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;
}


export class DocumentbinaryobjecttypeClass implements Documentbinaryobjecttype {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Documentbinaryobjecttype> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? undefined;
    this.encodingcode = data.encodingcode;
    this.charactersetcode = data.charactersetcode;
    this.uri = data.uri;
    this.filename = data.filename;
  }

  toJSON(): Documentbinaryobjecttype {
    return {
      format: this.format,
      mimecode: this.mimecode,
      encodingcode: this.encodingcode,
      charactersetcode: this.charactersetcode,
      uri: this.uri,
      filename: this.filename,
    };
  }

  static fromJSON(json: Documentbinaryobjecttype): DocumentbinaryobjecttypeClass {
    return new DocumentbinaryobjecttypeClass(json);
  }
}

export interface Documentcurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DocumentcurrencycodetypeClass implements Documentcurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Documentcurrencycodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Documentcurrencycodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Documentcurrencycodetype): DocumentcurrencycodetypeClass {
    return new DocumentcurrencycodetypeClass(json);
  }
}

export interface Documenthashtype {
  languageid?: any;
}


export class DocumenthashtypeClass implements Documenthashtype {
  languageid?: any;

  constructor(data: Partial<Documenthashtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Documenthashtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Documenthashtype): DocumenthashtypeClass {
    return new DocumenthashtypeClass(json);
  }
}

export interface Documentidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class DocumentidtypeClass implements Documentidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Documentidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Documentidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Documentidtype): DocumentidtypeClass {
    return new DocumentidtypeClass(json);
  }
}

export interface Documentstatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DocumentstatuscodetypeClass implements Documentstatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Documentstatuscodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Documentstatuscodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Documentstatuscodetype): DocumentstatuscodetypeClass {
    return new DocumentstatuscodetypeClass(json);
  }
}

export interface Documenttypetype {
  languageid?: any;
}


export class DocumenttypetypeClass implements Documenttypetype {
  languageid?: any;

  constructor(data: Partial<Documenttypetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Documenttypetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Documenttypetype): DocumenttypetypeClass {
    return new DocumenttypetypeClass(json);
  }
}

export interface Documenttypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DocumenttypecodetypeClass implements Documenttypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Documenttypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Documenttypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Documenttypecodetype): DocumenttypecodetypeClass {
    return new DocumenttypecodetypeClass(json);
  }
}

export interface Durationmeasuretype {
  unitcode: any;
}


export class DurationmeasuretypeClass implements Durationmeasuretype {
  unitcode: any;

  constructor(data: Partial<Durationmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Durationmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Durationmeasuretype): DurationmeasuretypeClass {
    return new DurationmeasuretypeClass(json);
  }
}

export interface Electronicmailtype {
  languageid?: any;
}


export class ElectronicmailtypeClass implements Electronicmailtype {
  languageid?: any;

  constructor(data: Partial<Electronicmailtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Electronicmailtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Electronicmailtype): ElectronicmailtypeClass {
    return new ElectronicmailtypeClass(json);
  }
}

export interface Embeddeddocumentbinaryobjecttype {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;
}


export class EmbeddeddocumentbinaryobjecttypeClass implements Embeddeddocumentbinaryobjecttype {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Embeddeddocumentbinaryobjecttype> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? undefined;
    this.encodingcode = data.encodingcode;
    this.charactersetcode = data.charactersetcode;
    this.uri = data.uri;
    this.filename = data.filename;
  }

  toJSON(): Embeddeddocumentbinaryobjecttype {
    return {
      format: this.format,
      mimecode: this.mimecode,
      encodingcode: this.encodingcode,
      charactersetcode: this.charactersetcode,
      uri: this.uri,
      filename: this.filename,
    };
  }

  static fromJSON(json: Embeddeddocumentbinaryobjecttype): EmbeddeddocumentbinaryobjecttypeClass {
    return new EmbeddeddocumentbinaryobjecttypeClass(json);
  }
}

export interface Emergencyprocedurescodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class EmergencyprocedurescodetypeClass implements Emergencyprocedurescodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Emergencyprocedurescodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Emergencyprocedurescodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Emergencyprocedurescodetype): EmergencyprocedurescodetypeClass {
    return new EmergencyprocedurescodetypeClass(json);
  }
}

export interface Enddatetype {
}


export class EnddatetypeClass implements Enddatetype {

  constructor(data: Partial<Enddatetype> = {}) {
  }

  toJSON(): Enddatetype {
    return {
    };
  }

  static fromJSON(json: Enddatetype): EnddatetypeClass {
    return new EnddatetypeClass(json);
  }
}

export interface Endpointidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class EndpointidtypeClass implements Endpointidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Endpointidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Endpointidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Endpointidtype): EndpointidtypeClass {
    return new EndpointidtypeClass(json);
  }
}

export interface Endtimetype {
}


export class EndtimetypeClass implements Endtimetype {

  constructor(data: Partial<Endtimetype> = {}) {
  }

  toJSON(): Endtimetype {
    return {
    };
  }

  static fromJSON(json: Endtimetype): EndtimetypeClass {
    return new EndtimetypeClass(json);
  }
}

export interface Estimateddespatchdatetype {
}


export class EstimateddespatchdatetypeClass implements Estimateddespatchdatetype {

  constructor(data: Partial<Estimateddespatchdatetype> = {}) {
  }

  toJSON(): Estimateddespatchdatetype {
    return {
    };
  }

  static fromJSON(json: Estimateddespatchdatetype): EstimateddespatchdatetypeClass {
    return new EstimateddespatchdatetypeClass(json);
  }
}

export interface Estimateddespatchtimetype {
}


export class EstimateddespatchtimetypeClass implements Estimateddespatchtimetype {

  constructor(data: Partial<Estimateddespatchtimetype> = {}) {
  }

  toJSON(): Estimateddespatchtimetype {
    return {
    };
  }

  static fromJSON(json: Estimateddespatchtimetype): EstimateddespatchtimetypeClass {
    return new EstimateddespatchtimetypeClass(json);
  }
}

export interface Eventcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class EventcodetypeClass implements Eventcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Eventcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Eventcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Eventcodetype): EventcodetypeClass {
    return new EventcodetypeClass(json);
  }
}

export interface Exchangemarketidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ExchangemarketidtypeClass implements Exchangemarketidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Exchangemarketidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Exchangemarketidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Exchangemarketidtype): ExchangemarketidtypeClass {
    return new ExchangemarketidtypeClass(json);
  }
}

export interface Exemptionreasontype {
  languageid?: any;
}


export class ExemptionreasontypeClass implements Exemptionreasontype {
  languageid?: any;

  constructor(data: Partial<Exemptionreasontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Exemptionreasontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Exemptionreasontype): ExemptionreasontypeClass {
    return new ExemptionreasontypeClass(json);
  }
}

export interface Exemptionreasoncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ExemptionreasoncodetypeClass implements Exemptionreasoncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Exemptionreasoncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Exemptionreasoncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Exemptionreasoncodetype): ExemptionreasoncodetypeClass {
    return new ExemptionreasoncodetypeClass(json);
  }
}

export interface Expirydatetype {
}


export class ExpirydatetypeClass implements Expirydatetype {

  constructor(data: Partial<Expirydatetype> = {}) {
  }

  toJSON(): Expirydatetype {
    return {
    };
  }

  static fromJSON(json: Expirydatetype): ExpirydatetypeClass {
    return new ExpirydatetypeClass(json);
  }
}

export interface Expirytimetype {
}


export class ExpirytimetypeClass implements Expirytimetype {

  constructor(data: Partial<Expirytimetype> = {}) {
  }

  toJSON(): Expirytimetype {
    return {
    };
  }

  static fromJSON(json: Expirytimetype): ExpirytimetypeClass {
    return new ExpirytimetypeClass(json);
  }
}

export interface Extendedidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ExtendedidtypeClass implements Extendedidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Extendedidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Extendedidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Extendedidtype): ExtendedidtypeClass {
    return new ExtendedidtypeClass(json);
  }
}

export interface Extensiontype {
  languageid?: any;
}


export class ExtensiontypeClass implements Extensiontype {
  languageid?: any;

  constructor(data: Partial<Extensiontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Extensiontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Extensiontype): ExtensiontypeClass {
    return new ExtensiontypeClass(json);
  }
}

export interface Factornumerictype {
}


export class FactornumerictypeClass implements Factornumerictype {

  constructor(data: Partial<Factornumerictype> = {}) {
  }

  toJSON(): Factornumerictype {
    return {
    };
  }

  static fromJSON(json: Factornumerictype): FactornumerictypeClass {
    return new FactornumerictypeClass(json);
  }
}

export interface Familynametype {
  languageid?: any;
}


export class FamilynametypeClass implements Familynametype {
  languageid?: any;

  constructor(data: Partial<Familynametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Familynametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Familynametype): FamilynametypeClass {
    return new FamilynametypeClass(json);
  }
}

export interface Firstnametype {
  languageid?: any;
}


export class FirstnametypeClass implements Firstnametype {
  languageid?: any;

  constructor(data: Partial<Firstnametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Firstnametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Firstnametype): FirstnametypeClass {
    return new FirstnametypeClass(json);
  }
}

export interface Floortype {
  languageid?: any;
}


export class FloortypeClass implements Floortype {
  languageid?: any;

  constructor(data: Partial<Floortype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Floortype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Floortype): FloortypeClass {
    return new FloortypeClass(json);
  }
}

export interface Freeofchargeindicatortype {
}


export class FreeofchargeindicatortypeClass implements Freeofchargeindicatortype {

  constructor(data: Partial<Freeofchargeindicatortype> = {}) {
  }

  toJSON(): Freeofchargeindicatortype {
    return {
    };
  }

  static fromJSON(json: Freeofchargeindicatortype): FreeofchargeindicatortypeClass {
    return new FreeofchargeindicatortypeClass(json);
  }
}

export interface Freeonboardvalueamounttype {
  currencyid: any;
}


export class FreeonboardvalueamounttypeClass implements Freeonboardvalueamounttype {
  currencyid: any;

  constructor(data: Partial<Freeonboardvalueamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Freeonboardvalueamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Freeonboardvalueamounttype): FreeonboardvalueamounttypeClass {
    return new FreeonboardvalueamounttypeClass(json);
  }
}

export interface Freightrateclasscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class FreightrateclasscodetypeClass implements Freightrateclasscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Freightrateclasscodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Freightrateclasscodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Freightrateclasscodetype): FreightrateclasscodetypeClass {
    return new FreightrateclasscodetypeClass(json);
  }
}

export interface Fullnessindicationcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class FullnessindicationcodetypeClass implements Fullnessindicationcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Fullnessindicationcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Fullnessindicationcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Fullnessindicationcodetype): FullnessindicationcodetypeClass {
    return new FullnessindicationcodetypeClass(json);
  }
}

export interface Goodsitemquantitytype {
  unitcode?: any;
}


export class GoodsitemquantitytypeClass implements Goodsitemquantitytype {
  unitcode?: any;

  constructor(data: Partial<Goodsitemquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Goodsitemquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Goodsitemquantitytype): GoodsitemquantitytypeClass {
    return new GoodsitemquantitytypeClass(json);
  }
}

export interface Grossvolumemeasuretype {
  unitcode: any;
}


export class GrossvolumemeasuretypeClass implements Grossvolumemeasuretype {
  unitcode: any;

  constructor(data: Partial<Grossvolumemeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Grossvolumemeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Grossvolumemeasuretype): GrossvolumemeasuretypeClass {
    return new GrossvolumemeasuretypeClass(json);
  }
}

export interface Grossweightmeasuretype {
  unitcode: any;
}


export class GrossweightmeasuretypeClass implements Grossweightmeasuretype {
  unitcode: any;

  constructor(data: Partial<Grossweightmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Grossweightmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Grossweightmeasuretype): GrossweightmeasuretypeClass {
    return new GrossweightmeasuretypeClass(json);
  }
}

export interface Handlingcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class HandlingcodetypeClass implements Handlingcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Handlingcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Handlingcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Handlingcodetype): HandlingcodetypeClass {
    return new HandlingcodetypeClass(json);
  }
}

export interface Handlinginstructionstype {
  languageid?: any;
}


export class HandlinginstructionstypeClass implements Handlinginstructionstype {
  languageid?: any;

  constructor(data: Partial<Handlinginstructionstype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Handlinginstructionstype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Handlinginstructionstype): HandlinginstructionstypeClass {
    return new HandlinginstructionstypeClass(json);
  }
}

export interface Hazardclassidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class HazardclassidtypeClass implements Hazardclassidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Hazardclassidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Hazardclassidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Hazardclassidtype): HazardclassidtypeClass {
    return new HazardclassidtypeClass(json);
  }
}

export interface Hazardouscategorycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class HazardouscategorycodetypeClass implements Hazardouscategorycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Hazardouscategorycodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Hazardouscategorycodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Hazardouscategorycodetype): HazardouscategorycodetypeClass {
    return new HazardouscategorycodetypeClass(json);
  }
}

export interface Hazardousregulationcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class HazardousregulationcodetypeClass implements Hazardousregulationcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Hazardousregulationcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Hazardousregulationcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Hazardousregulationcodetype): HazardousregulationcodetypeClass {
    return new HazardousregulationcodetypeClass(json);
  }
}

export interface Hazardousriskindicatortype {
}


export class HazardousriskindicatortypeClass implements Hazardousriskindicatortype {

  constructor(data: Partial<Hazardousriskindicatortype> = {}) {
  }

  toJSON(): Hazardousriskindicatortype {
    return {
    };
  }

  static fromJSON(json: Hazardousriskindicatortype): HazardousriskindicatortypeClass {
    return new HazardousriskindicatortypeClass(json);
  }
}

export interface Holdernametype {
  languageid?: any;
}


export class HoldernametypeClass implements Holdernametype {
  languageid?: any;

  constructor(data: Partial<Holdernametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Holdernametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Holdernametype): HoldernametypeClass {
    return new HoldernametypeClass(json);
  }
}

export interface Idtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class IdtypeClass implements Idtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Idtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Idtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Idtype): IdtypeClass {
    return new IdtypeClass(json);
  }
}

export interface Identificationcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class IdentificationcodetypeClass implements Identificationcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Identificationcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Identificationcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Identificationcodetype): IdentificationcodetypeClass {
    return new IdentificationcodetypeClass(json);
  }
}

export interface Identificationidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class IdentificationidtypeClass implements Identificationidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Identificationidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Identificationidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Identificationidtype): IdentificationidtypeClass {
    return new IdentificationidtypeClass(json);
  }
}

export interface Indicationindicatortype {
}


export class IndicationindicatortypeClass implements Indicationindicatortype {

  constructor(data: Partial<Indicationindicatortype> = {}) {
  }

  toJSON(): Indicationindicatortype {
    return {
    };
  }

  static fromJSON(json: Indicationindicatortype): IndicationindicatortypeClass {
    return new IndicationindicatortypeClass(json);
  }
}

export interface Indicatortype {
}


export class IndicatortypeClass implements Indicatortype {

  constructor(data: Partial<Indicatortype> = {}) {
  }

  toJSON(): Indicatortype {
    return {
    };
  }

  static fromJSON(json: Indicatortype): IndicatortypeClass {
    return new IndicatortypeClass(json);
  }
}

export interface Informationtype {
  languageid?: any;
}


export class InformationtypeClass implements Informationtype {
  languageid?: any;

  constructor(data: Partial<Informationtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Informationtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Informationtype): InformationtypeClass {
    return new InformationtypeClass(json);
  }
}

export interface Inhalationtoxicityzonecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class InhalationtoxicityzonecodetypeClass implements Inhalationtoxicityzonecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Inhalationtoxicityzonecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Inhalationtoxicityzonecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Inhalationtoxicityzonecodetype): InhalationtoxicityzonecodetypeClass {
    return new InhalationtoxicityzonecodetypeClass(json);
  }
}

export interface Inhousemailtype {
  languageid?: any;
}


export class InhousemailtypeClass implements Inhousemailtype {
  languageid?: any;

  constructor(data: Partial<Inhousemailtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Inhousemailtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Inhousemailtype): InhousemailtypeClass {
    return new InhousemailtypeClass(json);
  }
}

export interface Inspectionmethodcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class InspectionmethodcodetypeClass implements Inspectionmethodcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Inspectionmethodcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Inspectionmethodcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Inspectionmethodcodetype): InspectionmethodcodetypeClass {
    return new InspectionmethodcodetypeClass(json);
  }
}

export interface Instructiontype {
  languageid?: any;
}


export class InstructiontypeClass implements Instructiontype {
  languageid?: any;

  constructor(data: Partial<Instructiontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Instructiontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Instructiontype): InstructiontypeClass {
    return new InstructiontypeClass(json);
  }
}

export interface Instructionidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class InstructionidtypeClass implements Instructionidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Instructionidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Instructionidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Instructionidtype): InstructionidtypeClass {
    return new InstructionidtypeClass(json);
  }
}

export interface Instructionnotetype {
  languageid?: any;
}


export class InstructionnotetypeClass implements Instructionnotetype {
  languageid?: any;

  constructor(data: Partial<Instructionnotetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Instructionnotetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Instructionnotetype): InstructionnotetypeClass {
    return new InstructionnotetypeClass(json);
  }
}

export interface Instructionstype {
  languageid?: any;
}


export class InstructionstypeClass implements Instructionstype {
  languageid?: any;

  constructor(data: Partial<Instructionstype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Instructionstype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Instructionstype): InstructionstypeClass {
    return new InstructionstypeClass(json);
  }
}

export interface Insurancepremiumamounttype {
  currencyid: any;
}


export class InsurancepremiumamounttypeClass implements Insurancepremiumamounttype {
  currencyid: any;

  constructor(data: Partial<Insurancepremiumamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Insurancepremiumamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Insurancepremiumamounttype): InsurancepremiumamounttypeClass {
    return new InsurancepremiumamounttypeClass(json);
  }
}

export interface Insurancevalueamounttype {
  currencyid: any;
}


export class InsurancevalueamounttypeClass implements Insurancevalueamounttype {
  currencyid: any;

  constructor(data: Partial<Insurancevalueamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Insurancevalueamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Insurancevalueamounttype): InsurancevalueamounttypeClass {
    return new InsurancevalueamounttypeClass(json);
  }
}

export interface Invoiceamounttype {
  currencyid: any;
}


export class InvoiceamounttypeClass implements Invoiceamounttype {
  currencyid: any;

  constructor(data: Partial<Invoiceamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Invoiceamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Invoiceamounttype): InvoiceamounttypeClass {
    return new InvoiceamounttypeClass(json);
  }
}

export interface Invoicedquantitytype {
  unitcode?: any;
}


export class InvoicedquantitytypeClass implements Invoicedquantitytype {
  unitcode?: any;

  constructor(data: Partial<Invoicedquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Invoicedquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Invoicedquantitytype): InvoicedquantitytypeClass {
    return new InvoicedquantitytypeClass(json);
  }
}

export interface Invoicetypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class InvoicetypecodetypeClass implements Invoicetypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Invoicetypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Invoicetypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Invoicetypecodetype): InvoicetypecodetypeClass {
    return new InvoicetypecodetypeClass(json);
  }
}

export interface Invoicingpartyreferencetype {
  languageid?: any;
}


export class InvoicingpartyreferencetypeClass implements Invoicingpartyreferencetype {
  languageid?: any;

  constructor(data: Partial<Invoicingpartyreferencetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Invoicingpartyreferencetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Invoicingpartyreferencetype): InvoicingpartyreferencetypeClass {
    return new InvoicingpartyreferencetypeClass(json);
  }
}

export interface Issuedatetype {
}


export class IssuedatetypeClass implements Issuedatetype {

  constructor(data: Partial<Issuedatetype> = {}) {
  }

  toJSON(): Issuedatetype {
    return {
    };
  }

  static fromJSON(json: Issuedatetype): IssuedatetypeClass {
    return new IssuedatetypeClass(json);
  }
}

export interface Issuenumberidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class IssuenumberidtypeClass implements Issuenumberidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Issuenumberidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Issuenumberidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Issuenumberidtype): IssuenumberidtypeClass {
    return new IssuenumberidtypeClass(json);
  }
}

export interface Issueridtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class IssueridtypeClass implements Issueridtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Issueridtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Issueridtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Issueridtype): IssueridtypeClass {
    return new IssueridtypeClass(json);
  }
}

export interface Issuetimetype {
}


export class IssuetimetypeClass implements Issuetimetype {

  constructor(data: Partial<Issuetimetype> = {}) {
  }

  toJSON(): Issuetimetype {
    return {
    };
  }

  static fromJSON(json: Issuetimetype): IssuetimetypeClass {
    return new IssuetimetypeClass(json);
  }
}

export interface Itemclassificationcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ItemclassificationcodetypeClass implements Itemclassificationcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Itemclassificationcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Itemclassificationcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Itemclassificationcodetype): ItemclassificationcodetypeClass {
    return new ItemclassificationcodetypeClass(json);
  }
}

export interface Itemupdaterequestindicatortype {
}


export class ItemupdaterequestindicatortypeClass implements Itemupdaterequestindicatortype {

  constructor(data: Partial<Itemupdaterequestindicatortype> = {}) {
  }

  toJSON(): Itemupdaterequestindicatortype {
    return {
    };
  }

  static fromJSON(json: Itemupdaterequestindicatortype): ItemupdaterequestindicatortypeClass {
    return new ItemupdaterequestindicatortypeClass(json);
  }
}

export interface Jobidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class JobidtypeClass implements Jobidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Jobidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Jobidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Jobidtype): JobidtypeClass {
    return new JobidtypeClass(json);
  }
}

export interface Jobtitletype {
  languageid?: any;
}


export class JobtitletypeClass implements Jobtitletype {
  languageid?: any;

  constructor(data: Partial<Jobtitletype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Jobtitletype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Jobtitletype): JobtitletypeClass {
    return new JobtitletypeClass(json);
  }
}

export interface Journeyidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class JourneyidtypeClass implements Journeyidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Journeyidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Journeyidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Journeyidtype): JourneyidtypeClass {
    return new JourneyidtypeClass(json);
  }
}

export interface Keywordtype {
  languageid?: any;
}


export class KeywordtypeClass implements Keywordtype {
  languageid?: any;

  constructor(data: Partial<Keywordtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Keywordtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Keywordtype): KeywordtypeClass {
    return new KeywordtypeClass(json);
  }
}

export interface Languageidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LanguageidtypeClass implements Languageidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Languageidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Languageidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Languageidtype): LanguageidtypeClass {
    return new LanguageidtypeClass(json);
  }
}

export interface Lastrevisiondatetype {
}


export class LastrevisiondatetypeClass implements Lastrevisiondatetype {

  constructor(data: Partial<Lastrevisiondatetype> = {}) {
  }

  toJSON(): Lastrevisiondatetype {
    return {
    };
  }

  static fromJSON(json: Lastrevisiondatetype): LastrevisiondatetypeClass {
    return new LastrevisiondatetypeClass(json);
  }
}

export interface Lastrevisiontimetype {
}


export class LastrevisiontimetypeClass implements Lastrevisiontimetype {

  constructor(data: Partial<Lastrevisiontimetype> = {}) {
  }

  toJSON(): Lastrevisiontimetype {
    return {
    };
  }

  static fromJSON(json: Lastrevisiontimetype): LastrevisiontimetypeClass {
    return new LastrevisiontimetypeClass(json);
  }
}

export interface Latestdeliverydatetype {
}


export class LatestdeliverydatetypeClass implements Latestdeliverydatetype {

  constructor(data: Partial<Latestdeliverydatetype> = {}) {
  }

  toJSON(): Latestdeliverydatetype {
    return {
    };
  }

  static fromJSON(json: Latestdeliverydatetype): LatestdeliverydatetypeClass {
    return new LatestdeliverydatetypeClass(json);
  }
}

export interface Latestdeliverytimetype {
}


export class LatestdeliverytimetypeClass implements Latestdeliverytimetype {

  constructor(data: Partial<Latestdeliverytimetype> = {}) {
  }

  toJSON(): Latestdeliverytimetype {
    return {
    };
  }

  static fromJSON(json: Latestdeliverytimetype): LatestdeliverytimetypeClass {
    return new LatestdeliverytimetypeClass(json);
  }
}

export interface Latitudedegreesmeasuretype {
  unitcode: any;
}


export class LatitudedegreesmeasuretypeClass implements Latitudedegreesmeasuretype {
  unitcode: any;

  constructor(data: Partial<Latitudedegreesmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Latitudedegreesmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Latitudedegreesmeasuretype): LatitudedegreesmeasuretypeClass {
    return new LatitudedegreesmeasuretypeClass(json);
  }
}

export interface Latitudedirectioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class LatitudedirectioncodetypeClass implements Latitudedirectioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Latitudedirectioncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Latitudedirectioncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Latitudedirectioncodetype): LatitudedirectioncodetypeClass {
    return new LatitudedirectioncodetypeClass(json);
  }
}

export interface Latitudeminutesmeasuretype {
  unitcode: any;
}


export class LatitudeminutesmeasuretypeClass implements Latitudeminutesmeasuretype {
  unitcode: any;

  constructor(data: Partial<Latitudeminutesmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Latitudeminutesmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Latitudeminutesmeasuretype): LatitudeminutesmeasuretypeClass {
    return new LatitudeminutesmeasuretypeClass(json);
  }
}

export interface Leadtimemeasuretype {
  unitcode: any;
}


export class LeadtimemeasuretypeClass implements Leadtimemeasuretype {
  unitcode: any;

  constructor(data: Partial<Leadtimemeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Leadtimemeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Leadtimemeasuretype): LeadtimemeasuretypeClass {
    return new LeadtimemeasuretypeClass(json);
  }
}

export interface Legalstatusindicatortype {
}


export class LegalstatusindicatortypeClass implements Legalstatusindicatortype {

  constructor(data: Partial<Legalstatusindicatortype> = {}) {
  }

  toJSON(): Legalstatusindicatortype {
    return {
    };
  }

  static fromJSON(json: Legalstatusindicatortype): LegalstatusindicatortypeClass {
    return new LegalstatusindicatortypeClass(json);
  }
}

export interface Lengthmeasuretype {
  unitcode: any;
}


export class LengthmeasuretypeClass implements Lengthmeasuretype {
  unitcode: any;

  constructor(data: Partial<Lengthmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Lengthmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Lengthmeasuretype): LengthmeasuretypeClass {
    return new LengthmeasuretypeClass(json);
  }
}

export interface Licenseplateidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LicenseplateidtypeClass implements Licenseplateidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Licenseplateidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Licenseplateidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Licenseplateidtype): LicenseplateidtypeClass {
    return new LicenseplateidtypeClass(json);
  }
}

export interface Lifecyclestatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class LifecyclestatuscodetypeClass implements Lifecyclestatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Lifecyclestatuscodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Lifecyclestatuscodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Lifecyclestatuscodetype): LifecyclestatuscodetypeClass {
    return new LifecyclestatuscodetypeClass(json);
  }
}

export interface Linetype {
  languageid?: any;
}


export class LinetypeClass implements Linetype {
  languageid?: any;

  constructor(data: Partial<Linetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Linetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Linetype): LinetypeClass {
    return new LinetypeClass(json);
  }
}

export interface Lineamounttype {
  currencyid: any;
}


export class LineamounttypeClass implements Lineamounttype {
  currencyid: any;

  constructor(data: Partial<Lineamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Lineamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Lineamounttype): LineamounttypeClass {
    return new LineamounttypeClass(json);
  }
}

export interface Linecountnumerictype {
}


export class LinecountnumerictypeClass implements Linecountnumerictype {

  constructor(data: Partial<Linecountnumerictype> = {}) {
  }

  toJSON(): Linecountnumerictype {
    return {
    };
  }

  static fromJSON(json: Linecountnumerictype): LinecountnumerictypeClass {
    return new LinecountnumerictypeClass(json);
  }
}

export interface Lineextensionamounttype {
  currencyid: any;
}


export class LineextensionamounttypeClass implements Lineextensionamounttype {
  currencyid: any;

  constructor(data: Partial<Lineextensionamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Lineextensionamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Lineextensionamounttype): LineextensionamounttypeClass {
    return new LineextensionamounttypeClass(json);
  }
}

export interface Lineidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LineidtypeClass implements Lineidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Lineidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Lineidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Lineidtype): LineidtypeClass {
    return new LineidtypeClass(json);
  }
}

export interface Linestatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class LinestatuscodetypeClass implements Linestatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Linestatuscodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Linestatuscodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Linestatuscodetype): LinestatuscodetypeClass {
    return new LinestatuscodetypeClass(json);
  }
}

export interface Loadinglengthmeasuretype {
  unitcode: any;
}


export class LoadinglengthmeasuretypeClass implements Loadinglengthmeasuretype {
  unitcode: any;

  constructor(data: Partial<Loadinglengthmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Loadinglengthmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Loadinglengthmeasuretype): LoadinglengthmeasuretypeClass {
    return new LoadinglengthmeasuretypeClass(json);
  }
}

export interface Localecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class LocalecodetypeClass implements Localecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Localecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Localecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Localecodetype): LocalecodetypeClass {
    return new LocalecodetypeClass(json);
  }
}

export interface Locationtype {
  languageid?: any;
}


export class LocationtypeClass implements Locationtype {
  languageid?: any;

  constructor(data: Partial<Locationtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Locationtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Locationtype): LocationtypeClass {
    return new LocationtypeClass(json);
  }
}

export interface Locationidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LocationidtypeClass implements Locationidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Locationidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Locationidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Locationidtype): LocationidtypeClass {
    return new LocationidtypeClass(json);
  }
}

export interface Logoreferenceidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LogoreferenceidtypeClass implements Logoreferenceidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Logoreferenceidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Logoreferenceidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Logoreferenceidtype): LogoreferenceidtypeClass {
    return new LogoreferenceidtypeClass(json);
  }
}

export interface Longitudedegreesmeasuretype {
  unitcode: any;
}


export class LongitudedegreesmeasuretypeClass implements Longitudedegreesmeasuretype {
  unitcode: any;

  constructor(data: Partial<Longitudedegreesmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Longitudedegreesmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Longitudedegreesmeasuretype): LongitudedegreesmeasuretypeClass {
    return new LongitudedegreesmeasuretypeClass(json);
  }
}

export interface Longitudedirectioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class LongitudedirectioncodetypeClass implements Longitudedirectioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Longitudedirectioncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Longitudedirectioncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Longitudedirectioncodetype): LongitudedirectioncodetypeClass {
    return new LongitudedirectioncodetypeClass(json);
  }
}

export interface Longitudeminutesmeasuretype {
  unitcode: any;
}


export class LongitudeminutesmeasuretypeClass implements Longitudeminutesmeasuretype {
  unitcode: any;

  constructor(data: Partial<Longitudeminutesmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Longitudeminutesmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Longitudeminutesmeasuretype): LongitudeminutesmeasuretypeClass {
    return new LongitudeminutesmeasuretypeClass(json);
  }
}

export interface Lossrisktype {
  languageid?: any;
}


export class LossrisktypeClass implements Lossrisktype {
  languageid?: any;

  constructor(data: Partial<Lossrisktype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Lossrisktype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Lossrisktype): LossrisktypeClass {
    return new LossrisktypeClass(json);
  }
}

export interface Lossriskresponsibilitycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class LossriskresponsibilitycodetypeClass implements Lossriskresponsibilitycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Lossriskresponsibilitycodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Lossriskresponsibilitycodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Lossriskresponsibilitycodetype): LossriskresponsibilitycodetypeClass {
    return new LossriskresponsibilitycodetypeClass(json);
  }
}

export interface Lotnumberidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LotnumberidtypeClass implements Lotnumberidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Lotnumberidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Lotnumberidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Lotnumberidtype): LotnumberidtypeClass {
    return new LotnumberidtypeClass(json);
  }
}

export interface Lowerorangehazardplacardidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LowerorangehazardplacardidtypeClass implements Lowerorangehazardplacardidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Lowerorangehazardplacardidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Lowerorangehazardplacardidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Lowerorangehazardplacardidtype): LowerorangehazardplacardidtypeClass {
    return new LowerorangehazardplacardidtypeClass(json);
  }
}

export interface Mailtype {
  languageid?: any;
}


export class MailtypeClass implements Mailtype {
  languageid?: any;

  constructor(data: Partial<Mailtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Mailtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Mailtype): MailtypeClass {
    return new MailtypeClass(json);
  }
}

export interface Manufacturedatetype {
}


export class ManufacturedatetypeClass implements Manufacturedatetype {

  constructor(data: Partial<Manufacturedatetype> = {}) {
  }

  toJSON(): Manufacturedatetype {
    return {
    };
  }

  static fromJSON(json: Manufacturedatetype): ManufacturedatetypeClass {
    return new ManufacturedatetypeClass(json);
  }
}

export interface Manufacturetimetype {
}


export class ManufacturetimetypeClass implements Manufacturetimetype {

  constructor(data: Partial<Manufacturetimetype> = {}) {
  }

  toJSON(): Manufacturetimetype {
    return {
    };
  }

  static fromJSON(json: Manufacturetimetype): ManufacturetimetypeClass {
    return new ManufacturetimetypeClass(json);
  }
}

export interface Markattentiontype {
  languageid?: any;
}


export class MarkattentiontypeClass implements Markattentiontype {
  languageid?: any;

  constructor(data: Partial<Markattentiontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Markattentiontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Markattentiontype): MarkattentiontypeClass {
    return new MarkattentiontypeClass(json);
  }
}

export interface Markattentionindicatortype {
}


export class MarkattentionindicatortypeClass implements Markattentionindicatortype {

  constructor(data: Partial<Markattentionindicatortype> = {}) {
  }

  toJSON(): Markattentionindicatortype {
    return {
    };
  }

  static fromJSON(json: Markattentionindicatortype): MarkattentionindicatortypeClass {
    return new MarkattentionindicatortypeClass(json);
  }
}

export interface Markcaretype {
  languageid?: any;
}


export class MarkcaretypeClass implements Markcaretype {
  languageid?: any;

  constructor(data: Partial<Markcaretype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Markcaretype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Markcaretype): MarkcaretypeClass {
    return new MarkcaretypeClass(json);
  }
}

export interface Markcareindicatortype {
}


export class MarkcareindicatortypeClass implements Markcareindicatortype {

  constructor(data: Partial<Markcareindicatortype> = {}) {
  }

  toJSON(): Markcareindicatortype {
    return {
    };
  }

  static fromJSON(json: Markcareindicatortype): MarkcareindicatortypeClass {
    return new MarkcareindicatortypeClass(json);
  }
}

export interface Markingidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class MarkingidtypeClass implements Markingidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Markingidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Markingidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Markingidtype): MarkingidtypeClass {
    return new MarkingidtypeClass(json);
  }
}

export interface Markstype {
  languageid?: any;
}


export class MarkstypeClass implements Markstype {
  languageid?: any;

  constructor(data: Partial<Markstype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Markstype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Markstype): MarkstypeClass {
    return new MarkstypeClass(json);
  }
}

export interface Mathematicoperatorcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class MathematicoperatorcodetypeClass implements Mathematicoperatorcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Mathematicoperatorcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Mathematicoperatorcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Mathematicoperatorcodetype): MathematicoperatorcodetypeClass {
    return new MathematicoperatorcodetypeClass(json);
  }
}

export interface Maximumbackorderquantitytype {
  unitcode?: any;
}


export class MaximumbackorderquantitytypeClass implements Maximumbackorderquantitytype {
  unitcode?: any;

  constructor(data: Partial<Maximumbackorderquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Maximumbackorderquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Maximumbackorderquantitytype): MaximumbackorderquantitytypeClass {
    return new MaximumbackorderquantitytypeClass(json);
  }
}

export interface Maximumcopiesnumerictype {
}


export class MaximumcopiesnumerictypeClass implements Maximumcopiesnumerictype {

  constructor(data: Partial<Maximumcopiesnumerictype> = {}) {
  }

  toJSON(): Maximumcopiesnumerictype {
    return {
    };
  }

  static fromJSON(json: Maximumcopiesnumerictype): MaximumcopiesnumerictypeClass {
    return new MaximumcopiesnumerictypeClass(json);
  }
}

export interface Maximummeasuretype {
  unitcode: any;
}


export class MaximummeasuretypeClass implements Maximummeasuretype {
  unitcode: any;

  constructor(data: Partial<Maximummeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Maximummeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Maximummeasuretype): MaximummeasuretypeClass {
    return new MaximummeasuretypeClass(json);
  }
}

export interface Maximumorderquantitytype {
  unitcode?: any;
}


export class MaximumorderquantitytypeClass implements Maximumorderquantitytype {
  unitcode?: any;

  constructor(data: Partial<Maximumorderquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Maximumorderquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Maximumorderquantitytype): MaximumorderquantitytypeClass {
    return new MaximumorderquantitytypeClass(json);
  }
}

export interface Maximumquantitytype {
  unitcode?: any;
}


export class MaximumquantitytypeClass implements Maximumquantitytype {
  unitcode?: any;

  constructor(data: Partial<Maximumquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Maximumquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Maximumquantitytype): MaximumquantitytypeClass {
    return new MaximumquantitytypeClass(json);
  }
}

export interface Measuretype {
  unitcode: any;
}


export class MeasuretypeClass implements Measuretype {
  unitcode: any;

  constructor(data: Partial<Measuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Measuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Measuretype): MeasuretypeClass {
    return new MeasuretypeClass(json);
  }
}

export interface Medicalfirstaidguidecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class MedicalfirstaidguidecodetypeClass implements Medicalfirstaidguidecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Medicalfirstaidguidecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Medicalfirstaidguidecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Medicalfirstaidguidecodetype): MedicalfirstaidguidecodetypeClass {
    return new MedicalfirstaidguidecodetypeClass(json);
  }
}

export interface Middlenametype {
  languageid?: any;
}


export class MiddlenametypeClass implements Middlenametype {
  languageid?: any;

  constructor(data: Partial<Middlenametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Middlenametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Middlenametype): MiddlenametypeClass {
    return new MiddlenametypeClass(json);
  }
}

export interface Minimumbackorderquantitytype {
  unitcode?: any;
}


export class MinimumbackorderquantitytypeClass implements Minimumbackorderquantitytype {
  unitcode?: any;

  constructor(data: Partial<Minimumbackorderquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Minimumbackorderquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Minimumbackorderquantitytype): MinimumbackorderquantitytypeClass {
    return new MinimumbackorderquantitytypeClass(json);
  }
}

export interface Minimummeasuretype {
  unitcode: any;
}


export class MinimummeasuretypeClass implements Minimummeasuretype {
  unitcode: any;

  constructor(data: Partial<Minimummeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Minimummeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Minimummeasuretype): MinimummeasuretypeClass {
    return new MinimummeasuretypeClass(json);
  }
}

export interface Minimumorderquantitytype {
  unitcode?: any;
}


export class MinimumorderquantitytypeClass implements Minimumorderquantitytype {
  unitcode?: any;

  constructor(data: Partial<Minimumorderquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Minimumorderquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Minimumorderquantitytype): MinimumorderquantitytypeClass {
    return new MinimumorderquantitytypeClass(json);
  }
}

export interface Minimumquantitytype {
  unitcode?: any;
}


export class MinimumquantitytypeClass implements Minimumquantitytype {
  unitcode?: any;

  constructor(data: Partial<Minimumquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Minimumquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Minimumquantitytype): MinimumquantitytypeClass {
    return new MinimumquantitytypeClass(json);
  }
}

export interface Minutesmeasuretype {
  unitcode: any;
}


export class MinutesmeasuretypeClass implements Minutesmeasuretype {
  unitcode: any;

  constructor(data: Partial<Minutesmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Minutesmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Minutesmeasuretype): MinutesmeasuretypeClass {
    return new MinutesmeasuretypeClass(json);
  }
}

export interface Modelnametype {
  languageid?: any;
}


export class ModelnametypeClass implements Modelnametype {
  languageid?: any;

  constructor(data: Partial<Modelnametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Modelnametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Modelnametype): ModelnametypeClass {
    return new ModelnametypeClass(json);
  }
}

export interface Multiplierfactornumerictype {
}


export class MultiplierfactornumerictypeClass implements Multiplierfactornumerictype {

  constructor(data: Partial<Multiplierfactornumerictype> = {}) {
  }

  toJSON(): Multiplierfactornumerictype {
    return {
    };
  }

  static fromJSON(json: Multiplierfactornumerictype): MultiplierfactornumerictypeClass {
    return new MultiplierfactornumerictypeClass(json);
  }
}

export interface Nametype {
  languageid?: any;
}


export class NametypeClass implements Nametype {
  languageid?: any;

  constructor(data: Partial<Nametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Nametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Nametype): NametypeClass {
    return new NametypeClass(json);
  }
}

export interface Namesuffixtype {
  languageid?: any;
}


export class NamesuffixtypeClass implements Namesuffixtype {
  languageid?: any;

  constructor(data: Partial<Namesuffixtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Namesuffixtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Namesuffixtype): NamesuffixtypeClass {
    return new NamesuffixtypeClass(json);
  }
}

export interface Nationalitytype {
  languageid?: any;
}


export class NationalitytypeClass implements Nationalitytype {
  languageid?: any;

  constructor(data: Partial<Nationalitytype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Nationalitytype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Nationalitytype): NationalitytypeClass {
    return new NationalitytypeClass(json);
  }
}

export interface Nationalityidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class NationalityidtypeClass implements Nationalityidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Nationalityidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Nationalityidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Nationalityidtype): NationalityidtypeClass {
    return new NationalityidtypeClass(json);
  }
}

export interface Naturecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class NaturecodetypeClass implements Naturecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Naturecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Naturecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Naturecodetype): NaturecodetypeClass {
    return new NaturecodetypeClass(json);
  }
}

export interface Netnetweightmeasuretype {
  unitcode: any;
}


export class NetnetweightmeasuretypeClass implements Netnetweightmeasuretype {
  unitcode: any;

  constructor(data: Partial<Netnetweightmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Netnetweightmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Netnetweightmeasuretype): NetnetweightmeasuretypeClass {
    return new NetnetweightmeasuretypeClass(json);
  }
}

export interface Netvolumemeasuretype {
  unitcode: any;
}


export class NetvolumemeasuretypeClass implements Netvolumemeasuretype {
  unitcode: any;

  constructor(data: Partial<Netvolumemeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Netvolumemeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Netvolumemeasuretype): NetvolumemeasuretypeClass {
    return new NetvolumemeasuretypeClass(json);
  }
}

export interface Netweightmeasuretype {
  unitcode: any;
}


export class NetweightmeasuretypeClass implements Netweightmeasuretype {
  unitcode: any;

  constructor(data: Partial<Netweightmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Netweightmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Netweightmeasuretype): NetweightmeasuretypeClass {
    return new NetweightmeasuretypeClass(json);
  }
}

export interface Networkidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class NetworkidtypeClass implements Networkidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Networkidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Networkidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Networkidtype): NetworkidtypeClass {
    return new NetworkidtypeClass(json);
  }
}

export interface Notetype {
  languageid?: any;
}


export class NotetypeClass implements Notetype {
  languageid?: any;

  constructor(data: Partial<Notetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Notetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Notetype): NotetypeClass {
    return new NotetypeClass(json);
  }
}

export interface Numberidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class NumberidtypeClass implements Numberidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Numberidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Numberidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Numberidtype): NumberidtypeClass {
    return new NumberidtypeClass(json);
  }
}

export interface Occurrencedatetype {
}


export class OccurrencedatetypeClass implements Occurrencedatetype {

  constructor(data: Partial<Occurrencedatetype> = {}) {
  }

  toJSON(): Occurrencedatetype {
    return {
    };
  }

  static fromJSON(json: Occurrencedatetype): OccurrencedatetypeClass {
    return new OccurrencedatetypeClass(json);
  }
}

export interface Occurrencetimetype {
}


export class OccurrencetimetypeClass implements Occurrencetimetype {

  constructor(data: Partial<Occurrencetimetype> = {}) {
  }

  toJSON(): Occurrencetimetype {
    return {
    };
  }

  static fromJSON(json: Occurrencetimetype): OccurrencetimetypeClass {
    return new OccurrencetimetypeClass(json);
  }
}

export interface Oncarriageindicatortype {
}


export class OncarriageindicatortypeClass implements Oncarriageindicatortype {

  constructor(data: Partial<Oncarriageindicatortype> = {}) {
  }

  toJSON(): Oncarriageindicatortype {
    return {
    };
  }

  static fromJSON(json: Oncarriageindicatortype): OncarriageindicatortypeClass {
    return new OncarriageindicatortypeClass(json);
  }
}

export interface Orangehazardplacardidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class OrangehazardplacardidtypeClass implements Orangehazardplacardidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Orangehazardplacardidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Orangehazardplacardidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Orangehazardplacardidtype): OrangehazardplacardidtypeClass {
    return new OrangehazardplacardidtypeClass(json);
  }
}

export interface Orderableindicatortype {
}


export class OrderableindicatortypeClass implements Orderableindicatortype {

  constructor(data: Partial<Orderableindicatortype> = {}) {
  }

  toJSON(): Orderableindicatortype {
    return {
    };
  }

  static fromJSON(json: Orderableindicatortype): OrderableindicatortypeClass {
    return new OrderableindicatortypeClass(json);
  }
}

export interface Orderableunittype {
  languageid?: any;
}


export class OrderableunittypeClass implements Orderableunittype {
  languageid?: any;

  constructor(data: Partial<Orderableunittype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Orderableunittype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Orderableunittype): OrderableunittypeClass {
    return new OrderableunittypeClass(json);
  }
}

export interface Orderableunitfactorratetype {
}


export class OrderableunitfactorratetypeClass implements Orderableunitfactorratetype {

  constructor(data: Partial<Orderableunitfactorratetype> = {}) {
  }

  toJSON(): Orderableunitfactorratetype {
    return {
    };
  }

  static fromJSON(json: Orderableunitfactorratetype): OrderableunitfactorratetypeClass {
    return new OrderableunitfactorratetypeClass(json);
  }
}

export interface Orderidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class OrderidtypeClass implements Orderidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Orderidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Orderidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Orderidtype): OrderidtypeClass {
    return new OrderidtypeClass(json);
  }
}

export interface Orderquantitytype {
  unitcode?: any;
}


export class OrderquantitytypeClass implements Orderquantitytype {
  unitcode?: any;

  constructor(data: Partial<Orderquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Orderquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Orderquantitytype): OrderquantitytypeClass {
    return new OrderquantitytypeClass(json);
  }
}

export interface Orderquantityincrementnumerictype {
}


export class OrderquantityincrementnumerictypeClass implements Orderquantityincrementnumerictype {

  constructor(data: Partial<Orderquantityincrementnumerictype> = {}) {
  }

  toJSON(): Orderquantityincrementnumerictype {
    return {
    };
  }

  static fromJSON(json: Orderquantityincrementnumerictype): OrderquantityincrementnumerictypeClass {
    return new OrderquantityincrementnumerictypeClass(json);
  }
}

export interface Organizationdepartmenttype {
  languageid?: any;
}


export class OrganizationdepartmenttypeClass implements Organizationdepartmenttype {
  languageid?: any;

  constructor(data: Partial<Organizationdepartmenttype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Organizationdepartmenttype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Organizationdepartmenttype): OrganizationdepartmenttypeClass {
    return new OrganizationdepartmenttypeClass(json);
  }
}

export interface Originaljobidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class OriginaljobidtypeClass implements Originaljobidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Originaljobidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Originaljobidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Originaljobidtype): OriginaljobidtypeClass {
    return new OriginaljobidtypeClass(json);
  }
}

export interface Otherinstructiontype {
  languageid?: any;
}


export class OtherinstructiontypeClass implements Otherinstructiontype {
  languageid?: any;

  constructor(data: Partial<Otherinstructiontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Otherinstructiontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Otherinstructiontype): OtherinstructiontypeClass {
    return new OtherinstructiontypeClass(json);
  }
}

export interface Outstandingquantitytype {
  unitcode?: any;
}


export class OutstandingquantitytypeClass implements Outstandingquantitytype {
  unitcode?: any;

  constructor(data: Partial<Outstandingquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Outstandingquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Outstandingquantitytype): OutstandingquantitytypeClass {
    return new OutstandingquantitytypeClass(json);
  }
}

export interface Outstandingreasontype {
  languageid?: any;
}


export class OutstandingreasontypeClass implements Outstandingreasontype {
  languageid?: any;

  constructor(data: Partial<Outstandingreasontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Outstandingreasontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Outstandingreasontype): OutstandingreasontypeClass {
    return new OutstandingreasontypeClass(json);
  }
}

export interface Oversupplyquantitytype {
  unitcode?: any;
}


export class OversupplyquantitytypeClass implements Oversupplyquantitytype {
  unitcode?: any;

  constructor(data: Partial<Oversupplyquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Oversupplyquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Oversupplyquantitytype): OversupplyquantitytypeClass {
    return new OversupplyquantitytypeClass(json);
  }
}

export interface Ownertypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class OwnertypecodetypeClass implements Ownertypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Ownertypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Ownertypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Ownertypecodetype): OwnertypecodetypeClass {
    return new OwnertypecodetypeClass(json);
  }
}

export interface Packagelevelcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PackagelevelcodetypeClass implements Packagelevelcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Packagelevelcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Packagelevelcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Packagelevelcodetype): PackagelevelcodetypeClass {
    return new PackagelevelcodetypeClass(json);
  }
}

export interface Packagequantitytype {
  unitcode?: any;
}


export class PackagequantitytypeClass implements Packagequantitytype {
  unitcode?: any;

  constructor(data: Partial<Packagequantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Packagequantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Packagequantitytype): PackagequantitytypeClass {
    return new PackagequantitytypeClass(json);
  }
}

export interface Packagesquantitytype {
  unitcode?: any;
}


export class PackagesquantitytypeClass implements Packagesquantitytype {
  unitcode?: any;

  constructor(data: Partial<Packagesquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Packagesquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Packagesquantitytype): PackagesquantitytypeClass {
    return new PackagesquantitytypeClass(json);
  }
}

export interface Packagingtypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PackagingtypecodetypeClass implements Packagingtypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Packagingtypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Packagingtypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Packagingtypecodetype): PackagingtypecodetypeClass {
    return new PackagingtypecodetypeClass(json);
  }
}

export interface Packingcriteriacodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PackingcriteriacodetypeClass implements Packingcriteriacodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Packingcriteriacodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Packingcriteriacodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Packingcriteriacodetype): PackingcriteriacodetypeClass {
    return new PackingcriteriacodetypeClass(json);
  }
}

export interface Packingmaterialtype {
  languageid?: any;
}


export class PackingmaterialtypeClass implements Packingmaterialtype {
  languageid?: any;

  constructor(data: Partial<Packingmaterialtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Packingmaterialtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Packingmaterialtype): PackingmaterialtypeClass {
    return new PackingmaterialtypeClass(json);
  }
}

export interface Packlevelcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PacklevelcodetypeClass implements Packlevelcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Packlevelcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Packlevelcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Packlevelcodetype): PacklevelcodetypeClass {
    return new PacklevelcodetypeClass(json);
  }
}

export interface Packquantitytype {
  unitcode?: any;
}


export class PackquantitytypeClass implements Packquantitytype {
  unitcode?: any;

  constructor(data: Partial<Packquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Packquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Packquantitytype): PackquantitytypeClass {
    return new PackquantitytypeClass(json);
  }
}

export interface Packsizenumerictype {
}


export class PacksizenumerictypeClass implements Packsizenumerictype {

  constructor(data: Partial<Packsizenumerictype> = {}) {
  }

  toJSON(): Packsizenumerictype {
    return {
    };
  }

  static fromJSON(json: Packsizenumerictype): PacksizenumerictypeClass {
    return new PacksizenumerictypeClass(json);
  }
}

export interface Paidamounttype {
  currencyid: any;
}


export class PaidamounttypeClass implements Paidamounttype {
  currencyid: any;

  constructor(data: Partial<Paidamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Paidamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Paidamounttype): PaidamounttypeClass {
    return new PaidamounttypeClass(json);
  }
}

export interface Paiddatetype {
}


export class PaiddatetypeClass implements Paiddatetype {

  constructor(data: Partial<Paiddatetype> = {}) {
  }

  toJSON(): Paiddatetype {
    return {
    };
  }

  static fromJSON(json: Paiddatetype): PaiddatetypeClass {
    return new PaiddatetypeClass(json);
  }
}

export interface Paidtimetype {
}


export class PaidtimetypeClass implements Paidtimetype {

  constructor(data: Partial<Paidtimetype> = {}) {
  }

  toJSON(): Paidtimetype {
    return {
    };
  }

  static fromJSON(json: Paidtimetype): PaidtimetypeClass {
    return new PaidtimetypeClass(json);
  }
}

export interface Parentdocumentidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ParentdocumentidtypeClass implements Parentdocumentidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Parentdocumentidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Parentdocumentidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Parentdocumentidtype): ParentdocumentidtypeClass {
    return new ParentdocumentidtypeClass(json);
  }
}

export interface Parentdocumenttypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ParentdocumenttypecodetypeClass implements Parentdocumenttypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Parentdocumenttypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Parentdocumenttypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Parentdocumenttypecodetype): ParentdocumenttypecodetypeClass {
    return new ParentdocumenttypecodetypeClass(json);
  }
}

export interface Partialdeliveryindicatortype {
}


export class PartialdeliveryindicatortypeClass implements Partialdeliveryindicatortype {

  constructor(data: Partial<Partialdeliveryindicatortype> = {}) {
  }

  toJSON(): Partialdeliveryindicatortype {
    return {
    };
  }

  static fromJSON(json: Partialdeliveryindicatortype): PartialdeliveryindicatortypeClass {
    return new PartialdeliveryindicatortypeClass(json);
  }
}

export interface Payableamounttype {
  currencyid: any;
}


export class PayableamounttypeClass implements Payableamounttype {
  currencyid: any;

  constructor(data: Partial<Payableamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Payableamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Payableamounttype): PayableamounttypeClass {
    return new PayableamounttypeClass(json);
  }
}

export interface Payableroundingamounttype {
  currencyid: any;
}


export class PayableroundingamounttypeClass implements Payableroundingamounttype {
  currencyid: any;

  constructor(data: Partial<Payableroundingamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Payableroundingamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Payableroundingamounttype): PayableroundingamounttypeClass {
    return new PayableroundingamounttypeClass(json);
  }
}

export interface Payerreferencetype {
  languageid?: any;
}


export class PayerreferencetypeClass implements Payerreferencetype {
  languageid?: any;

  constructor(data: Partial<Payerreferencetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Payerreferencetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Payerreferencetype): PayerreferencetypeClass {
    return new PayerreferencetypeClass(json);
  }
}

export interface Paymentalternativecurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PaymentalternativecurrencycodetypeClass implements Paymentalternativecurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Paymentalternativecurrencycodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Paymentalternativecurrencycodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Paymentalternativecurrencycodetype): PaymentalternativecurrencycodetypeClass {
    return new PaymentalternativecurrencycodetypeClass(json);
  }
}

export interface Paymentamounttype {
  currencyid: any;
}


export class PaymentamounttypeClass implements Paymentamounttype {
  currencyid: any;

  constructor(data: Partial<Paymentamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Paymentamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Paymentamounttype): PaymentamounttypeClass {
    return new PaymentamounttypeClass(json);
  }
}

export interface Paymentchannelcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PaymentchannelcodetypeClass implements Paymentchannelcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Paymentchannelcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Paymentchannelcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Paymentchannelcodetype): PaymentchannelcodetypeClass {
    return new PaymentchannelcodetypeClass(json);
  }
}

export interface Paymentcurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PaymentcurrencycodetypeClass implements Paymentcurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Paymentcurrencycodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Paymentcurrencycodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Paymentcurrencycodetype): PaymentcurrencycodetypeClass {
    return new PaymentcurrencycodetypeClass(json);
  }
}

export interface Paymentduedatetype {
}


export class PaymentduedatetypeClass implements Paymentduedatetype {

  constructor(data: Partial<Paymentduedatetype> = {}) {
  }

  toJSON(): Paymentduedatetype {
    return {
    };
  }

  static fromJSON(json: Paymentduedatetype): PaymentduedatetypeClass {
    return new PaymentduedatetypeClass(json);
  }
}

export interface Paymentidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class PaymentidtypeClass implements Paymentidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Paymentidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Paymentidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Paymentidtype): PaymentidtypeClass {
    return new PaymentidtypeClass(json);
  }
}

export interface Paymentmeanscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PaymentmeanscodetypeClass implements Paymentmeanscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Paymentmeanscodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Paymentmeanscodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Paymentmeanscodetype): PaymentmeanscodetypeClass {
    return new PaymentmeanscodetypeClass(json);
  }
}

export interface Paymentmeansidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class PaymentmeansidtypeClass implements Paymentmeansidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Paymentmeansidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Paymentmeansidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Paymentmeansidtype): PaymentmeansidtypeClass {
    return new PaymentmeansidtypeClass(json);
  }
}

export interface Paymentnotetype {
  languageid?: any;
}


export class PaymentnotetypeClass implements Paymentnotetype {
  languageid?: any;

  constructor(data: Partial<Paymentnotetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Paymentnotetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Paymentnotetype): PaymentnotetypeClass {
    return new PaymentnotetypeClass(json);
  }
}

export interface Paymentorderreferencetype {
  languageid?: any;
}


export class PaymentorderreferencetypeClass implements Paymentorderreferencetype {
  languageid?: any;

  constructor(data: Partial<Paymentorderreferencetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Paymentorderreferencetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Paymentorderreferencetype): PaymentorderreferencetypeClass {
    return new PaymentorderreferencetypeClass(json);
  }
}

export interface Penaltysurchargepercenttype {
}


export class PenaltysurchargepercenttypeClass implements Penaltysurchargepercenttype {

  constructor(data: Partial<Penaltysurchargepercenttype> = {}) {
  }

  toJSON(): Penaltysurchargepercenttype {
    return {
    };
  }

  static fromJSON(json: Penaltysurchargepercenttype): PenaltysurchargepercenttypeClass {
    return new PenaltysurchargepercenttypeClass(json);
  }
}

export interface Percenttype {
}


export class PercenttypeClass implements Percenttype {

  constructor(data: Partial<Percenttype> = {}) {
  }

  toJSON(): Percenttype {
    return {
    };
  }

  static fromJSON(json: Percenttype): PercenttypeClass {
    return new PercenttypeClass(json);
  }
}

export interface Perunitamounttype {
  currencyid: any;
}


export class PerunitamounttypeClass implements Perunitamounttype {
  currencyid: any;

  constructor(data: Partial<Perunitamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Perunitamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Perunitamounttype): PerunitamounttypeClass {
    return new PerunitamounttypeClass(json);
  }
}

export interface Placardendorsementtype {
  languageid?: any;
}


export class PlacardendorsementtypeClass implements Placardendorsementtype {
  languageid?: any;

  constructor(data: Partial<Placardendorsementtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Placardendorsementtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Placardendorsementtype): PlacardendorsementtypeClass {
    return new PlacardendorsementtypeClass(json);
  }
}

export interface Placardnotationtype {
  languageid?: any;
}


export class PlacardnotationtypeClass implements Placardnotationtype {
  languageid?: any;

  constructor(data: Partial<Placardnotationtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Placardnotationtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Placardnotationtype): PlacardnotationtypeClass {
    return new PlacardnotationtypeClass(json);
  }
}

export interface Plotidentificationtype {
  languageid?: any;
}


export class PlotidentificationtypeClass implements Plotidentificationtype {
  languageid?: any;

  constructor(data: Partial<Plotidentificationtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Plotidentificationtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Plotidentificationtype): PlotidentificationtypeClass {
    return new PlotidentificationtypeClass(json);
  }
}

export interface Positioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PositioncodetypeClass implements Positioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Positioncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Positioncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Positioncodetype): PositioncodetypeClass {
    return new PositioncodetypeClass(json);
  }
}

export interface Postalzonetype {
  languageid?: any;
}


export class PostalzonetypeClass implements Postalzonetype {
  languageid?: any;

  constructor(data: Partial<Postalzonetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Postalzonetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Postalzonetype): PostalzonetypeClass {
    return new PostalzonetypeClass(json);
  }
}

export interface Postboxtype {
  languageid?: any;
}


export class PostboxtypeClass implements Postboxtype {
  languageid?: any;

  constructor(data: Partial<Postboxtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Postboxtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Postboxtype): PostboxtypeClass {
    return new PostboxtypeClass(json);
  }
}

export interface Precarriageindicatortype {
}


export class PrecarriageindicatortypeClass implements Precarriageindicatortype {

  constructor(data: Partial<Precarriageindicatortype> = {}) {
  }

  toJSON(): Precarriageindicatortype {
    return {
    };
  }

  static fromJSON(json: Precarriageindicatortype): PrecarriageindicatortypeClass {
    return new PrecarriageindicatortypeClass(json);
  }
}

export interface Preferencecriterioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PreferencecriterioncodetypeClass implements Preferencecriterioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Preferencecriterioncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Preferencecriterioncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Preferencecriterioncodetype): PreferencecriterioncodetypeClass {
    return new PreferencecriterioncodetypeClass(json);
  }
}

export interface Prepaidamounttype {
  currencyid: any;
}


export class PrepaidamounttypeClass implements Prepaidamounttype {
  currencyid: any;

  constructor(data: Partial<Prepaidamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Prepaidamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Prepaidamounttype): PrepaidamounttypeClass {
    return new PrepaidamounttypeClass(json);
  }
}

export interface Prepaidindicatortype {
}


export class PrepaidindicatortypeClass implements Prepaidindicatortype {

  constructor(data: Partial<Prepaidindicatortype> = {}) {
  }

  toJSON(): Prepaidindicatortype {
    return {
    };
  }

  static fromJSON(json: Prepaidindicatortype): PrepaidindicatortypeClass {
    return new PrepaidindicatortypeClass(json);
  }
}

export interface Prepaidpaymentreferenceidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class PrepaidpaymentreferenceidtypeClass implements Prepaidpaymentreferenceidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Prepaidpaymentreferenceidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Prepaidpaymentreferenceidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Prepaidpaymentreferenceidtype): PrepaidpaymentreferenceidtypeClass {
    return new PrepaidpaymentreferenceidtypeClass(json);
  }
}

export interface Previousjobidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class PreviousjobidtypeClass implements Previousjobidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Previousjobidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Previousjobidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Previousjobidtype): PreviousjobidtypeClass {
    return new PreviousjobidtypeClass(json);
  }
}

export interface Previousversionidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class PreviousversionidtypeClass implements Previousversionidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Previousversionidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Previousversionidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Previousversionidtype): PreviousversionidtypeClass {
    return new PreviousversionidtypeClass(json);
  }
}

export interface Priceamounttype {
  currencyid: any;
}


export class PriceamounttypeClass implements Priceamounttype {
  currencyid: any;

  constructor(data: Partial<Priceamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Priceamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Priceamounttype): PriceamounttypeClass {
    return new PriceamounttypeClass(json);
  }
}

export interface Pricechangereasontype {
  languageid?: any;
}


export class PricechangereasontypeClass implements Pricechangereasontype {
  languageid?: any;

  constructor(data: Partial<Pricechangereasontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Pricechangereasontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Pricechangereasontype): PricechangereasontypeClass {
    return new PricechangereasontypeClass(json);
  }
}

export interface Pricetypetype {
  languageid?: any;
}


export class PricetypetypeClass implements Pricetypetype {
  languageid?: any;

  constructor(data: Partial<Pricetypetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Pricetypetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Pricetypetype): PricetypetypeClass {
    return new PricetypetypeClass(json);
  }
}

export interface Pricetypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PricetypecodetypeClass implements Pricetypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Pricetypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Pricetypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Pricetypecodetype): PricetypecodetypeClass {
    return new PricetypecodetypeClass(json);
  }
}

export interface Pricingcurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PricingcurrencycodetypeClass implements Pricingcurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Pricingcurrencycodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Pricingcurrencycodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Pricingcurrencycodetype): PricingcurrencycodetypeClass {
    return new PricingcurrencycodetypeClass(json);
  }
}

export interface Pricingupdaterequestindicatortype {
}


export class PricingupdaterequestindicatortypeClass implements Pricingupdaterequestindicatortype {

  constructor(data: Partial<Pricingupdaterequestindicatortype> = {}) {
  }

  toJSON(): Pricingupdaterequestindicatortype {
    return {
    };
  }

  static fromJSON(json: Pricingupdaterequestindicatortype): PricingupdaterequestindicatortypeClass {
    return new PricingupdaterequestindicatortypeClass(json);
  }
}

export interface Primaryaccountnumberidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class PrimaryaccountnumberidtypeClass implements Primaryaccountnumberidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Primaryaccountnumberidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Primaryaccountnumberidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Primaryaccountnumberidtype): PrimaryaccountnumberidtypeClass {
    return new PrimaryaccountnumberidtypeClass(json);
  }
}

export interface Printqualifiertype {
  languageid?: any;
}


export class PrintqualifiertypeClass implements Printqualifiertype {
  languageid?: any;

  constructor(data: Partial<Printqualifiertype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Printqualifiertype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Printqualifiertype): PrintqualifiertypeClass {
    return new PrintqualifiertypeClass(json);
  }
}

export interface Prioritytype {
  languageid?: any;
}


export class PrioritytypeClass implements Prioritytype {
  languageid?: any;

  constructor(data: Partial<Prioritytype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Prioritytype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Prioritytype): PrioritytypeClass {
    return new PrioritytypeClass(json);
  }
}

export interface Producttraceidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ProducttraceidtypeClass implements Producttraceidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Producttraceidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Producttraceidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Producttraceidtype): ProducttraceidtypeClass {
    return new ProducttraceidtypeClass(json);
  }
}

export interface Profileidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ProfileidtypeClass implements Profileidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Profileidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Profileidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Profileidtype): ProfileidtypeClass {
    return new ProfileidtypeClass(json);
  }
}

export interface Providertypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ProvidertypecodetypeClass implements Providertypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Providertypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Providertypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Providertypecodetype): ProvidertypecodetypeClass {
    return new ProvidertypecodetypeClass(json);
  }
}

export interface Qualifiertype {
  languageid?: any;
}


export class QualifiertypeClass implements Qualifiertype {
  languageid?: any;

  constructor(data: Partial<Qualifiertype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Qualifiertype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Qualifiertype): QualifiertypeClass {
    return new QualifiertypeClass(json);
  }
}

export interface Quantitytype {
  unitcode?: any;
}


export class QuantitytypeClass implements Quantitytype {
  unitcode?: any;

  constructor(data: Partial<Quantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Quantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Quantitytype): QuantitytypeClass {
    return new QuantitytypeClass(json);
  }
}

export interface Railcaridtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class RailcaridtypeClass implements Railcaridtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Railcaridtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Railcaridtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Railcaridtype): RailcaridtypeClass {
    return new RailcaridtypeClass(json);
  }
}

export interface Reasontype {
  languageid?: any;
}


export class ReasontypeClass implements Reasontype {
  languageid?: any;

  constructor(data: Partial<Reasontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Reasontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Reasontype): ReasontypeClass {
    return new ReasontypeClass(json);
  }
}

export interface Receiveddatetype {
}


export class ReceiveddatetypeClass implements Receiveddatetype {

  constructor(data: Partial<Receiveddatetype> = {}) {
  }

  toJSON(): Receiveddatetype {
    return {
    };
  }

  static fromJSON(json: Receiveddatetype): ReceiveddatetypeClass {
    return new ReceiveddatetypeClass(json);
  }
}

export interface Receivedquantitytype {
  unitcode?: any;
}


export class ReceivedquantitytypeClass implements Receivedquantitytype {
  unitcode?: any;

  constructor(data: Partial<Receivedquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Receivedquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Receivedquantitytype): ReceivedquantitytypeClass {
    return new ReceivedquantitytypeClass(json);
  }
}

export interface Referencetype {
  languageid?: any;
}


export class ReferencetypeClass implements Referencetype {
  languageid?: any;

  constructor(data: Partial<Referencetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Referencetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Referencetype): ReferencetypeClass {
    return new ReferencetypeClass(json);
  }
}

export interface Referencedatetype {
}


export class ReferencedatetypeClass implements Referencedatetype {

  constructor(data: Partial<Referencedatetype> = {}) {
  }

  toJSON(): Referencedatetype {
    return {
    };
  }

  static fromJSON(json: Referencedatetype): ReferencedatetypeClass {
    return new ReferencedatetypeClass(json);
  }
}

export interface Referenceeventcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ReferenceeventcodetypeClass implements Referenceeventcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Referenceeventcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Referenceeventcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Referenceeventcodetype): ReferenceeventcodetypeClass {
    return new ReferenceeventcodetypeClass(json);
  }
}

export interface Referenceidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ReferenceidtypeClass implements Referenceidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Referenceidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Referenceidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Referenceidtype): ReferenceidtypeClass {
    return new ReferenceidtypeClass(json);
  }
}

export interface Referencetimetype {
}


export class ReferencetimetypeClass implements Referencetimetype {

  constructor(data: Partial<Referencetimetype> = {}) {
  }

  toJSON(): Referencetimetype {
    return {
    };
  }

  static fromJSON(json: Referencetimetype): ReferencetimetypeClass {
    return new ReferencetimetypeClass(json);
  }
}

export interface Refrigerationonindicatortype {
}


export class RefrigerationonindicatortypeClass implements Refrigerationonindicatortype {

  constructor(data: Partial<Refrigerationonindicatortype> = {}) {
  }

  toJSON(): Refrigerationonindicatortype {
    return {
    };
  }

  static fromJSON(json: Refrigerationonindicatortype): RefrigerationonindicatortypeClass {
    return new RefrigerationonindicatortypeClass(json);
  }
}

export interface Regiontype {
  languageid?: any;
}


export class RegiontypeClass implements Regiontype {
  languageid?: any;

  constructor(data: Partial<Regiontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Regiontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Regiontype): RegiontypeClass {
    return new RegiontypeClass(json);
  }
}

export interface Registrationidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class RegistrationidtypeClass implements Registrationidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Registrationidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Registrationidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Registrationidtype): RegistrationidtypeClass {
    return new RegistrationidtypeClass(json);
  }
}

export interface Registrationnametype {
  languageid?: any;
}


export class RegistrationnametypeClass implements Registrationnametype {
  languageid?: any;

  constructor(data: Partial<Registrationnametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Registrationnametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Registrationnametype): RegistrationnametypeClass {
    return new RegistrationnametypeClass(json);
  }
}

export interface Registrationnationalitytype {
  languageid?: any;
}


export class RegistrationnationalitytypeClass implements Registrationnationalitytype {
  languageid?: any;

  constructor(data: Partial<Registrationnationalitytype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Registrationnationalitytype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Registrationnationalitytype): RegistrationnationalitytypeClass {
    return new RegistrationnationalitytypeClass(json);
  }
}

export interface Registrationnationalityidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class RegistrationnationalityidtypeClass implements Registrationnationalityidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Registrationnationalityidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Registrationnationalityidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Registrationnationalityidtype): RegistrationnationalityidtypeClass {
    return new RegistrationnationalityidtypeClass(json);
  }
}

export interface Rejectactioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class RejectactioncodetypeClass implements Rejectactioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Rejectactioncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Rejectactioncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Rejectactioncodetype): RejectactioncodetypeClass {
    return new RejectactioncodetypeClass(json);
  }
}

export interface Rejectedquantitytype {
  unitcode?: any;
}


export class RejectedquantitytypeClass implements Rejectedquantitytype {
  unitcode?: any;

  constructor(data: Partial<Rejectedquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Rejectedquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Rejectedquantitytype): RejectedquantitytypeClass {
    return new RejectedquantitytypeClass(json);
  }
}

export interface Rejectionnotetype {
  languageid?: any;
}


export class RejectionnotetypeClass implements Rejectionnotetype {
  languageid?: any;

  constructor(data: Partial<Rejectionnotetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Rejectionnotetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Rejectionnotetype): RejectionnotetypeClass {
    return new RejectionnotetypeClass(json);
  }
}

export interface Rejectreasontype {
  languageid?: any;
}


export class RejectreasontypeClass implements Rejectreasontype {
  languageid?: any;

  constructor(data: Partial<Rejectreasontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Rejectreasontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Rejectreasontype): RejectreasontypeClass {
    return new RejectreasontypeClass(json);
  }
}

export interface Rejectreasoncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class RejectreasoncodetypeClass implements Rejectreasoncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Rejectreasoncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Rejectreasoncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Rejectreasoncodetype): RejectreasoncodetypeClass {
    return new RejectreasoncodetypeClass(json);
  }
}

export interface Remarkstype {
  languageid?: any;
}


export class RemarkstypeClass implements Remarkstype {
  languageid?: any;

  constructor(data: Partial<Remarkstype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Remarkstype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Remarkstype): RemarkstypeClass {
    return new RemarkstypeClass(json);
  }
}

export interface Remindersequencenumerictype {
}


export class RemindersequencenumerictypeClass implements Remindersequencenumerictype {

  constructor(data: Partial<Remindersequencenumerictype> = {}) {
  }

  toJSON(): Remindersequencenumerictype {
    return {
    };
  }

  static fromJSON(json: Remindersequencenumerictype): RemindersequencenumerictypeClass {
    return new RemindersequencenumerictypeClass(json);
  }
}

export interface Remindertypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class RemindertypecodetypeClass implements Remindertypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Remindertypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Remindertypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Remindertypecodetype): RemindertypecodetypeClass {
    return new RemindertypecodetypeClass(json);
  }
}

export interface Requesteddespatchdatetype {
}


export class RequesteddespatchdatetypeClass implements Requesteddespatchdatetype {

  constructor(data: Partial<Requesteddespatchdatetype> = {}) {
  }

  toJSON(): Requesteddespatchdatetype {
    return {
    };
  }

  static fromJSON(json: Requesteddespatchdatetype): RequesteddespatchdatetypeClass {
    return new RequesteddespatchdatetypeClass(json);
  }
}

export interface Requesteddespatchtimetype {
}


export class RequesteddespatchtimetypeClass implements Requesteddespatchtimetype {

  constructor(data: Partial<Requesteddespatchtimetype> = {}) {
  }

  toJSON(): Requesteddespatchtimetype {
    return {
    };
  }

  static fromJSON(json: Requesteddespatchtimetype): RequesteddespatchtimetypeClass {
    return new RequesteddespatchtimetypeClass(json);
  }
}

export interface Requestedinvoicecurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class RequestedinvoicecurrencycodetypeClass implements Requestedinvoicecurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Requestedinvoicecurrencycodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Requestedinvoicecurrencycodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Requestedinvoicecurrencycodetype): RequestedinvoicecurrencycodetypeClass {
    return new RequestedinvoicecurrencycodetypeClass(json);
  }
}

export interface Requiredcustomsidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class RequiredcustomsidtypeClass implements Requiredcustomsidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Requiredcustomsidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Requiredcustomsidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Requiredcustomsidtype): RequiredcustomsidtypeClass {
    return new RequiredcustomsidtypeClass(json);
  }
}

export interface Responsecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ResponsecodetypeClass implements Responsecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Responsecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Responsecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Responsecodetype): ResponsecodetypeClass {
    return new ResponsecodetypeClass(json);
  }
}

export interface Responsedatetype {
}


export class ResponsedatetypeClass implements Responsedatetype {

  constructor(data: Partial<Responsedatetype> = {}) {
  }

  toJSON(): Responsedatetype {
    return {
    };
  }

  static fromJSON(json: Responsedatetype): ResponsedatetypeClass {
    return new ResponsedatetypeClass(json);
  }
}

export interface Responsetimetype {
}


export class ResponsetimetypeClass implements Responsetimetype {

  constructor(data: Partial<Responsetimetype> = {}) {
  }

  toJSON(): Responsetimetype {
    return {
    };
  }

  static fromJSON(json: Responsetimetype): ResponsetimetypeClass {
    return new ResponsetimetypeClass(json);
  }
}

export interface Returnabilityindicatortype {
}


export class ReturnabilityindicatortypeClass implements Returnabilityindicatortype {

  constructor(data: Partial<Returnabilityindicatortype> = {}) {
  }

  toJSON(): Returnabilityindicatortype {
    return {
    };
  }

  static fromJSON(json: Returnabilityindicatortype): ReturnabilityindicatortypeClass {
    return new ReturnabilityindicatortypeClass(json);
  }
}

export interface Returnablematerialindicatortype {
}


export class ReturnablematerialindicatortypeClass implements Returnablematerialindicatortype {

  constructor(data: Partial<Returnablematerialindicatortype> = {}) {
  }

  toJSON(): Returnablematerialindicatortype {
    return {
    };
  }

  static fromJSON(json: Returnablematerialindicatortype): ReturnablematerialindicatortypeClass {
    return new ReturnablematerialindicatortypeClass(json);
  }
}

export interface Revisiondatetype {
}


export class RevisiondatetypeClass implements Revisiondatetype {

  constructor(data: Partial<Revisiondatetype> = {}) {
  }

  toJSON(): Revisiondatetype {
    return {
    };
  }

  static fromJSON(json: Revisiondatetype): RevisiondatetypeClass {
    return new RevisiondatetypeClass(json);
  }
}

export interface Revisiontimetype {
}


export class RevisiontimetypeClass implements Revisiontimetype {

  constructor(data: Partial<Revisiontimetype> = {}) {
  }

  toJSON(): Revisiontimetype {
    return {
    };
  }

  static fromJSON(json: Revisiontimetype): RevisiontimetypeClass {
    return new RevisiontimetypeClass(json);
  }
}

export interface Rolecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class RolecodetypeClass implements Rolecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Rolecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Rolecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Rolecodetype): RolecodetypeClass {
    return new RolecodetypeClass(json);
  }
}

export interface Roomtype {
  languageid?: any;
}


export class RoomtypeClass implements Roomtype {
  languageid?: any;

  constructor(data: Partial<Roomtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Roomtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Roomtype): RoomtypeClass {
    return new RoomtypeClass(json);
  }
}

export interface Roundingamounttype {
  currencyid: any;
}


export class RoundingamounttypeClass implements Roundingamounttype {
  currencyid: any;

  constructor(data: Partial<Roundingamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Roundingamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Roundingamounttype): RoundingamounttypeClass {
    return new RoundingamounttypeClass(json);
  }
}

export interface Salesorderidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SalesorderidtypeClass implements Salesorderidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Salesorderidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Salesorderidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Salesorderidtype): SalesorderidtypeClass {
    return new SalesorderidtypeClass(json);
  }
}

export interface Salesorderlineidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SalesorderlineidtypeClass implements Salesorderlineidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Salesorderlineidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Salesorderlineidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Salesorderlineidtype): SalesorderlineidtypeClass {
    return new SalesorderlineidtypeClass(json);
  }
}

export interface Schemeuritype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SchemeuritypeClass implements Schemeuritype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Schemeuritype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Schemeuritype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Schemeuritype): SchemeuritypeClass {
    return new SchemeuritypeClass(json);
  }
}

export interface Sealingpartytypetype {
  languageid?: any;
}


export class SealingpartytypetypeClass implements Sealingpartytypetype {
  languageid?: any;

  constructor(data: Partial<Sealingpartytypetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Sealingpartytypetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Sealingpartytypetype): SealingpartytypetypeClass {
    return new SealingpartytypetypeClass(json);
  }
}

export interface Sealissuertypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class SealissuertypecodetypeClass implements Sealissuertypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Sealissuertypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Sealissuertypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Sealissuertypecodetype): SealissuertypecodetypeClass {
    return new SealissuertypecodetypeClass(json);
  }
}

export interface Sealstatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class SealstatuscodetypeClass implements Sealstatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Sealstatuscodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Sealstatuscodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Sealstatuscodetype): SealstatuscodetypeClass {
    return new SealstatuscodetypeClass(json);
  }
}

export interface Sequenceidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SequenceidtypeClass implements Sequenceidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Sequenceidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Sequenceidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Sequenceidtype): SequenceidtypeClass {
    return new SequenceidtypeClass(json);
  }
}

export interface Sequencenumberidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SequencenumberidtypeClass implements Sequencenumberidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Sequencenumberidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Sequencenumberidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Sequencenumberidtype): SequencenumberidtypeClass {
    return new SequencenumberidtypeClass(json);
  }
}

export interface Sequencenumerictype {
}


export class SequencenumerictypeClass implements Sequencenumerictype {

  constructor(data: Partial<Sequencenumerictype> = {}) {
  }

  toJSON(): Sequencenumerictype {
    return {
    };
  }

  static fromJSON(json: Sequencenumerictype): SequencenumerictypeClass {
    return new SequencenumerictypeClass(json);
  }
}

export interface Serialidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SerialidtypeClass implements Serialidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Serialidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Serialidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Serialidtype): SerialidtypeClass {
    return new SerialidtypeClass(json);
  }
}

export interface Settlementdiscountpercenttype {
}


export class SettlementdiscountpercenttypeClass implements Settlementdiscountpercenttype {

  constructor(data: Partial<Settlementdiscountpercenttype> = {}) {
  }

  toJSON(): Settlementdiscountpercenttype {
    return {
    };
  }

  static fromJSON(json: Settlementdiscountpercenttype): SettlementdiscountpercenttypeClass {
    return new SettlementdiscountpercenttypeClass(json);
  }
}

export interface Shippingmarkstype {
  languageid?: any;
}


export class ShippingmarkstypeClass implements Shippingmarkstype {
  languageid?: any;

  constructor(data: Partial<Shippingmarkstype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Shippingmarkstype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Shippingmarkstype): ShippingmarkstypeClass {
    return new ShippingmarkstypeClass(json);
  }
}

export interface Shippingorderidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ShippingorderidtypeClass implements Shippingorderidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Shippingorderidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Shippingorderidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Shippingorderidtype): ShippingorderidtypeClass {
    return new ShippingorderidtypeClass(json);
  }
}

export interface Shippingprioritylevelcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ShippingprioritylevelcodetypeClass implements Shippingprioritylevelcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Shippingprioritylevelcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Shippingprioritylevelcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Shippingprioritylevelcodetype): ShippingprioritylevelcodetypeClass {
    return new ShippingprioritylevelcodetypeClass(json);
  }
}

export interface Shortageactioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ShortageactioncodetypeClass implements Shortageactioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Shortageactioncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Shortageactioncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Shortageactioncodetype): ShortageactioncodetypeClass {
    return new ShortageactioncodetypeClass(json);
  }
}

export interface Shortquantitytype {
  unitcode?: any;
}


export class ShortquantitytypeClass implements Shortquantitytype {
  unitcode?: any;

  constructor(data: Partial<Shortquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Shortquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Shortquantitytype): ShortquantitytypeClass {
    return new ShortquantitytypeClass(json);
  }
}

export interface Signaturemethodtype {
  languageid?: any;
}


export class SignaturemethodtypeClass implements Signaturemethodtype {
  languageid?: any;

  constructor(data: Partial<Signaturemethodtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Signaturemethodtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Signaturemethodtype): SignaturemethodtypeClass {
    return new SignaturemethodtypeClass(json);
  }
}

export interface Sizetypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class SizetypecodetypeClass implements Sizetypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Sizetypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Sizetypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Sizetypecodetype): SizetypecodetypeClass {
    return new SizetypecodetypeClass(json);
  }
}

export interface Sourcecurrencybaseratetype {
}


export class SourcecurrencybaseratetypeClass implements Sourcecurrencybaseratetype {

  constructor(data: Partial<Sourcecurrencybaseratetype> = {}) {
  }

  toJSON(): Sourcecurrencybaseratetype {
    return {
    };
  }

  static fromJSON(json: Sourcecurrencybaseratetype): SourcecurrencybaseratetypeClass {
    return new SourcecurrencybaseratetypeClass(json);
  }
}

export interface Sourcecurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class SourcecurrencycodetypeClass implements Sourcecurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Sourcecurrencycodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Sourcecurrencycodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Sourcecurrencycodetype): SourcecurrencycodetypeClass {
    return new SourcecurrencycodetypeClass(json);
  }
}

export interface Specialinstructionstype {
  languageid?: any;
}


export class SpecialinstructionstypeClass implements Specialinstructionstype {
  languageid?: any;

  constructor(data: Partial<Specialinstructionstype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Specialinstructionstype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Specialinstructionstype): SpecialinstructionstypeClass {
    return new SpecialinstructionstypeClass(json);
  }
}

export interface Specialtermstype {
  languageid?: any;
}


export class SpecialtermstypeClass implements Specialtermstype {
  languageid?: any;

  constructor(data: Partial<Specialtermstype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Specialtermstype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Specialtermstype): SpecialtermstypeClass {
    return new SpecialtermstypeClass(json);
  }
}

export interface Splitconsignmentindicatortype {
}


export class SplitconsignmentindicatortypeClass implements Splitconsignmentindicatortype {

  constructor(data: Partial<Splitconsignmentindicatortype> = {}) {
  }

  toJSON(): Splitconsignmentindicatortype {
    return {
    };
  }

  static fromJSON(json: Splitconsignmentindicatortype): SplitconsignmentindicatortypeClass {
    return new SplitconsignmentindicatortypeClass(json);
  }
}

export interface Startdatetype {
}


export class StartdatetypeClass implements Startdatetype {

  constructor(data: Partial<Startdatetype> = {}) {
  }

  toJSON(): Startdatetype {
    return {
    };
  }

  static fromJSON(json: Startdatetype): StartdatetypeClass {
    return new StartdatetypeClass(json);
  }
}

export interface Starttimetype {
}


export class StarttimetypeClass implements Starttimetype {

  constructor(data: Partial<Starttimetype> = {}) {
  }

  toJSON(): Starttimetype {
    return {
    };
  }

  static fromJSON(json: Starttimetype): StarttimetypeClass {
    return new StarttimetypeClass(json);
  }
}

export interface Statuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class StatuscodetypeClass implements Statuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Statuscodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Statuscodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Statuscodetype): StatuscodetypeClass {
    return new StatuscodetypeClass(json);
  }
}

export interface Statusreasontype {
  languageid?: any;
}


export class StatusreasontypeClass implements Statusreasontype {
  languageid?: any;

  constructor(data: Partial<Statusreasontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Statusreasontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Statusreasontype): StatusreasontypeClass {
    return new StatusreasontypeClass(json);
  }
}

export interface Statusreasoncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class StatusreasoncodetypeClass implements Statusreasoncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Statusreasoncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Statusreasoncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Statusreasoncodetype): StatusreasoncodetypeClass {
    return new StatusreasoncodetypeClass(json);
  }
}

export interface Streetnametype {
  languageid?: any;
}


export class StreetnametypeClass implements Streetnametype {
  languageid?: any;

  constructor(data: Partial<Streetnametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Streetnametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Streetnametype): StreetnametypeClass {
    return new StreetnametypeClass(json);
  }
}

export interface Substitutionstatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class SubstitutionstatuscodetypeClass implements Substitutionstatuscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Substitutionstatuscodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Substitutionstatuscodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Substitutionstatuscodetype): SubstitutionstatuscodetypeClass {
    return new SubstitutionstatuscodetypeClass(json);
  }
}

export interface Summarydescriptiontype {
  languageid?: any;
}


export class SummarydescriptiontypeClass implements Summarydescriptiontype {
  languageid?: any;

  constructor(data: Partial<Summarydescriptiontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Summarydescriptiontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Summarydescriptiontype): SummarydescriptiontypeClass {
    return new SummarydescriptiontypeClass(json);
  }
}

export interface Supplierassignedaccountidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SupplierassignedaccountidtypeClass implements Supplierassignedaccountidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Supplierassignedaccountidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Supplierassignedaccountidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Supplierassignedaccountidtype): SupplierassignedaccountidtypeClass {
    return new SupplierassignedaccountidtypeClass(json);
  }
}

export interface Surchargepercenttype {
}


export class SurchargepercenttypeClass implements Surchargepercenttype {

  constructor(data: Partial<Surchargepercenttype> = {}) {
  }

  toJSON(): Surchargepercenttype {
    return {
    };
  }

  static fromJSON(json: Surchargepercenttype): SurchargepercenttypeClass {
    return new SurchargepercenttypeClass(json);
  }
}

export interface Targetcurrencybaseratetype {
}


export class TargetcurrencybaseratetypeClass implements Targetcurrencybaseratetype {

  constructor(data: Partial<Targetcurrencybaseratetype> = {}) {
  }

  toJSON(): Targetcurrencybaseratetype {
    return {
    };
  }

  static fromJSON(json: Targetcurrencybaseratetype): TargetcurrencybaseratetypeClass {
    return new TargetcurrencybaseratetypeClass(json);
  }
}

export interface Targetcurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TargetcurrencycodetypeClass implements Targetcurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Targetcurrencycodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Targetcurrencycodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Targetcurrencycodetype): TargetcurrencycodetypeClass {
    return new TargetcurrencycodetypeClass(json);
  }
}

export interface Tariffclasscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TariffclasscodetypeClass implements Tariffclasscodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Tariffclasscodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Tariffclasscodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Tariffclasscodetype): TariffclasscodetypeClass {
    return new TariffclasscodetypeClass(json);
  }
}

export interface Tariffcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TariffcodetypeClass implements Tariffcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Tariffcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Tariffcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Tariffcodetype): TariffcodetypeClass {
    return new TariffcodetypeClass(json);
  }
}

export interface Tariffdescriptiontype {
  languageid?: any;
}


export class TariffdescriptiontypeClass implements Tariffdescriptiontype {
  languageid?: any;

  constructor(data: Partial<Tariffdescriptiontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Tariffdescriptiontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Tariffdescriptiontype): TariffdescriptiontypeClass {
    return new TariffdescriptiontypeClass(json);
  }
}

export interface Taxableamounttype {
  currencyid: any;
}


export class TaxableamounttypeClass implements Taxableamounttype {
  currencyid: any;

  constructor(data: Partial<Taxableamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Taxableamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Taxableamounttype): TaxableamounttypeClass {
    return new TaxableamounttypeClass(json);
  }
}

export interface Taxamounttype {
  currencyid: any;
}


export class TaxamounttypeClass implements Taxamounttype {
  currencyid: any;

  constructor(data: Partial<Taxamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Taxamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Taxamounttype): TaxamounttypeClass {
    return new TaxamounttypeClass(json);
  }
}

export interface Taxcurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TaxcurrencycodetypeClass implements Taxcurrencycodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Taxcurrencycodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Taxcurrencycodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Taxcurrencycodetype): TaxcurrencycodetypeClass {
    return new TaxcurrencycodetypeClass(json);
  }
}

export interface Taxevidenceindicatortype {
}


export class TaxevidenceindicatortypeClass implements Taxevidenceindicatortype {

  constructor(data: Partial<Taxevidenceindicatortype> = {}) {
  }

  toJSON(): Taxevidenceindicatortype {
    return {
    };
  }

  static fromJSON(json: Taxevidenceindicatortype): TaxevidenceindicatortypeClass {
    return new TaxevidenceindicatortypeClass(json);
  }
}

export interface Taxexclusiveamounttype {
  currencyid: any;
}


export class TaxexclusiveamounttypeClass implements Taxexclusiveamounttype {
  currencyid: any;

  constructor(data: Partial<Taxexclusiveamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Taxexclusiveamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Taxexclusiveamounttype): TaxexclusiveamounttypeClass {
    return new TaxexclusiveamounttypeClass(json);
  }
}

export interface Taxexemptionreasontype {
  languageid?: any;
}


export class TaxexemptionreasontypeClass implements Taxexemptionreasontype {
  languageid?: any;

  constructor(data: Partial<Taxexemptionreasontype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Taxexemptionreasontype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Taxexemptionreasontype): TaxexemptionreasontypeClass {
    return new TaxexemptionreasontypeClass(json);
  }
}

export interface Taxexemptionreasoncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TaxexemptionreasoncodetypeClass implements Taxexemptionreasoncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Taxexemptionreasoncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Taxexemptionreasoncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Taxexemptionreasoncodetype): TaxexemptionreasoncodetypeClass {
    return new TaxexemptionreasoncodetypeClass(json);
  }
}

export interface Taxinclusiveamounttype {
  currencyid: any;
}


export class TaxinclusiveamounttypeClass implements Taxinclusiveamounttype {
  currencyid: any;

  constructor(data: Partial<Taxinclusiveamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Taxinclusiveamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Taxinclusiveamounttype): TaxinclusiveamounttypeClass {
    return new TaxinclusiveamounttypeClass(json);
  }
}

export interface Taxlevelcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TaxlevelcodetypeClass implements Taxlevelcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Taxlevelcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Taxlevelcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Taxlevelcodetype): TaxlevelcodetypeClass {
    return new TaxlevelcodetypeClass(json);
  }
}

export interface Taxpointdatetype {
}


export class TaxpointdatetypeClass implements Taxpointdatetype {

  constructor(data: Partial<Taxpointdatetype> = {}) {
  }

  toJSON(): Taxpointdatetype {
    return {
    };
  }

  static fromJSON(json: Taxpointdatetype): TaxpointdatetypeClass {
    return new TaxpointdatetypeClass(json);
  }
}

export interface Taxtypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TaxtypecodetypeClass implements Taxtypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Taxtypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Taxtypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Taxtypecodetype): TaxtypecodetypeClass {
    return new TaxtypecodetypeClass(json);
  }
}

export interface Technicalnametype {
  languageid?: any;
}


export class TechnicalnametypeClass implements Technicalnametype {
  languageid?: any;

  constructor(data: Partial<Technicalnametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Technicalnametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Technicalnametype): TechnicalnametypeClass {
    return new TechnicalnametypeClass(json);
  }
}

export interface Telefaxtype {
  languageid?: any;
}


export class TelefaxtypeClass implements Telefaxtype {
  languageid?: any;

  constructor(data: Partial<Telefaxtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Telefaxtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Telefaxtype): TelefaxtypeClass {
    return new TelefaxtypeClass(json);
  }
}

export interface Telephonetype {
  languageid?: any;
}


export class TelephonetypeClass implements Telephonetype {
  languageid?: any;

  constructor(data: Partial<Telephonetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Telephonetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Telephonetype): TelephonetypeClass {
    return new TelephonetypeClass(json);
  }
}

export interface Termstype {
  languageid?: any;
}


export class TermstypeClass implements Termstype {
  languageid?: any;

  constructor(data: Partial<Termstype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Termstype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Termstype): TermstypeClass {
    return new TermstypeClass(json);
  }
}

export interface Texttype {
  languageid?: any;
}


export class TexttypeClass implements Texttype {
  languageid?: any;

  constructor(data: Partial<Texttype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Texttype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Texttype): TexttypeClass {
    return new TexttypeClass(json);
  }
}

export interface Tierrangetype {
  languageid?: any;
}


export class TierrangetypeClass implements Tierrangetype {
  languageid?: any;

  constructor(data: Partial<Tierrangetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Tierrangetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Tierrangetype): TierrangetypeClass {
    return new TierrangetypeClass(json);
  }
}

export interface Tierratepercenttype {
}


export class TierratepercenttypeClass implements Tierratepercenttype {

  constructor(data: Partial<Tierratepercenttype> = {}) {
  }

  toJSON(): Tierratepercenttype {
    return {
    };
  }

  static fromJSON(json: Tierratepercenttype): TierratepercenttypeClass {
    return new TierratepercenttypeClass(json);
  }
}

export interface Timetype {
}


export class TimetypeClass implements Timetype {

  constructor(data: Partial<Timetype> = {}) {
  }

  toJSON(): Timetype {
    return {
    };
  }

  static fromJSON(json: Timetype): TimetypeClass {
    return new TimetypeClass(json);
  }
}

export interface Timezoneoffsettype {
  languageid?: any;
}


export class TimezoneoffsettypeClass implements Timezoneoffsettype {
  languageid?: any;

  constructor(data: Partial<Timezoneoffsettype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Timezoneoffsettype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Timezoneoffsettype): TimezoneoffsettypeClass {
    return new TimezoneoffsettypeClass(json);
  }
}

export interface Timingcomplainttype {
  languageid?: any;
}


export class TimingcomplainttypeClass implements Timingcomplainttype {
  languageid?: any;

  constructor(data: Partial<Timingcomplainttype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Timingcomplainttype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Timingcomplainttype): TimingcomplainttypeClass {
    return new TimingcomplainttypeClass(json);
  }
}

export interface Timingcomplaintcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TimingcomplaintcodetypeClass implements Timingcomplaintcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Timingcomplaintcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Timingcomplaintcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Timingcomplaintcodetype): TimingcomplaintcodetypeClass {
    return new TimingcomplaintcodetypeClass(json);
  }
}

export interface Titletype {
  languageid?: any;
}


export class TitletypeClass implements Titletype {
  languageid?: any;

  constructor(data: Partial<Titletype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Titletype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Titletype): TitletypeClass {
    return new TitletypeClass(json);
  }
}

export interface Toorderindicatortype {
}


export class ToorderindicatortypeClass implements Toorderindicatortype {

  constructor(data: Partial<Toorderindicatortype> = {}) {
  }

  toJSON(): Toorderindicatortype {
    return {
    };
  }

  static fromJSON(json: Toorderindicatortype): ToorderindicatortypeClass {
    return new ToorderindicatortypeClass(json);
  }
}

export interface Totalbalanceamounttype {
  currencyid: any;
}


export class TotalbalanceamounttypeClass implements Totalbalanceamounttype {
  currencyid: any;

  constructor(data: Partial<Totalbalanceamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Totalbalanceamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Totalbalanceamounttype): TotalbalanceamounttypeClass {
    return new TotalbalanceamounttypeClass(json);
  }
}

export interface Totalcreditamounttype {
  currencyid: any;
}


export class TotalcreditamounttypeClass implements Totalcreditamounttype {
  currencyid: any;

  constructor(data: Partial<Totalcreditamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Totalcreditamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Totalcreditamounttype): TotalcreditamounttypeClass {
    return new TotalcreditamounttypeClass(json);
  }
}

export interface Totaldebitamounttype {
  currencyid: any;
}


export class TotaldebitamounttypeClass implements Totaldebitamounttype {
  currencyid: any;

  constructor(data: Partial<Totaldebitamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Totaldebitamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Totaldebitamounttype): TotaldebitamounttypeClass {
    return new TotaldebitamounttypeClass(json);
  }
}

export interface Totalgoodsitemquantitytype {
  unitcode?: any;
}


export class TotalgoodsitemquantitytypeClass implements Totalgoodsitemquantitytype {
  unitcode?: any;

  constructor(data: Partial<Totalgoodsitemquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Totalgoodsitemquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Totalgoodsitemquantitytype): TotalgoodsitemquantitytypeClass {
    return new TotalgoodsitemquantitytypeClass(json);
  }
}

export interface Totalinvoiceamounttype {
  currencyid: any;
}


export class TotalinvoiceamounttypeClass implements Totalinvoiceamounttype {
  currencyid: any;

  constructor(data: Partial<Totalinvoiceamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Totalinvoiceamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Totalinvoiceamounttype): TotalinvoiceamounttypeClass {
    return new TotalinvoiceamounttypeClass(json);
  }
}

export interface Totalpackagequantitytype {
  unitcode?: any;
}


export class TotalpackagequantitytypeClass implements Totalpackagequantitytype {
  unitcode?: any;

  constructor(data: Partial<Totalpackagequantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Totalpackagequantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Totalpackagequantitytype): TotalpackagequantitytypeClass {
    return new TotalpackagequantitytypeClass(json);
  }
}

export interface Totalpackagesquantitytype {
  unitcode?: any;
}


export class TotalpackagesquantitytypeClass implements Totalpackagesquantitytype {
  unitcode?: any;

  constructor(data: Partial<Totalpackagesquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Totalpackagesquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Totalpackagesquantitytype): TotalpackagesquantitytypeClass {
    return new TotalpackagesquantitytypeClass(json);
  }
}

export interface Totalpaymentamounttype {
  currencyid: any;
}


export class TotalpaymentamounttypeClass implements Totalpaymentamounttype {
  currencyid: any;

  constructor(data: Partial<Totalpaymentamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Totalpaymentamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Totalpaymentamounttype): TotalpaymentamounttypeClass {
    return new TotalpaymentamounttypeClass(json);
  }
}

export interface Totaltaxamounttype {
  currencyid: any;
}


export class TotaltaxamounttypeClass implements Totaltaxamounttype {
  currencyid: any;

  constructor(data: Partial<Totaltaxamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Totaltaxamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Totaltaxamounttype): TotaltaxamounttypeClass {
    return new TotaltaxamounttypeClass(json);
  }
}

export interface Totaltransporthandlingunitquantitytype {
  unitcode?: any;
}


export class TotaltransporthandlingunitquantitytypeClass implements Totaltransporthandlingunitquantitytype {
  unitcode?: any;

  constructor(data: Partial<Totaltransporthandlingunitquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Totaltransporthandlingunitquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Totaltransporthandlingunitquantitytype): TotaltransporthandlingunitquantitytypeClass {
    return new TotaltransporthandlingunitquantitytypeClass(json);
  }
}

export interface Trackingidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class TrackingidtypeClass implements Trackingidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Trackingidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Trackingidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Trackingidtype): TrackingidtypeClass {
    return new TrackingidtypeClass(json);
  }
}

export interface Tradingrestrictionstype {
  languageid?: any;
}


export class TradingrestrictionstypeClass implements Tradingrestrictionstype {
  languageid?: any;

  constructor(data: Partial<Tradingrestrictionstype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Tradingrestrictionstype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Tradingrestrictionstype): TradingrestrictionstypeClass {
    return new TradingrestrictionstypeClass(json);
  }
}

export interface Trainidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class TrainidtypeClass implements Trainidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Trainidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Trainidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Trainidtype): TrainidtypeClass {
    return new TrainidtypeClass(json);
  }
}

export interface Transactioncurrencytaxamounttype {
  currencyid: any;
}


export class TransactioncurrencytaxamounttypeClass implements Transactioncurrencytaxamounttype {
  currencyid: any;

  constructor(data: Partial<Transactioncurrencytaxamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Transactioncurrencytaxamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Transactioncurrencytaxamounttype): TransactioncurrencytaxamounttypeClass {
    return new TransactioncurrencytaxamounttypeClass(json);
  }
}

export interface Transitdirectioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransitdirectioncodetypeClass implements Transitdirectioncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transitdirectioncodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transitdirectioncodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transitdirectioncodetype): TransitdirectioncodetypeClass {
    return new TransitdirectioncodetypeClass(json);
  }
}

export interface Transportauthorizationcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransportauthorizationcodetypeClass implements Transportauthorizationcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transportauthorizationcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transportauthorizationcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transportauthorizationcodetype): TransportauthorizationcodetypeClass {
    return new TransportauthorizationcodetypeClass(json);
  }
}

export interface Transportemergencycardcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransportemergencycardcodetypeClass implements Transportemergencycardcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transportemergencycardcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transportemergencycardcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transportemergencycardcodetype): TransportemergencycardcodetypeClass {
    return new TransportemergencycardcodetypeClass(json);
  }
}

export interface Transportequipmenttypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransportequipmenttypecodetypeClass implements Transportequipmenttypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transportequipmenttypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transportequipmenttypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transportequipmenttypecodetype): TransportequipmenttypecodetypeClass {
    return new TransportequipmenttypecodetypeClass(json);
  }
}

export interface Transporteventtypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransporteventtypecodetypeClass implements Transporteventtypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transporteventtypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transporteventtypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transporteventtypecodetype): TransporteventtypecodetypeClass {
    return new TransporteventtypecodetypeClass(json);
  }
}

export interface Transporthandlingunitquantitytype {
  unitcode?: any;
}


export class TransporthandlingunitquantitytypeClass implements Transporthandlingunitquantitytype {
  unitcode?: any;

  constructor(data: Partial<Transporthandlingunitquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Transporthandlingunitquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Transporthandlingunitquantitytype): TransporthandlingunitquantitytypeClass {
    return new TransporthandlingunitquantitytypeClass(json);
  }
}

export interface Transporthandlingunittypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransporthandlingunittypecodetypeClass implements Transporthandlingunittypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transporthandlingunittypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transporthandlingunittypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transporthandlingunittypecodetype): TransporthandlingunittypecodetypeClass {
    return new TransporthandlingunittypecodetypeClass(json);
  }
}

export interface Transportmeanstypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransportmeanstypecodetypeClass implements Transportmeanstypecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transportmeanstypecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transportmeanstypecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transportmeanstypecodetype): TransportmeanstypecodetypeClass {
    return new TransportmeanstypecodetypeClass(json);
  }
}

export interface Transportmodecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransportmodecodetypeClass implements Transportmodecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transportmodecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transportmodecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transportmodecodetype): TransportmodecodetypeClass {
    return new TransportmodecodetypeClass(json);
  }
}

export interface Transportservicecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransportservicecodetypeClass implements Transportservicecodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transportservicecodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transportservicecodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transportservicecodetype): TransportservicecodetypeClass {
    return new TransportservicecodetypeClass(json);
  }
}

export interface Ublversionidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class UblversionidtypeClass implements Ublversionidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Ublversionidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Ublversionidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Ublversionidtype): UblversionidtypeClass {
    return new UblversionidtypeClass(json);
  }
}

export interface Undgcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class UndgcodetypeClass implements Undgcodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Undgcodetype> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Undgcodetype {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Undgcodetype): UndgcodetypeClass {
    return new UndgcodetypeClass(json);
  }
}

export interface Unittype {
  languageid?: any;
}


export class UnittypeClass implements Unittype {
  languageid?: any;

  constructor(data: Partial<Unittype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Unittype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Unittype): UnittypeClass {
    return new UnittypeClass(json);
  }
}

export interface Unitquantitytype {
  unitcode?: any;
}


export class UnitquantitytypeClass implements Unitquantitytype {
  unitcode?: any;

  constructor(data: Partial<Unitquantitytype> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Unitquantitytype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Unitquantitytype): UnitquantitytypeClass {
    return new UnitquantitytypeClass(json);
  }
}

export interface Upperorangehazardplacardidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class UpperorangehazardplacardidtypeClass implements Upperorangehazardplacardidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Upperorangehazardplacardidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Upperorangehazardplacardidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Upperorangehazardplacardidtype): UpperorangehazardplacardidtypeClass {
    return new UpperorangehazardplacardidtypeClass(json);
  }
}

export interface Uritype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class UritypeClass implements Uritype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Uritype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Uritype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Uritype): UritypeClass {
    return new UritypeClass(json);
  }
}

export interface Uuidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class UuidtypeClass implements Uuidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Uuidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Uuidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Uuidtype): UuidtypeClass {
    return new UuidtypeClass(json);
  }
}

export interface Validationdatetype {
}


export class ValidationdatetypeClass implements Validationdatetype {

  constructor(data: Partial<Validationdatetype> = {}) {
  }

  toJSON(): Validationdatetype {
    return {
    };
  }

  static fromJSON(json: Validationdatetype): ValidationdatetypeClass {
    return new ValidationdatetypeClass(json);
  }
}

export interface Validationtimetype {
}


export class ValidationtimetypeClass implements Validationtimetype {

  constructor(data: Partial<Validationtimetype> = {}) {
  }

  toJSON(): Validationtimetype {
    return {
    };
  }

  static fromJSON(json: Validationtimetype): ValidationtimetypeClass {
    return new ValidationtimetypeClass(json);
  }
}

export interface Validatoridtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ValidatoridtypeClass implements Validatoridtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Validatoridtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Validatoridtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Validatoridtype): ValidatoridtypeClass {
    return new ValidatoridtypeClass(json);
  }
}

export interface Validitystartdatetype {
}


export class ValiditystartdatetypeClass implements Validitystartdatetype {

  constructor(data: Partial<Validitystartdatetype> = {}) {
  }

  toJSON(): Validitystartdatetype {
    return {
    };
  }

  static fromJSON(json: Validitystartdatetype): ValiditystartdatetypeClass {
    return new ValiditystartdatetypeClass(json);
  }
}

export interface Valuetype {
  languageid?: any;
}


export class ValuetypeClass implements Valuetype {
  languageid?: any;

  constructor(data: Partial<Valuetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Valuetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Valuetype): ValuetypeClass {
    return new ValuetypeClass(json);
  }
}

export interface Valueamounttype {
  currencyid: any;
}


export class ValueamounttypeClass implements Valueamounttype {
  currencyid: any;

  constructor(data: Partial<Valueamounttype> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Valueamounttype {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Valueamounttype): ValueamounttypeClass {
    return new ValueamounttypeClass(json);
  }
}

export interface Versionidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class VersionidtypeClass implements Versionidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Versionidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Versionidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Versionidtype): VersionidtypeClass {
    return new VersionidtypeClass(json);
  }
}

export interface Vesselidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class VesselidtypeClass implements Vesselidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Vesselidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Vesselidtype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Vesselidtype): VesselidtypeClass {
    return new VesselidtypeClass(json);
  }
}

export interface Vesselnametype {
  languageid?: any;
}


export class VesselnametypeClass implements Vesselnametype {
  languageid?: any;

  constructor(data: Partial<Vesselnametype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Vesselnametype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Vesselnametype): VesselnametypeClass {
    return new VesselnametypeClass(json);
  }
}

export interface Volumemeasuretype {
  unitcode: any;
}


export class VolumemeasuretypeClass implements Volumemeasuretype {
  unitcode: any;

  constructor(data: Partial<Volumemeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Volumemeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Volumemeasuretype): VolumemeasuretypeClass {
    return new VolumemeasuretypeClass(json);
  }
}

export interface Warrantyinformationtype {
  languageid?: any;
}


export class WarrantyinformationtypeClass implements Warrantyinformationtype {
  languageid?: any;

  constructor(data: Partial<Warrantyinformationtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Warrantyinformationtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Warrantyinformationtype): WarrantyinformationtypeClass {
    return new WarrantyinformationtypeClass(json);
  }
}

export interface Websiteuritype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class WebsiteuritypeClass implements Websiteuritype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Websiteuritype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Websiteuritype {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Websiteuritype): WebsiteuritypeClass {
    return new WebsiteuritypeClass(json);
  }
}

export interface Weightmeasuretype {
  unitcode: any;
}


export class WeightmeasuretypeClass implements Weightmeasuretype {
  unitcode: any;

  constructor(data: Partial<Weightmeasuretype> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Weightmeasuretype {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Weightmeasuretype): WeightmeasuretypeClass {
    return new WeightmeasuretypeClass(json);
  }
}

export interface Xpathtype {
  languageid?: any;
}


export class XpathtypeClass implements Xpathtype {
  languageid?: any;

  constructor(data: Partial<Xpathtype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Xpathtype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Xpathtype): XpathtypeClass {
    return new XpathtypeClass(json);
  }
}

export interface Zonetype {
  languageid?: any;
}


export class ZonetypeClass implements Zonetype {
  languageid?: any;

  constructor(data: Partial<Zonetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Zonetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Zonetype): ZonetypeClass {
    return new ZonetypeClass(json);
  }
}

export interface Acceptedindicator {
}


export class AcceptedindicatorClass implements Acceptedindicator {

  constructor(data: Partial<Acceptedindicator> = {}) {
  }

  toJSON(): Acceptedindicator {
    return {
    };
  }

  static fromJSON(json: Acceptedindicator): AcceptedindicatorClass {
    return new AcceptedindicatorClass(json);
  }
}

export interface Accountid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class AccountidClass implements Accountid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Accountid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Accountid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Accountid): AccountidClass {
    return new AccountidClass(json);
  }
}

export interface Accountingcost {
  languageid?: any;
}


export class AccountingcostClass implements Accountingcost {
  languageid?: any;

  constructor(data: Partial<Accountingcost> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Accountingcost {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Accountingcost): AccountingcostClass {
    return new AccountingcostClass(json);
  }
}

export interface Accountingcostcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class AccountingcostcodeClass implements Accountingcostcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Accountingcostcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Accountingcostcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Accountingcostcode): AccountingcostcodeClass {
    return new AccountingcostcodeClass(json);
  }
}

export interface Accountnumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class AccountnumberidClass implements Accountnumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Accountnumberid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Accountnumberid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Accountnumberid): AccountnumberidClass {
    return new AccountnumberidClass(json);
  }
}

export interface Accounttypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class AccounttypecodeClass implements Accounttypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Accounttypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Accounttypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Accounttypecode): AccounttypecodeClass {
    return new AccounttypecodeClass(json);
  }
}

export interface Actioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ActioncodeClass implements Actioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Actioncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Actioncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Actioncode): ActioncodeClass {
    return new ActioncodeClass(json);
  }
}

export interface Actualdeliverydate {
}


export class ActualdeliverydateClass implements Actualdeliverydate {

  constructor(data: Partial<Actualdeliverydate> = {}) {
  }

  toJSON(): Actualdeliverydate {
    return {
    };
  }

  static fromJSON(json: Actualdeliverydate): ActualdeliverydateClass {
    return new ActualdeliverydateClass(json);
  }
}

export interface Actualdeliverytime {
}


export class ActualdeliverytimeClass implements Actualdeliverytime {

  constructor(data: Partial<Actualdeliverytime> = {}) {
  }

  toJSON(): Actualdeliverytime {
    return {
    };
  }

  static fromJSON(json: Actualdeliverytime): ActualdeliverytimeClass {
    return new ActualdeliverytimeClass(json);
  }
}

export interface Actualdespatchdate {
}


export class ActualdespatchdateClass implements Actualdespatchdate {

  constructor(data: Partial<Actualdespatchdate> = {}) {
  }

  toJSON(): Actualdespatchdate {
    return {
    };
  }

  static fromJSON(json: Actualdespatchdate): ActualdespatchdateClass {
    return new ActualdespatchdateClass(json);
  }
}

export interface Actualdespatchtime {
}


export class ActualdespatchtimeClass implements Actualdespatchtime {

  constructor(data: Partial<Actualdespatchtime> = {}) {
  }

  toJSON(): Actualdespatchtime {
    return {
    };
  }

  static fromJSON(json: Actualdespatchtime): ActualdespatchtimeClass {
    return new ActualdespatchtimeClass(json);
  }
}

export interface Additionalaccountid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class AdditionalaccountidClass implements Additionalaccountid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Additionalaccountid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Additionalaccountid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Additionalaccountid): AdditionalaccountidClass {
    return new AdditionalaccountidClass(json);
  }
}

export interface Additionalinformation {
  languageid?: any;
}


export class AdditionalinformationClass implements Additionalinformation {
  languageid?: any;

  constructor(data: Partial<Additionalinformation> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Additionalinformation {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Additionalinformation): AdditionalinformationClass {
    return new AdditionalinformationClass(json);
  }
}

export interface Additionalstreetname {
  languageid?: any;
}


export class AdditionalstreetnameClass implements Additionalstreetname {
  languageid?: any;

  constructor(data: Partial<Additionalstreetname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Additionalstreetname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Additionalstreetname): AdditionalstreetnameClass {
    return new AdditionalstreetnameClass(json);
  }
}

export interface Addressformatcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class AddressformatcodeClass implements Addressformatcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Addressformatcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Addressformatcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Addressformatcode): AddressformatcodeClass {
    return new AddressformatcodeClass(json);
  }
}

export interface Addresstypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class AddresstypecodeClass implements Addresstypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Addresstypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Addresstypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Addresstypecode): AddresstypecodeClass {
    return new AddresstypecodeClass(json);
  }
}

export interface Advaloremindicator {
}


export class AdvaloremindicatorClass implements Advaloremindicator {

  constructor(data: Partial<Advaloremindicator> = {}) {
  }

  toJSON(): Advaloremindicator {
    return {
    };
  }

  static fromJSON(json: Advaloremindicator): AdvaloremindicatorClass {
    return new AdvaloremindicatorClass(json);
  }
}

export interface Agencyid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class AgencyidClass implements Agencyid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Agencyid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Agencyid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Agencyid): AgencyidClass {
    return new AgencyidClass(json);
  }
}

export interface Agencyname {
  languageid?: any;
}


export class AgencynameClass implements Agencyname {
  languageid?: any;

  constructor(data: Partial<Agencyname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Agencyname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Agencyname): AgencynameClass {
    return new AgencynameClass(json);
  }
}

export interface Aircraftid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class AircraftidClass implements Aircraftid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Aircraftid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Aircraftid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Aircraftid): AircraftidClass {
    return new AircraftidClass(json);
  }
}

export interface Allowancechargereason {
  languageid?: any;
}


export class AllowancechargereasonClass implements Allowancechargereason {
  languageid?: any;

  constructor(data: Partial<Allowancechargereason> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Allowancechargereason {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Allowancechargereason): AllowancechargereasonClass {
    return new AllowancechargereasonClass(json);
  }
}

export interface Allowancechargereasoncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class AllowancechargereasoncodeClass implements Allowancechargereasoncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Allowancechargereasoncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Allowancechargereasoncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Allowancechargereasoncode): AllowancechargereasoncodeClass {
    return new AllowancechargereasoncodeClass(json);
  }
}

export interface Allowancetotalamount {
  currencyid: any;
}


export class AllowancetotalamountClass implements Allowancetotalamount {
  currencyid: any;

  constructor(data: Partial<Allowancetotalamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Allowancetotalamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Allowancetotalamount): AllowancetotalamountClass {
    return new AllowancetotalamountClass(json);
  }
}

export interface Amount {
  currencyid: any;
}


export class AmountClass implements Amount {
  currencyid: any;

  constructor(data: Partial<Amount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Amount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Amount): AmountClass {
    return new AmountClass(json);
  }
}

export interface Applicationid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ApplicationidClass implements Applicationid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Applicationid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Applicationid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Applicationid): ApplicationidClass {
    return new ApplicationidClass(json);
  }
}

export interface Applicationstatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ApplicationstatuscodeClass implements Applicationstatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Applicationstatuscode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Applicationstatuscode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Applicationstatuscode): ApplicationstatuscodeClass {
    return new ApplicationstatuscodeClass(json);
  }
}

export interface Approvalstatus {
  languageid?: any;
}


export class ApprovalstatusClass implements Approvalstatus {
  languageid?: any;

  constructor(data: Partial<Approvalstatus> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Approvalstatus {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Approvalstatus): ApprovalstatusClass {
    return new ApprovalstatusClass(json);
  }
}

export interface Attributeid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class AttributeidClass implements Attributeid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Attributeid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Attributeid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Attributeid): AttributeidClass {
    return new AttributeidClass(json);
  }
}

export interface Backorderallowedindicator {
}


export class BackorderallowedindicatorClass implements Backorderallowedindicator {

  constructor(data: Partial<Backorderallowedindicator> = {}) {
  }

  toJSON(): Backorderallowedindicator {
    return {
    };
  }

  static fromJSON(json: Backorderallowedindicator): BackorderallowedindicatorClass {
    return new BackorderallowedindicatorClass(json);
  }
}

export interface Backorderquantity {
  unitcode?: any;
}


export class BackorderquantityClass implements Backorderquantity {
  unitcode?: any;

  constructor(data: Partial<Backorderquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Backorderquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Backorderquantity): BackorderquantityClass {
    return new BackorderquantityClass(json);
  }
}

export interface Backorderreason {
  languageid?: any;
}


export class BackorderreasonClass implements Backorderreason {
  languageid?: any;

  constructor(data: Partial<Backorderreason> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Backorderreason {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Backorderreason): BackorderreasonClass {
    return new BackorderreasonClass(json);
  }
}

export interface Balanceamount {
  currencyid: any;
}


export class BalanceamountClass implements Balanceamount {
  currencyid: any;

  constructor(data: Partial<Balanceamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Balanceamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Balanceamount): BalanceamountClass {
    return new BalanceamountClass(json);
  }
}

export interface Balancebroughtforwardindicator {
}


export class BalancebroughtforwardindicatorClass implements Balancebroughtforwardindicator {

  constructor(data: Partial<Balancebroughtforwardindicator> = {}) {
  }

  toJSON(): Balancebroughtforwardindicator {
    return {
    };
  }

  static fromJSON(json: Balancebroughtforwardindicator): BalancebroughtforwardindicatorClass {
    return new BalancebroughtforwardindicatorClass(json);
  }
}

export interface Baseamount {
  currencyid: any;
}


export class BaseamountClass implements Baseamount {
  currencyid: any;

  constructor(data: Partial<Baseamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Baseamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Baseamount): BaseamountClass {
    return new BaseamountClass(json);
  }
}

export interface Basequantity {
  unitcode?: any;
}


export class BasequantityClass implements Basequantity {
  unitcode?: any;

  constructor(data: Partial<Basequantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Basequantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Basequantity): BasequantityClass {
    return new BasequantityClass(json);
  }
}

export interface Baseunitmeasure {
  unitcode: any;
}


export class BaseunitmeasureClass implements Baseunitmeasure {
  unitcode: any;

  constructor(data: Partial<Baseunitmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Baseunitmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Baseunitmeasure): BaseunitmeasureClass {
    return new BaseunitmeasureClass(json);
  }
}

export interface Batchquantity {
  unitcode?: any;
}


export class BatchquantityClass implements Batchquantity {
  unitcode?: any;

  constructor(data: Partial<Batchquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Batchquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Batchquantity): BatchquantityClass {
    return new BatchquantityClass(json);
  }
}

export interface Blockname {
  languageid?: any;
}


export class BlocknameClass implements Blockname {
  languageid?: any;

  constructor(data: Partial<Blockname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Blockname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Blockname): BlocknameClass {
    return new BlocknameClass(json);
  }
}

export interface Brandname {
  languageid?: any;
}


export class BrandnameClass implements Brandname {
  languageid?: any;

  constructor(data: Partial<Brandname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Brandname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Brandname): BrandnameClass {
    return new BrandnameClass(json);
  }
}

export interface Buildingname {
  languageid?: any;
}


export class BuildingnameClass implements Buildingname {
  languageid?: any;

  constructor(data: Partial<Buildingname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Buildingname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Buildingname): BuildingnameClass {
    return new BuildingnameClass(json);
  }
}

export interface Buildingnumber {
  languageid?: any;
}


export class BuildingnumberClass implements Buildingnumber {
  languageid?: any;

  constructor(data: Partial<Buildingnumber> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Buildingnumber {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Buildingnumber): BuildingnumberClass {
    return new BuildingnumberClass(json);
  }
}

export interface Calculationrate {
}


export class CalculationrateClass implements Calculationrate {

  constructor(data: Partial<Calculationrate> = {}) {
  }

  toJSON(): Calculationrate {
    return {
    };
  }

  static fromJSON(json: Calculationrate): CalculationrateClass {
    return new CalculationrateClass(json);
  }
}

export interface Calculationsequencenumeric {
}


export class CalculationsequencenumericClass implements Calculationsequencenumeric {

  constructor(data: Partial<Calculationsequencenumeric> = {}) {
  }

  toJSON(): Calculationsequencenumeric {
    return {
    };
  }

  static fromJSON(json: Calculationsequencenumeric): CalculationsequencenumericClass {
    return new CalculationsequencenumericClass(json);
  }
}

export interface Cancellationnote {
  languageid?: any;
}


export class CancellationnoteClass implements Cancellationnote {
  languageid?: any;

  constructor(data: Partial<Cancellationnote> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Cancellationnote {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Cancellationnote): CancellationnoteClass {
    return new CancellationnoteClass(json);
  }
}

export interface Canonicalizationmethod {
  languageid?: any;
}


export class CanonicalizationmethodClass implements Canonicalizationmethod {
  languageid?: any;

  constructor(data: Partial<Canonicalizationmethod> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Canonicalizationmethod {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Canonicalizationmethod): CanonicalizationmethodClass {
    return new CanonicalizationmethodClass(json);
  }
}

export interface Cardchipcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CardchipcodeClass implements Cardchipcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Cardchipcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Cardchipcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Cardchipcode): CardchipcodeClass {
    return new CardchipcodeClass(json);
  }
}

export interface Cardtypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CardtypecodeClass implements Cardtypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Cardtypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Cardtypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Cardtypecode): CardtypecodeClass {
    return new CardtypecodeClass(json);
  }
}

export interface Cargotypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CargotypecodeClass implements Cargotypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Cargotypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Cargotypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Cargotypecode): CargotypecodeClass {
    return new CargotypecodeClass(json);
  }
}

export interface Carrierassignedid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class CarrierassignedidClass implements Carrierassignedid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Carrierassignedid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Carrierassignedid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Carrierassignedid): CarrierassignedidClass {
    return new CarrierassignedidClass(json);
  }
}

export interface Catalogueindicator {
}


export class CatalogueindicatorClass implements Catalogueindicator {

  constructor(data: Partial<Catalogueindicator> = {}) {
  }

  toJSON(): Catalogueindicator {
    return {
    };
  }

  static fromJSON(json: Catalogueindicator): CatalogueindicatorClass {
    return new CatalogueindicatorClass(json);
  }
}

export interface Categoryname {
  languageid?: any;
}


export class CategorynameClass implements Categoryname {
  languageid?: any;

  constructor(data: Partial<Categoryname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Categoryname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Categoryname): CategorynameClass {
    return new CategorynameClass(json);
  }
}

export interface Certificatetype {
  languageid?: any;
}


export class CertificatetypeClass implements Certificatetype {
  languageid?: any;

  constructor(data: Partial<Certificatetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Certificatetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Certificatetype): CertificatetypeClass {
    return new CertificatetypeClass(json);
  }
}

export interface Channel {
  languageid?: any;
}


export class ChannelClass implements Channel {
  languageid?: any;

  constructor(data: Partial<Channel> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Channel {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Channel): ChannelClass {
    return new ChannelClass(json);
  }
}

export interface Channelcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ChannelcodeClass implements Channelcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Channelcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Channelcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Channelcode): ChannelcodeClass {
    return new ChannelcodeClass(json);
  }
}

export interface Chargeableweightmeasure {
  unitcode: any;
}


export class ChargeableweightmeasureClass implements Chargeableweightmeasure {
  unitcode: any;

  constructor(data: Partial<Chargeableweightmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Chargeableweightmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Chargeableweightmeasure): ChargeableweightmeasureClass {
    return new ChargeableweightmeasureClass(json);
  }
}

export interface Chargeindicator {
}


export class ChargeindicatorClass implements Chargeindicator {

  constructor(data: Partial<Chargeindicator> = {}) {
  }

  toJSON(): Chargeindicator {
    return {
    };
  }

  static fromJSON(json: Chargeindicator): ChargeindicatorClass {
    return new ChargeindicatorClass(json);
  }
}

export interface Chargetotalamount {
  currencyid: any;
}


export class ChargetotalamountClass implements Chargetotalamount {
  currencyid: any;

  constructor(data: Partial<Chargetotalamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Chargetotalamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Chargetotalamount): ChargetotalamountClass {
    return new ChargetotalamountClass(json);
  }
}

export interface Chipapplicationid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ChipapplicationidClass implements Chipapplicationid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Chipapplicationid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Chipapplicationid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Chipapplicationid): ChipapplicationidClass {
    return new ChipapplicationidClass(json);
  }
}

export interface Cityname {
  languageid?: any;
}


export class CitynameClass implements Cityname {
  languageid?: any;

  constructor(data: Partial<Cityname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Cityname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Cityname): CitynameClass {
    return new CitynameClass(json);
  }
}

export interface Citysubdivisionname {
  languageid?: any;
}


export class CitysubdivisionnameClass implements Citysubdivisionname {
  languageid?: any;

  constructor(data: Partial<Citysubdivisionname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Citysubdivisionname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Citysubdivisionname): CitysubdivisionnameClass {
    return new CitysubdivisionnameClass(json);
  }
}

export interface Classifiedindicator {
}


export class ClassifiedindicatorClass implements Classifiedindicator {

  constructor(data: Partial<Classifiedindicator> = {}) {
  }

  toJSON(): Classifiedindicator {
    return {
    };
  }

  static fromJSON(json: Classifiedindicator): ClassifiedindicatorClass {
    return new ClassifiedindicatorClass(json);
  }
}

export interface Codevalue {
  languageid?: any;
}


export class CodevalueClass implements Codevalue {
  languageid?: any;

  constructor(data: Partial<Codevalue> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Codevalue {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Codevalue): CodevalueClass {
    return new CodevalueClass(json);
  }
}

export interface Commoditycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CommoditycodeClass implements Commoditycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Commoditycode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Commoditycode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Commoditycode): CommoditycodeClass {
    return new CommoditycodeClass(json);
  }
}

export interface Companyid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class CompanyidClass implements Companyid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Companyid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Companyid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Companyid): CompanyidClass {
    return new CompanyidClass(json);
  }
}

export interface Completionindicator {
}


export class CompletionindicatorClass implements Completionindicator {

  constructor(data: Partial<Completionindicator> = {}) {
  }

  toJSON(): Completionindicator {
    return {
    };
  }

  static fromJSON(json: Completionindicator): CompletionindicatorClass {
    return new CompletionindicatorClass(json);
  }
}

export interface Condition {
  languageid?: any;
}


export class ConditionClass implements Condition {
  languageid?: any;

  constructor(data: Partial<Condition> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Condition {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Condition): ConditionClass {
    return new ConditionClass(json);
  }
}

export interface Conditioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ConditioncodeClass implements Conditioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Conditioncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Conditioncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Conditioncode): ConditioncodeClass {
    return new ConditioncodeClass(json);
  }
}

export interface Conditions {
  languageid?: any;
}


export class ConditionsClass implements Conditions {
  languageid?: any;

  constructor(data: Partial<Conditions> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Conditions {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Conditions): ConditionsClass {
    return new ConditionsClass(json);
  }
}

export interface Consumerunitquantity {
  unitcode?: any;
}


export class ConsumerunitquantityClass implements Consumerunitquantity {
  unitcode?: any;

  constructor(data: Partial<Consumerunitquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Consumerunitquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Consumerunitquantity): ConsumerunitquantityClass {
    return new ConsumerunitquantityClass(json);
  }
}

export interface Contentunitquantity {
  unitcode?: any;
}


export class ContentunitquantityClass implements Contentunitquantity {
  unitcode?: any;

  constructor(data: Partial<Contentunitquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Contentunitquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Contentunitquantity): ContentunitquantityClass {
    return new ContentunitquantityClass(json);
  }
}

export interface Contractsubdivision {
  languageid?: any;
}


export class ContractsubdivisionClass implements Contractsubdivision {
  languageid?: any;

  constructor(data: Partial<Contractsubdivision> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Contractsubdivision {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Contractsubdivision): ContractsubdivisionClass {
    return new ContractsubdivisionClass(json);
  }
}

export interface Contracttype {
  languageid?: any;
}


export class ContracttypeClass implements Contracttype {
  languageid?: any;

  constructor(data: Partial<Contracttype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Contracttype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Contracttype): ContracttypeClass {
    return new ContracttypeClass(json);
  }
}

export interface Contracttypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ContracttypecodeClass implements Contracttypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Contracttypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Contracttypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Contracttypecode): ContracttypecodeClass {
    return new ContracttypecodeClass(json);
  }
}

export interface Coordinatesystemcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CoordinatesystemcodeClass implements Coordinatesystemcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Coordinatesystemcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Coordinatesystemcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Coordinatesystemcode): CoordinatesystemcodeClass {
    return new CoordinatesystemcodeClass(json);
  }
}

export interface Copiesnumeric {
}


export class CopiesnumericClass implements Copiesnumeric {

  constructor(data: Partial<Copiesnumeric> = {}) {
  }

  toJSON(): Copiesnumeric {
    return {
    };
  }

  static fromJSON(json: Copiesnumeric): CopiesnumericClass {
    return new CopiesnumericClass(json);
  }
}

export interface Copyindicator {
}


export class CopyindicatorClass implements Copyindicator {

  constructor(data: Partial<Copyindicator> = {}) {
  }

  toJSON(): Copyindicator {
    return {
    };
  }

  static fromJSON(json: Copyindicator): CopyindicatorClass {
    return new CopyindicatorClass(json);
  }
}

export interface Corporateregistrationtypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CorporateregistrationtypecodeClass implements Corporateregistrationtypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Corporateregistrationtypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Corporateregistrationtypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Corporateregistrationtypecode): CorporateregistrationtypecodeClass {
    return new CorporateregistrationtypecodeClass(json);
  }
}

export interface Countrysubentity {
  languageid?: any;
}


export class CountrysubentityClass implements Countrysubentity {
  languageid?: any;

  constructor(data: Partial<Countrysubentity> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Countrysubentity {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Countrysubentity): CountrysubentityClass {
    return new CountrysubentityClass(json);
  }
}

export interface Countrysubentitycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CountrysubentitycodeClass implements Countrysubentitycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Countrysubentitycode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Countrysubentitycode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Countrysubentitycode): CountrysubentitycodeClass {
    return new CountrysubentitycodeClass(json);
  }
}

export interface Creditamount {
  currencyid: any;
}


export class CreditamountClass implements Creditamount {
  currencyid: any;

  constructor(data: Partial<Creditamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Creditamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Creditamount): CreditamountClass {
    return new CreditamountClass(json);
  }
}

export interface Creditedquantity {
  unitcode?: any;
}


export class CreditedquantityClass implements Creditedquantity {
  unitcode?: any;

  constructor(data: Partial<Creditedquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Creditedquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Creditedquantity): CreditedquantityClass {
    return new CreditedquantityClass(json);
  }
}

export interface Creditlineamount {
  currencyid: any;
}


export class CreditlineamountClass implements Creditlineamount {
  currencyid: any;

  constructor(data: Partial<Creditlineamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Creditlineamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Creditlineamount): CreditlineamountClass {
    return new CreditlineamountClass(json);
  }
}

export interface Currencybaserate {
}


export class CurrencybaserateClass implements Currencybaserate {

  constructor(data: Partial<Currencybaserate> = {}) {
  }

  toJSON(): Currencybaserate {
    return {
    };
  }

  static fromJSON(json: Currencybaserate): CurrencybaserateClass {
    return new CurrencybaserateClass(json);
  }
}

export interface Currencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CurrencycodeClass implements Currencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Currencycode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Currencycode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Currencycode): CurrencycodeClass {
    return new CurrencycodeClass(json);
  }
}

export interface Customerassignedaccountid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class CustomerassignedaccountidClass implements Customerassignedaccountid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Customerassignedaccountid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Customerassignedaccountid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Customerassignedaccountid): CustomerassignedaccountidClass {
    return new CustomerassignedaccountidClass(json);
  }
}

export interface Customerreference {
  languageid?: any;
}


export class CustomerreferenceClass implements Customerreference {
  languageid?: any;

  constructor(data: Partial<Customerreference> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Customerreference {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Customerreference): CustomerreferenceClass {
    return new CustomerreferenceClass(json);
  }
}

export interface Customizationid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class CustomizationidClass implements Customizationid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Customizationid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Customizationid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Customizationid): CustomizationidClass {
    return new CustomizationidClass(json);
  }
}

export interface Customsid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class CustomsidClass implements Customsid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Customsid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Customsid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Customsid): CustomsidClass {
    return new CustomsidClass(json);
  }
}

export interface Customsimportclassifiedindicator {
}


export class CustomsimportclassifiedindicatorClass implements Customsimportclassifiedindicator {

  constructor(data: Partial<Customsimportclassifiedindicator> = {}) {
  }

  toJSON(): Customsimportclassifiedindicator {
    return {
    };
  }

  static fromJSON(json: Customsimportclassifiedindicator): CustomsimportclassifiedindicatorClass {
    return new CustomsimportclassifiedindicatorClass(json);
  }
}

export interface Customsstatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class CustomsstatuscodeClass implements Customsstatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Customsstatuscode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Customsstatuscode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Customsstatuscode): CustomsstatuscodeClass {
    return new CustomsstatuscodeClass(json);
  }
}

export interface Customstariffquantity {
  unitcode?: any;
}


export class CustomstariffquantityClass implements Customstariffquantity {
  unitcode?: any;

  constructor(data: Partial<Customstariffquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Customstariffquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Customstariffquantity): CustomstariffquantityClass {
    return new CustomstariffquantityClass(json);
  }
}

export interface Cv2id {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class Cv2idClass implements Cv2id {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Cv2id> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Cv2id {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Cv2id): Cv2idClass {
    return new Cv2idClass(json);
  }
}

export interface Damageremarks {
  languageid?: any;
}


export class DamageremarksClass implements Damageremarks {
  languageid?: any;

  constructor(data: Partial<Damageremarks> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Damageremarks {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Damageremarks): DamageremarksClass {
    return new DamageremarksClass(json);
  }
}

export interface Datasendingcapability {
  languageid?: any;
}


export class DatasendingcapabilityClass implements Datasendingcapability {
  languageid?: any;

  constructor(data: Partial<Datasendingcapability> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Datasendingcapability {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Datasendingcapability): DatasendingcapabilityClass {
    return new DatasendingcapabilityClass(json);
  }
}

export interface Date {
}


export class DateClass implements Date {

  constructor(data: Partial<Date> = {}) {
  }

  toJSON(): Date {
    return {
    };
  }

  static fromJSON(json: Date): DateClass {
    return new DateClass(json);
  }
}

export interface Debitamount {
  currencyid: any;
}


export class DebitamountClass implements Debitamount {
  currencyid: any;

  constructor(data: Partial<Debitamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Debitamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Debitamount): DebitamountClass {
    return new DebitamountClass(json);
  }
}

export interface Debitedquantity {
  unitcode?: any;
}


export class DebitedquantityClass implements Debitedquantity {
  unitcode?: any;

  constructor(data: Partial<Debitedquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Debitedquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Debitedquantity): DebitedquantityClass {
    return new DebitedquantityClass(json);
  }
}

export interface Debitlineamount {
  currencyid: any;
}


export class DebitlineamountClass implements Debitlineamount {
  currencyid: any;

  constructor(data: Partial<Debitlineamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Debitlineamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Debitlineamount): DebitlineamountClass {
    return new DebitlineamountClass(json);
  }
}

export interface Declaredcarriagevalueamount {
  currencyid: any;
}


export class DeclaredcarriagevalueamountClass implements Declaredcarriagevalueamount {
  currencyid: any;

  constructor(data: Partial<Declaredcarriagevalueamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Declaredcarriagevalueamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Declaredcarriagevalueamount): DeclaredcarriagevalueamountClass {
    return new DeclaredcarriagevalueamountClass(json);
  }
}

export interface Declaredcustomsvalueamount {
  currencyid: any;
}


export class DeclaredcustomsvalueamountClass implements Declaredcustomsvalueamount {
  currencyid: any;

  constructor(data: Partial<Declaredcustomsvalueamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Declaredcustomsvalueamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Declaredcustomsvalueamount): DeclaredcustomsvalueamountClass {
    return new DeclaredcustomsvalueamountClass(json);
  }
}

export interface Declaredforcarriagevalueamount {
  currencyid: any;
}


export class DeclaredforcarriagevalueamountClass implements Declaredforcarriagevalueamount {
  currencyid: any;

  constructor(data: Partial<Declaredforcarriagevalueamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Declaredforcarriagevalueamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Declaredforcarriagevalueamount): DeclaredforcarriagevalueamountClass {
    return new DeclaredforcarriagevalueamountClass(json);
  }
}

export interface Declaredstatisticsvalueamount {
  currencyid: any;
}


export class DeclaredstatisticsvalueamountClass implements Declaredstatisticsvalueamount {
  currencyid: any;

  constructor(data: Partial<Declaredstatisticsvalueamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Declaredstatisticsvalueamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Declaredstatisticsvalueamount): DeclaredstatisticsvalueamountClass {
    return new DeclaredstatisticsvalueamountClass(json);
  }
}

export interface Degreesmeasure {
  unitcode: any;
}


export class DegreesmeasureClass implements Degreesmeasure {
  unitcode: any;

  constructor(data: Partial<Degreesmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Degreesmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Degreesmeasure): DegreesmeasureClass {
    return new DegreesmeasureClass(json);
  }
}

export interface Deliveredquantity {
  unitcode?: any;
}


export class DeliveredquantityClass implements Deliveredquantity {
  unitcode?: any;

  constructor(data: Partial<Deliveredquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Deliveredquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Deliveredquantity): DeliveredquantityClass {
    return new DeliveredquantityClass(json);
  }
}

export interface Deliverydate {
}


export class DeliverydateClass implements Deliverydate {

  constructor(data: Partial<Deliverydate> = {}) {
  }

  toJSON(): Deliverydate {
    return {
    };
  }

  static fromJSON(json: Deliverydate): DeliverydateClass {
    return new DeliverydateClass(json);
  }
}

export interface Deliveryinstructions {
  languageid?: any;
}


export class DeliveryinstructionsClass implements Deliveryinstructions {
  languageid?: any;

  constructor(data: Partial<Deliveryinstructions> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Deliveryinstructions {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Deliveryinstructions): DeliveryinstructionsClass {
    return new DeliveryinstructionsClass(json);
  }
}

export interface Deliverytime {
}


export class DeliverytimeClass implements Deliverytime {

  constructor(data: Partial<Deliverytime> = {}) {
  }

  toJSON(): Deliverytime {
    return {
    };
  }

  static fromJSON(json: Deliverytime): DeliverytimeClass {
    return new DeliverytimeClass(json);
  }
}

export interface Department {
  languageid?: any;
}


export class DepartmentClass implements Department {
  languageid?: any;

  constructor(data: Partial<Department> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Department {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Department): DepartmentClass {
    return new DepartmentClass(json);
  }
}

export interface Description {
  languageid?: any;
}


export class DescriptionClass implements Description {
  languageid?: any;

  constructor(data: Partial<Description> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Description {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Description): DescriptionClass {
    return new DescriptionClass(json);
  }
}

export interface Descriptioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DescriptioncodeClass implements Descriptioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Descriptioncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Descriptioncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Descriptioncode): DescriptioncodeClass {
    return new DescriptioncodeClass(json);
  }
}

export interface Despatchadvicetypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DespatchadvicetypecodeClass implements Despatchadvicetypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Despatchadvicetypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Despatchadvicetypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Despatchadvicetypecode): DespatchadvicetypecodeClass {
    return new DespatchadvicetypecodeClass(json);
  }
}

export interface Despatchdate {
}


export class DespatchdateClass implements Despatchdate {

  constructor(data: Partial<Despatchdate> = {}) {
  }

  toJSON(): Despatchdate {
    return {
    };
  }

  static fromJSON(json: Despatchdate): DespatchdateClass {
    return new DespatchdateClass(json);
  }
}

export interface Despatchtime {
}


export class DespatchtimeClass implements Despatchtime {

  constructor(data: Partial<Despatchtime> = {}) {
  }

  toJSON(): Despatchtime {
    return {
    };
  }

  static fromJSON(json: Despatchtime): DespatchtimeClass {
    return new DespatchtimeClass(json);
  }
}

export interface Directioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DirectioncodeClass implements Directioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Directioncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Directioncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Directioncode): DirectioncodeClass {
    return new DirectioncodeClass(json);
  }
}

export interface Discountpercent {
}


export class DiscountpercentClass implements Discountpercent {

  constructor(data: Partial<Discountpercent> = {}) {
  }

  toJSON(): Discountpercent {
    return {
    };
  }

  static fromJSON(json: Discountpercent): DiscountpercentClass {
    return new DiscountpercentClass(json);
  }
}

export interface Dispositioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DispositioncodeClass implements Dispositioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Dispositioncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Dispositioncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Dispositioncode): DispositioncodeClass {
    return new DispositioncodeClass(json);
  }
}

export interface District {
  languageid?: any;
}


export class DistrictClass implements District {
  languageid?: any;

  constructor(data: Partial<District> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): District {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: District): DistrictClass {
    return new DistrictClass(json);
  }
}

export interface Documentbinaryobject {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;
}


export class DocumentbinaryobjectClass implements Documentbinaryobject {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Documentbinaryobject> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? undefined;
    this.encodingcode = data.encodingcode;
    this.charactersetcode = data.charactersetcode;
    this.uri = data.uri;
    this.filename = data.filename;
  }

  toJSON(): Documentbinaryobject {
    return {
      format: this.format,
      mimecode: this.mimecode,
      encodingcode: this.encodingcode,
      charactersetcode: this.charactersetcode,
      uri: this.uri,
      filename: this.filename,
    };
  }

  static fromJSON(json: Documentbinaryobject): DocumentbinaryobjectClass {
    return new DocumentbinaryobjectClass(json);
  }
}

export interface Documentcurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DocumentcurrencycodeClass implements Documentcurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Documentcurrencycode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Documentcurrencycode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Documentcurrencycode): DocumentcurrencycodeClass {
    return new DocumentcurrencycodeClass(json);
  }
}

export interface Documenthash {
  languageid?: any;
}


export class DocumenthashClass implements Documenthash {
  languageid?: any;

  constructor(data: Partial<Documenthash> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Documenthash {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Documenthash): DocumenthashClass {
    return new DocumenthashClass(json);
  }
}

export interface Documentid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class DocumentidClass implements Documentid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Documentid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Documentid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Documentid): DocumentidClass {
    return new DocumentidClass(json);
  }
}

export interface Documentstatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DocumentstatuscodeClass implements Documentstatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Documentstatuscode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Documentstatuscode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Documentstatuscode): DocumentstatuscodeClass {
    return new DocumentstatuscodeClass(json);
  }
}

export interface Documenttype {
  languageid?: any;
}


export class DocumenttypeClass implements Documenttype {
  languageid?: any;

  constructor(data: Partial<Documenttype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Documenttype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Documenttype): DocumenttypeClass {
    return new DocumenttypeClass(json);
  }
}

export interface Documenttypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class DocumenttypecodeClass implements Documenttypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Documenttypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Documenttypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Documenttypecode): DocumenttypecodeClass {
    return new DocumenttypecodeClass(json);
  }
}

export interface Durationmeasure {
  unitcode: any;
}


export class DurationmeasureClass implements Durationmeasure {
  unitcode: any;

  constructor(data: Partial<Durationmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Durationmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Durationmeasure): DurationmeasureClass {
    return new DurationmeasureClass(json);
  }
}

export interface Electronicmail {
  languageid?: any;
}


export class ElectronicmailClass implements Electronicmail {
  languageid?: any;

  constructor(data: Partial<Electronicmail> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Electronicmail {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Electronicmail): ElectronicmailClass {
    return new ElectronicmailClass(json);
  }
}

export interface Embeddeddocumentbinaryobject {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;
}


export class EmbeddeddocumentbinaryobjectClass implements Embeddeddocumentbinaryobject {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Embeddeddocumentbinaryobject> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? undefined;
    this.encodingcode = data.encodingcode;
    this.charactersetcode = data.charactersetcode;
    this.uri = data.uri;
    this.filename = data.filename;
  }

  toJSON(): Embeddeddocumentbinaryobject {
    return {
      format: this.format,
      mimecode: this.mimecode,
      encodingcode: this.encodingcode,
      charactersetcode: this.charactersetcode,
      uri: this.uri,
      filename: this.filename,
    };
  }

  static fromJSON(json: Embeddeddocumentbinaryobject): EmbeddeddocumentbinaryobjectClass {
    return new EmbeddeddocumentbinaryobjectClass(json);
  }
}

export interface Emergencyprocedurescode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class EmergencyprocedurescodeClass implements Emergencyprocedurescode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Emergencyprocedurescode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Emergencyprocedurescode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Emergencyprocedurescode): EmergencyprocedurescodeClass {
    return new EmergencyprocedurescodeClass(json);
  }
}

export interface Enddate {
}


export class EnddateClass implements Enddate {

  constructor(data: Partial<Enddate> = {}) {
  }

  toJSON(): Enddate {
    return {
    };
  }

  static fromJSON(json: Enddate): EnddateClass {
    return new EnddateClass(json);
  }
}

export interface Endpointid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class EndpointidClass implements Endpointid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Endpointid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Endpointid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Endpointid): EndpointidClass {
    return new EndpointidClass(json);
  }
}

export interface Endtime {
}


export class EndtimeClass implements Endtime {

  constructor(data: Partial<Endtime> = {}) {
  }

  toJSON(): Endtime {
    return {
    };
  }

  static fromJSON(json: Endtime): EndtimeClass {
    return new EndtimeClass(json);
  }
}

export interface Estimateddespatchdate {
}


export class EstimateddespatchdateClass implements Estimateddespatchdate {

  constructor(data: Partial<Estimateddespatchdate> = {}) {
  }

  toJSON(): Estimateddespatchdate {
    return {
    };
  }

  static fromJSON(json: Estimateddespatchdate): EstimateddespatchdateClass {
    return new EstimateddespatchdateClass(json);
  }
}

export interface Estimateddespatchtime {
}


export class EstimateddespatchtimeClass implements Estimateddespatchtime {

  constructor(data: Partial<Estimateddespatchtime> = {}) {
  }

  toJSON(): Estimateddespatchtime {
    return {
    };
  }

  static fromJSON(json: Estimateddespatchtime): EstimateddespatchtimeClass {
    return new EstimateddespatchtimeClass(json);
  }
}

export interface Eventcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class EventcodeClass implements Eventcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Eventcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Eventcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Eventcode): EventcodeClass {
    return new EventcodeClass(json);
  }
}

export interface Exchangemarketid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ExchangemarketidClass implements Exchangemarketid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Exchangemarketid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Exchangemarketid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Exchangemarketid): ExchangemarketidClass {
    return new ExchangemarketidClass(json);
  }
}

export interface Exemptionreason {
  languageid?: any;
}


export class ExemptionreasonClass implements Exemptionreason {
  languageid?: any;

  constructor(data: Partial<Exemptionreason> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Exemptionreason {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Exemptionreason): ExemptionreasonClass {
    return new ExemptionreasonClass(json);
  }
}

export interface Exemptionreasoncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ExemptionreasoncodeClass implements Exemptionreasoncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Exemptionreasoncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Exemptionreasoncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Exemptionreasoncode): ExemptionreasoncodeClass {
    return new ExemptionreasoncodeClass(json);
  }
}

export interface Expirydate {
}


export class ExpirydateClass implements Expirydate {

  constructor(data: Partial<Expirydate> = {}) {
  }

  toJSON(): Expirydate {
    return {
    };
  }

  static fromJSON(json: Expirydate): ExpirydateClass {
    return new ExpirydateClass(json);
  }
}

export interface Expirytime {
}


export class ExpirytimeClass implements Expirytime {

  constructor(data: Partial<Expirytime> = {}) {
  }

  toJSON(): Expirytime {
    return {
    };
  }

  static fromJSON(json: Expirytime): ExpirytimeClass {
    return new ExpirytimeClass(json);
  }
}

export interface Extendedid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ExtendedidClass implements Extendedid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Extendedid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Extendedid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Extendedid): ExtendedidClass {
    return new ExtendedidClass(json);
  }
}

export interface Extension {
  languageid?: any;
}


export class ExtensionClass implements Extension {
  languageid?: any;

  constructor(data: Partial<Extension> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Extension {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Extension): ExtensionClass {
    return new ExtensionClass(json);
  }
}

export interface Factornumeric {
}


export class FactornumericClass implements Factornumeric {

  constructor(data: Partial<Factornumeric> = {}) {
  }

  toJSON(): Factornumeric {
    return {
    };
  }

  static fromJSON(json: Factornumeric): FactornumericClass {
    return new FactornumericClass(json);
  }
}

export interface Familyname {
  languageid?: any;
}


export class FamilynameClass implements Familyname {
  languageid?: any;

  constructor(data: Partial<Familyname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Familyname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Familyname): FamilynameClass {
    return new FamilynameClass(json);
  }
}

export interface Firstname {
  languageid?: any;
}


export class FirstnameClass implements Firstname {
  languageid?: any;

  constructor(data: Partial<Firstname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Firstname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Firstname): FirstnameClass {
    return new FirstnameClass(json);
  }
}

export interface Floor {
  languageid?: any;
}


export class FloorClass implements Floor {
  languageid?: any;

  constructor(data: Partial<Floor> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Floor {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Floor): FloorClass {
    return new FloorClass(json);
  }
}

export interface Freeofchargeindicator {
}


export class FreeofchargeindicatorClass implements Freeofchargeindicator {

  constructor(data: Partial<Freeofchargeindicator> = {}) {
  }

  toJSON(): Freeofchargeindicator {
    return {
    };
  }

  static fromJSON(json: Freeofchargeindicator): FreeofchargeindicatorClass {
    return new FreeofchargeindicatorClass(json);
  }
}

export interface Freeonboardvalueamount {
  currencyid: any;
}


export class FreeonboardvalueamountClass implements Freeonboardvalueamount {
  currencyid: any;

  constructor(data: Partial<Freeonboardvalueamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Freeonboardvalueamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Freeonboardvalueamount): FreeonboardvalueamountClass {
    return new FreeonboardvalueamountClass(json);
  }
}

export interface Freightrateclasscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class FreightrateclasscodeClass implements Freightrateclasscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Freightrateclasscode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Freightrateclasscode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Freightrateclasscode): FreightrateclasscodeClass {
    return new FreightrateclasscodeClass(json);
  }
}

export interface Fullnessindicationcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class FullnessindicationcodeClass implements Fullnessindicationcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Fullnessindicationcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Fullnessindicationcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Fullnessindicationcode): FullnessindicationcodeClass {
    return new FullnessindicationcodeClass(json);
  }
}

export interface Goodsitemquantity {
  unitcode?: any;
}


export class GoodsitemquantityClass implements Goodsitemquantity {
  unitcode?: any;

  constructor(data: Partial<Goodsitemquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Goodsitemquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Goodsitemquantity): GoodsitemquantityClass {
    return new GoodsitemquantityClass(json);
  }
}

export interface Grossvolumemeasure {
  unitcode: any;
}


export class GrossvolumemeasureClass implements Grossvolumemeasure {
  unitcode: any;

  constructor(data: Partial<Grossvolumemeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Grossvolumemeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Grossvolumemeasure): GrossvolumemeasureClass {
    return new GrossvolumemeasureClass(json);
  }
}

export interface Grossweightmeasure {
  unitcode: any;
}


export class GrossweightmeasureClass implements Grossweightmeasure {
  unitcode: any;

  constructor(data: Partial<Grossweightmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Grossweightmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Grossweightmeasure): GrossweightmeasureClass {
    return new GrossweightmeasureClass(json);
  }
}

export interface Handlingcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class HandlingcodeClass implements Handlingcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Handlingcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Handlingcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Handlingcode): HandlingcodeClass {
    return new HandlingcodeClass(json);
  }
}

export interface Handlinginstructions {
  languageid?: any;
}


export class HandlinginstructionsClass implements Handlinginstructions {
  languageid?: any;

  constructor(data: Partial<Handlinginstructions> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Handlinginstructions {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Handlinginstructions): HandlinginstructionsClass {
    return new HandlinginstructionsClass(json);
  }
}

export interface Hazardclassid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class HazardclassidClass implements Hazardclassid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Hazardclassid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Hazardclassid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Hazardclassid): HazardclassidClass {
    return new HazardclassidClass(json);
  }
}

export interface Hazardouscategorycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class HazardouscategorycodeClass implements Hazardouscategorycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Hazardouscategorycode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Hazardouscategorycode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Hazardouscategorycode): HazardouscategorycodeClass {
    return new HazardouscategorycodeClass(json);
  }
}

export interface Hazardousregulationcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class HazardousregulationcodeClass implements Hazardousregulationcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Hazardousregulationcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Hazardousregulationcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Hazardousregulationcode): HazardousregulationcodeClass {
    return new HazardousregulationcodeClass(json);
  }
}

export interface Hazardousriskindicator {
}


export class HazardousriskindicatorClass implements Hazardousriskindicator {

  constructor(data: Partial<Hazardousriskindicator> = {}) {
  }

  toJSON(): Hazardousriskindicator {
    return {
    };
  }

  static fromJSON(json: Hazardousriskindicator): HazardousriskindicatorClass {
    return new HazardousriskindicatorClass(json);
  }
}

export interface Holdername {
  languageid?: any;
}


export class HoldernameClass implements Holdername {
  languageid?: any;

  constructor(data: Partial<Holdername> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Holdername {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Holdername): HoldernameClass {
    return new HoldernameClass(json);
  }
}

export interface Id {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class IdClass implements Id {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Id> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Id {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Id): IdClass {
    return new IdClass(json);
  }
}

export interface Identificationcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class IdentificationcodeClass implements Identificationcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Identificationcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Identificationcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Identificationcode): IdentificationcodeClass {
    return new IdentificationcodeClass(json);
  }
}

export interface Identificationid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class IdentificationidClass implements Identificationid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Identificationid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Identificationid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Identificationid): IdentificationidClass {
    return new IdentificationidClass(json);
  }
}

export interface Indicationindicator {
}


export class IndicationindicatorClass implements Indicationindicator {

  constructor(data: Partial<Indicationindicator> = {}) {
  }

  toJSON(): Indicationindicator {
    return {
    };
  }

  static fromJSON(json: Indicationindicator): IndicationindicatorClass {
    return new IndicationindicatorClass(json);
  }
}

export interface Indicator {
}


export class IndicatorClass implements Indicator {

  constructor(data: Partial<Indicator> = {}) {
  }

  toJSON(): Indicator {
    return {
    };
  }

  static fromJSON(json: Indicator): IndicatorClass {
    return new IndicatorClass(json);
  }
}

export interface Information {
  languageid?: any;
}


export class InformationClass implements Information {
  languageid?: any;

  constructor(data: Partial<Information> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Information {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Information): InformationClass {
    return new InformationClass(json);
  }
}

export interface Inhalationtoxicityzonecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class InhalationtoxicityzonecodeClass implements Inhalationtoxicityzonecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Inhalationtoxicityzonecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Inhalationtoxicityzonecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Inhalationtoxicityzonecode): InhalationtoxicityzonecodeClass {
    return new InhalationtoxicityzonecodeClass(json);
  }
}

export interface Inhousemail {
  languageid?: any;
}


export class InhousemailClass implements Inhousemail {
  languageid?: any;

  constructor(data: Partial<Inhousemail> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Inhousemail {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Inhousemail): InhousemailClass {
    return new InhousemailClass(json);
  }
}

export interface Inspectionmethodcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class InspectionmethodcodeClass implements Inspectionmethodcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Inspectionmethodcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Inspectionmethodcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Inspectionmethodcode): InspectionmethodcodeClass {
    return new InspectionmethodcodeClass(json);
  }
}

export interface Instruction {
  languageid?: any;
}


export class InstructionClass implements Instruction {
  languageid?: any;

  constructor(data: Partial<Instruction> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Instruction {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Instruction): InstructionClass {
    return new InstructionClass(json);
  }
}

export interface Instructionid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class InstructionidClass implements Instructionid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Instructionid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Instructionid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Instructionid): InstructionidClass {
    return new InstructionidClass(json);
  }
}

export interface Instructionnote {
  languageid?: any;
}


export class InstructionnoteClass implements Instructionnote {
  languageid?: any;

  constructor(data: Partial<Instructionnote> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Instructionnote {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Instructionnote): InstructionnoteClass {
    return new InstructionnoteClass(json);
  }
}

export interface Instructions {
  languageid?: any;
}


export class InstructionsClass implements Instructions {
  languageid?: any;

  constructor(data: Partial<Instructions> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Instructions {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Instructions): InstructionsClass {
    return new InstructionsClass(json);
  }
}

export interface Insurancepremiumamount {
  currencyid: any;
}


export class InsurancepremiumamountClass implements Insurancepremiumamount {
  currencyid: any;

  constructor(data: Partial<Insurancepremiumamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Insurancepremiumamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Insurancepremiumamount): InsurancepremiumamountClass {
    return new InsurancepremiumamountClass(json);
  }
}

export interface Insurancevalueamount {
  currencyid: any;
}


export class InsurancevalueamountClass implements Insurancevalueamount {
  currencyid: any;

  constructor(data: Partial<Insurancevalueamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Insurancevalueamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Insurancevalueamount): InsurancevalueamountClass {
    return new InsurancevalueamountClass(json);
  }
}

export interface Invoiceamount {
  currencyid: any;
}


export class InvoiceamountClass implements Invoiceamount {
  currencyid: any;

  constructor(data: Partial<Invoiceamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Invoiceamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Invoiceamount): InvoiceamountClass {
    return new InvoiceamountClass(json);
  }
}

export interface Invoicedquantity {
  unitcode?: any;
}


export class InvoicedquantityClass implements Invoicedquantity {
  unitcode?: any;

  constructor(data: Partial<Invoicedquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Invoicedquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Invoicedquantity): InvoicedquantityClass {
    return new InvoicedquantityClass(json);
  }
}

export interface Invoicetypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class InvoicetypecodeClass implements Invoicetypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Invoicetypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Invoicetypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Invoicetypecode): InvoicetypecodeClass {
    return new InvoicetypecodeClass(json);
  }
}

export interface Invoicingpartyreference {
  languageid?: any;
}


export class InvoicingpartyreferenceClass implements Invoicingpartyreference {
  languageid?: any;

  constructor(data: Partial<Invoicingpartyreference> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Invoicingpartyreference {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Invoicingpartyreference): InvoicingpartyreferenceClass {
    return new InvoicingpartyreferenceClass(json);
  }
}

export interface Issuedate {
}


export class IssuedateClass implements Issuedate {

  constructor(data: Partial<Issuedate> = {}) {
  }

  toJSON(): Issuedate {
    return {
    };
  }

  static fromJSON(json: Issuedate): IssuedateClass {
    return new IssuedateClass(json);
  }
}

export interface Issuenumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class IssuenumberidClass implements Issuenumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Issuenumberid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Issuenumberid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Issuenumberid): IssuenumberidClass {
    return new IssuenumberidClass(json);
  }
}

export interface Issuerid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class IssueridClass implements Issuerid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Issuerid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Issuerid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Issuerid): IssueridClass {
    return new IssueridClass(json);
  }
}

export interface Issuetime {
}


export class IssuetimeClass implements Issuetime {

  constructor(data: Partial<Issuetime> = {}) {
  }

  toJSON(): Issuetime {
    return {
    };
  }

  static fromJSON(json: Issuetime): IssuetimeClass {
    return new IssuetimeClass(json);
  }
}

export interface Itemclassificationcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ItemclassificationcodeClass implements Itemclassificationcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Itemclassificationcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Itemclassificationcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Itemclassificationcode): ItemclassificationcodeClass {
    return new ItemclassificationcodeClass(json);
  }
}

export interface Itemupdaterequestindicator {
}


export class ItemupdaterequestindicatorClass implements Itemupdaterequestindicator {

  constructor(data: Partial<Itemupdaterequestindicator> = {}) {
  }

  toJSON(): Itemupdaterequestindicator {
    return {
    };
  }

  static fromJSON(json: Itemupdaterequestindicator): ItemupdaterequestindicatorClass {
    return new ItemupdaterequestindicatorClass(json);
  }
}

export interface Jobid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class JobidClass implements Jobid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Jobid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Jobid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Jobid): JobidClass {
    return new JobidClass(json);
  }
}

export interface Jobtitle {
  languageid?: any;
}


export class JobtitleClass implements Jobtitle {
  languageid?: any;

  constructor(data: Partial<Jobtitle> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Jobtitle {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Jobtitle): JobtitleClass {
    return new JobtitleClass(json);
  }
}

export interface Journeyid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class JourneyidClass implements Journeyid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Journeyid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Journeyid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Journeyid): JourneyidClass {
    return new JourneyidClass(json);
  }
}

export interface Keyword {
  languageid?: any;
}


export class KeywordClass implements Keyword {
  languageid?: any;

  constructor(data: Partial<Keyword> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Keyword {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Keyword): KeywordClass {
    return new KeywordClass(json);
  }
}

export interface Languageid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LanguageidClass implements Languageid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Languageid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Languageid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Languageid): LanguageidClass {
    return new LanguageidClass(json);
  }
}

export interface Lastrevisiondate {
}


export class LastrevisiondateClass implements Lastrevisiondate {

  constructor(data: Partial<Lastrevisiondate> = {}) {
  }

  toJSON(): Lastrevisiondate {
    return {
    };
  }

  static fromJSON(json: Lastrevisiondate): LastrevisiondateClass {
    return new LastrevisiondateClass(json);
  }
}

export interface Lastrevisiontime {
}


export class LastrevisiontimeClass implements Lastrevisiontime {

  constructor(data: Partial<Lastrevisiontime> = {}) {
  }

  toJSON(): Lastrevisiontime {
    return {
    };
  }

  static fromJSON(json: Lastrevisiontime): LastrevisiontimeClass {
    return new LastrevisiontimeClass(json);
  }
}

export interface Latestdeliverydate {
}


export class LatestdeliverydateClass implements Latestdeliverydate {

  constructor(data: Partial<Latestdeliverydate> = {}) {
  }

  toJSON(): Latestdeliverydate {
    return {
    };
  }

  static fromJSON(json: Latestdeliverydate): LatestdeliverydateClass {
    return new LatestdeliverydateClass(json);
  }
}

export interface Latestdeliverytime {
}


export class LatestdeliverytimeClass implements Latestdeliverytime {

  constructor(data: Partial<Latestdeliverytime> = {}) {
  }

  toJSON(): Latestdeliverytime {
    return {
    };
  }

  static fromJSON(json: Latestdeliverytime): LatestdeliverytimeClass {
    return new LatestdeliverytimeClass(json);
  }
}

export interface Latitudedegreesmeasure {
  unitcode: any;
}


export class LatitudedegreesmeasureClass implements Latitudedegreesmeasure {
  unitcode: any;

  constructor(data: Partial<Latitudedegreesmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Latitudedegreesmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Latitudedegreesmeasure): LatitudedegreesmeasureClass {
    return new LatitudedegreesmeasureClass(json);
  }
}

export interface Latitudedirectioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class LatitudedirectioncodeClass implements Latitudedirectioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Latitudedirectioncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Latitudedirectioncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Latitudedirectioncode): LatitudedirectioncodeClass {
    return new LatitudedirectioncodeClass(json);
  }
}

export interface Latitudeminutesmeasure {
  unitcode: any;
}


export class LatitudeminutesmeasureClass implements Latitudeminutesmeasure {
  unitcode: any;

  constructor(data: Partial<Latitudeminutesmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Latitudeminutesmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Latitudeminutesmeasure): LatitudeminutesmeasureClass {
    return new LatitudeminutesmeasureClass(json);
  }
}

export interface Leadtimemeasure {
  unitcode: any;
}


export class LeadtimemeasureClass implements Leadtimemeasure {
  unitcode: any;

  constructor(data: Partial<Leadtimemeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Leadtimemeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Leadtimemeasure): LeadtimemeasureClass {
    return new LeadtimemeasureClass(json);
  }
}

export interface Legalstatusindicator {
}


export class LegalstatusindicatorClass implements Legalstatusindicator {

  constructor(data: Partial<Legalstatusindicator> = {}) {
  }

  toJSON(): Legalstatusindicator {
    return {
    };
  }

  static fromJSON(json: Legalstatusindicator): LegalstatusindicatorClass {
    return new LegalstatusindicatorClass(json);
  }
}

export interface Lengthmeasure {
  unitcode: any;
}


export class LengthmeasureClass implements Lengthmeasure {
  unitcode: any;

  constructor(data: Partial<Lengthmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Lengthmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Lengthmeasure): LengthmeasureClass {
    return new LengthmeasureClass(json);
  }
}

export interface Licenseplateid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LicenseplateidClass implements Licenseplateid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Licenseplateid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Licenseplateid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Licenseplateid): LicenseplateidClass {
    return new LicenseplateidClass(json);
  }
}

export interface Lifecyclestatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class LifecyclestatuscodeClass implements Lifecyclestatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Lifecyclestatuscode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Lifecyclestatuscode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Lifecyclestatuscode): LifecyclestatuscodeClass {
    return new LifecyclestatuscodeClass(json);
  }
}

export interface Line {
  languageid?: any;
}


export class LineClass implements Line {
  languageid?: any;

  constructor(data: Partial<Line> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Line {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Line): LineClass {
    return new LineClass(json);
  }
}

export interface Lineamount {
  currencyid: any;
}


export class LineamountClass implements Lineamount {
  currencyid: any;

  constructor(data: Partial<Lineamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Lineamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Lineamount): LineamountClass {
    return new LineamountClass(json);
  }
}

export interface Linecountnumeric {
}


export class LinecountnumericClass implements Linecountnumeric {

  constructor(data: Partial<Linecountnumeric> = {}) {
  }

  toJSON(): Linecountnumeric {
    return {
    };
  }

  static fromJSON(json: Linecountnumeric): LinecountnumericClass {
    return new LinecountnumericClass(json);
  }
}

export interface Lineextensionamount {
  currencyid: any;
}


export class LineextensionamountClass implements Lineextensionamount {
  currencyid: any;

  constructor(data: Partial<Lineextensionamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Lineextensionamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Lineextensionamount): LineextensionamountClass {
    return new LineextensionamountClass(json);
  }
}

export interface Lineid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LineidClass implements Lineid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Lineid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Lineid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Lineid): LineidClass {
    return new LineidClass(json);
  }
}

export interface Linestatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class LinestatuscodeClass implements Linestatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Linestatuscode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Linestatuscode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Linestatuscode): LinestatuscodeClass {
    return new LinestatuscodeClass(json);
  }
}

export interface Loadinglengthmeasure {
  unitcode: any;
}


export class LoadinglengthmeasureClass implements Loadinglengthmeasure {
  unitcode: any;

  constructor(data: Partial<Loadinglengthmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Loadinglengthmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Loadinglengthmeasure): LoadinglengthmeasureClass {
    return new LoadinglengthmeasureClass(json);
  }
}

export interface Localecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class LocalecodeClass implements Localecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Localecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Localecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Localecode): LocalecodeClass {
    return new LocalecodeClass(json);
  }
}

export interface Location {
  languageid?: any;
}


export class LocationClass implements Location {
  languageid?: any;

  constructor(data: Partial<Location> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Location {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Location): LocationClass {
    return new LocationClass(json);
  }
}

export interface Locationid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LocationidClass implements Locationid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Locationid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Locationid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Locationid): LocationidClass {
    return new LocationidClass(json);
  }
}

export interface Logoreferenceid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LogoreferenceidClass implements Logoreferenceid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Logoreferenceid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Logoreferenceid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Logoreferenceid): LogoreferenceidClass {
    return new LogoreferenceidClass(json);
  }
}

export interface Longitudedegreesmeasure {
  unitcode: any;
}


export class LongitudedegreesmeasureClass implements Longitudedegreesmeasure {
  unitcode: any;

  constructor(data: Partial<Longitudedegreesmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Longitudedegreesmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Longitudedegreesmeasure): LongitudedegreesmeasureClass {
    return new LongitudedegreesmeasureClass(json);
  }
}

export interface Longitudedirectioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class LongitudedirectioncodeClass implements Longitudedirectioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Longitudedirectioncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Longitudedirectioncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Longitudedirectioncode): LongitudedirectioncodeClass {
    return new LongitudedirectioncodeClass(json);
  }
}

export interface Longitudeminutesmeasure {
  unitcode: any;
}


export class LongitudeminutesmeasureClass implements Longitudeminutesmeasure {
  unitcode: any;

  constructor(data: Partial<Longitudeminutesmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Longitudeminutesmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Longitudeminutesmeasure): LongitudeminutesmeasureClass {
    return new LongitudeminutesmeasureClass(json);
  }
}

export interface Lossrisk {
  languageid?: any;
}


export class LossriskClass implements Lossrisk {
  languageid?: any;

  constructor(data: Partial<Lossrisk> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Lossrisk {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Lossrisk): LossriskClass {
    return new LossriskClass(json);
  }
}

export interface Lossriskresponsibilitycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class LossriskresponsibilitycodeClass implements Lossriskresponsibilitycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Lossriskresponsibilitycode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Lossriskresponsibilitycode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Lossriskresponsibilitycode): LossriskresponsibilitycodeClass {
    return new LossriskresponsibilitycodeClass(json);
  }
}

export interface Lotnumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LotnumberidClass implements Lotnumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Lotnumberid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Lotnumberid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Lotnumberid): LotnumberidClass {
    return new LotnumberidClass(json);
  }
}

export interface Lowerorangehazardplacardid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class LowerorangehazardplacardidClass implements Lowerorangehazardplacardid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Lowerorangehazardplacardid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Lowerorangehazardplacardid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Lowerorangehazardplacardid): LowerorangehazardplacardidClass {
    return new LowerorangehazardplacardidClass(json);
  }
}

export interface Mail {
  languageid?: any;
}


export class MailClass implements Mail {
  languageid?: any;

  constructor(data: Partial<Mail> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Mail {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Mail): MailClass {
    return new MailClass(json);
  }
}

export interface Manufacturedate {
}


export class ManufacturedateClass implements Manufacturedate {

  constructor(data: Partial<Manufacturedate> = {}) {
  }

  toJSON(): Manufacturedate {
    return {
    };
  }

  static fromJSON(json: Manufacturedate): ManufacturedateClass {
    return new ManufacturedateClass(json);
  }
}

export interface Manufacturetime {
}


export class ManufacturetimeClass implements Manufacturetime {

  constructor(data: Partial<Manufacturetime> = {}) {
  }

  toJSON(): Manufacturetime {
    return {
    };
  }

  static fromJSON(json: Manufacturetime): ManufacturetimeClass {
    return new ManufacturetimeClass(json);
  }
}

export interface Markattention {
  languageid?: any;
}


export class MarkattentionClass implements Markattention {
  languageid?: any;

  constructor(data: Partial<Markattention> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Markattention {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Markattention): MarkattentionClass {
    return new MarkattentionClass(json);
  }
}

export interface Markattentionindicator {
}


export class MarkattentionindicatorClass implements Markattentionindicator {

  constructor(data: Partial<Markattentionindicator> = {}) {
  }

  toJSON(): Markattentionindicator {
    return {
    };
  }

  static fromJSON(json: Markattentionindicator): MarkattentionindicatorClass {
    return new MarkattentionindicatorClass(json);
  }
}

export interface Markcare {
  languageid?: any;
}


export class MarkcareClass implements Markcare {
  languageid?: any;

  constructor(data: Partial<Markcare> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Markcare {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Markcare): MarkcareClass {
    return new MarkcareClass(json);
  }
}

export interface Markcareindicator {
}


export class MarkcareindicatorClass implements Markcareindicator {

  constructor(data: Partial<Markcareindicator> = {}) {
  }

  toJSON(): Markcareindicator {
    return {
    };
  }

  static fromJSON(json: Markcareindicator): MarkcareindicatorClass {
    return new MarkcareindicatorClass(json);
  }
}

export interface Markingid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class MarkingidClass implements Markingid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Markingid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Markingid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Markingid): MarkingidClass {
    return new MarkingidClass(json);
  }
}

export interface Marks {
  languageid?: any;
}


export class MarksClass implements Marks {
  languageid?: any;

  constructor(data: Partial<Marks> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Marks {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Marks): MarksClass {
    return new MarksClass(json);
  }
}

export interface Mathematicoperatorcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class MathematicoperatorcodeClass implements Mathematicoperatorcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Mathematicoperatorcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Mathematicoperatorcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Mathematicoperatorcode): MathematicoperatorcodeClass {
    return new MathematicoperatorcodeClass(json);
  }
}

export interface Maximumbackorderquantity {
  unitcode?: any;
}


export class MaximumbackorderquantityClass implements Maximumbackorderquantity {
  unitcode?: any;

  constructor(data: Partial<Maximumbackorderquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Maximumbackorderquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Maximumbackorderquantity): MaximumbackorderquantityClass {
    return new MaximumbackorderquantityClass(json);
  }
}

export interface Maximumcopiesnumeric {
}


export class MaximumcopiesnumericClass implements Maximumcopiesnumeric {

  constructor(data: Partial<Maximumcopiesnumeric> = {}) {
  }

  toJSON(): Maximumcopiesnumeric {
    return {
    };
  }

  static fromJSON(json: Maximumcopiesnumeric): MaximumcopiesnumericClass {
    return new MaximumcopiesnumericClass(json);
  }
}

export interface Maximummeasure {
  unitcode: any;
}


export class MaximummeasureClass implements Maximummeasure {
  unitcode: any;

  constructor(data: Partial<Maximummeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Maximummeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Maximummeasure): MaximummeasureClass {
    return new MaximummeasureClass(json);
  }
}

export interface Maximumorderquantity {
  unitcode?: any;
}


export class MaximumorderquantityClass implements Maximumorderquantity {
  unitcode?: any;

  constructor(data: Partial<Maximumorderquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Maximumorderquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Maximumorderquantity): MaximumorderquantityClass {
    return new MaximumorderquantityClass(json);
  }
}

export interface Maximumquantity {
  unitcode?: any;
}


export class MaximumquantityClass implements Maximumquantity {
  unitcode?: any;

  constructor(data: Partial<Maximumquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Maximumquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Maximumquantity): MaximumquantityClass {
    return new MaximumquantityClass(json);
  }
}

export interface Measure {
  unitcode: any;
}


export class MeasureClass implements Measure {
  unitcode: any;

  constructor(data: Partial<Measure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Measure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Measure): MeasureClass {
    return new MeasureClass(json);
  }
}

export interface Medicalfirstaidguidecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class MedicalfirstaidguidecodeClass implements Medicalfirstaidguidecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Medicalfirstaidguidecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Medicalfirstaidguidecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Medicalfirstaidguidecode): MedicalfirstaidguidecodeClass {
    return new MedicalfirstaidguidecodeClass(json);
  }
}

export interface Middlename {
  languageid?: any;
}


export class MiddlenameClass implements Middlename {
  languageid?: any;

  constructor(data: Partial<Middlename> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Middlename {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Middlename): MiddlenameClass {
    return new MiddlenameClass(json);
  }
}

export interface Minimumbackorderquantity {
  unitcode?: any;
}


export class MinimumbackorderquantityClass implements Minimumbackorderquantity {
  unitcode?: any;

  constructor(data: Partial<Minimumbackorderquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Minimumbackorderquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Minimumbackorderquantity): MinimumbackorderquantityClass {
    return new MinimumbackorderquantityClass(json);
  }
}

export interface Minimummeasure {
  unitcode: any;
}


export class MinimummeasureClass implements Minimummeasure {
  unitcode: any;

  constructor(data: Partial<Minimummeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Minimummeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Minimummeasure): MinimummeasureClass {
    return new MinimummeasureClass(json);
  }
}

export interface Minimumorderquantity {
  unitcode?: any;
}


export class MinimumorderquantityClass implements Minimumorderquantity {
  unitcode?: any;

  constructor(data: Partial<Minimumorderquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Minimumorderquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Minimumorderquantity): MinimumorderquantityClass {
    return new MinimumorderquantityClass(json);
  }
}

export interface Minimumquantity {
  unitcode?: any;
}


export class MinimumquantityClass implements Minimumquantity {
  unitcode?: any;

  constructor(data: Partial<Minimumquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Minimumquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Minimumquantity): MinimumquantityClass {
    return new MinimumquantityClass(json);
  }
}

export interface Minutesmeasure {
  unitcode: any;
}


export class MinutesmeasureClass implements Minutesmeasure {
  unitcode: any;

  constructor(data: Partial<Minutesmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Minutesmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Minutesmeasure): MinutesmeasureClass {
    return new MinutesmeasureClass(json);
  }
}

export interface Modelname {
  languageid?: any;
}


export class ModelnameClass implements Modelname {
  languageid?: any;

  constructor(data: Partial<Modelname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Modelname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Modelname): ModelnameClass {
    return new ModelnameClass(json);
  }
}

export interface Multiplierfactornumeric {
}


export class MultiplierfactornumericClass implements Multiplierfactornumeric {

  constructor(data: Partial<Multiplierfactornumeric> = {}) {
  }

  toJSON(): Multiplierfactornumeric {
    return {
    };
  }

  static fromJSON(json: Multiplierfactornumeric): MultiplierfactornumericClass {
    return new MultiplierfactornumericClass(json);
  }
}

export interface Name {
  languageid?: any;
}


export class NameClass implements Name {
  languageid?: any;

  constructor(data: Partial<Name> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Name {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Name): NameClass {
    return new NameClass(json);
  }
}

export interface Namesuffix {
  languageid?: any;
}


export class NamesuffixClass implements Namesuffix {
  languageid?: any;

  constructor(data: Partial<Namesuffix> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Namesuffix {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Namesuffix): NamesuffixClass {
    return new NamesuffixClass(json);
  }
}

export interface Nationality {
  languageid?: any;
}


export class NationalityClass implements Nationality {
  languageid?: any;

  constructor(data: Partial<Nationality> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Nationality {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Nationality): NationalityClass {
    return new NationalityClass(json);
  }
}

export interface Nationalityid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class NationalityidClass implements Nationalityid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Nationalityid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Nationalityid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Nationalityid): NationalityidClass {
    return new NationalityidClass(json);
  }
}

export interface Naturecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class NaturecodeClass implements Naturecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Naturecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Naturecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Naturecode): NaturecodeClass {
    return new NaturecodeClass(json);
  }
}

export interface Netnetweightmeasure {
  unitcode: any;
}


export class NetnetweightmeasureClass implements Netnetweightmeasure {
  unitcode: any;

  constructor(data: Partial<Netnetweightmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Netnetweightmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Netnetweightmeasure): NetnetweightmeasureClass {
    return new NetnetweightmeasureClass(json);
  }
}

export interface Netvolumemeasure {
  unitcode: any;
}


export class NetvolumemeasureClass implements Netvolumemeasure {
  unitcode: any;

  constructor(data: Partial<Netvolumemeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Netvolumemeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Netvolumemeasure): NetvolumemeasureClass {
    return new NetvolumemeasureClass(json);
  }
}

export interface Netweightmeasure {
  unitcode: any;
}


export class NetweightmeasureClass implements Netweightmeasure {
  unitcode: any;

  constructor(data: Partial<Netweightmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Netweightmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Netweightmeasure): NetweightmeasureClass {
    return new NetweightmeasureClass(json);
  }
}

export interface Networkid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class NetworkidClass implements Networkid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Networkid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Networkid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Networkid): NetworkidClass {
    return new NetworkidClass(json);
  }
}

export interface Note {
  languageid?: any;
}


export class NoteClass implements Note {
  languageid?: any;

  constructor(data: Partial<Note> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Note {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Note): NoteClass {
    return new NoteClass(json);
  }
}

export interface Numberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class NumberidClass implements Numberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Numberid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Numberid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Numberid): NumberidClass {
    return new NumberidClass(json);
  }
}

export interface Occurrencedate {
}


export class OccurrencedateClass implements Occurrencedate {

  constructor(data: Partial<Occurrencedate> = {}) {
  }

  toJSON(): Occurrencedate {
    return {
    };
  }

  static fromJSON(json: Occurrencedate): OccurrencedateClass {
    return new OccurrencedateClass(json);
  }
}

export interface Occurrencetime {
}


export class OccurrencetimeClass implements Occurrencetime {

  constructor(data: Partial<Occurrencetime> = {}) {
  }

  toJSON(): Occurrencetime {
    return {
    };
  }

  static fromJSON(json: Occurrencetime): OccurrencetimeClass {
    return new OccurrencetimeClass(json);
  }
}

export interface Oncarriageindicator {
}


export class OncarriageindicatorClass implements Oncarriageindicator {

  constructor(data: Partial<Oncarriageindicator> = {}) {
  }

  toJSON(): Oncarriageindicator {
    return {
    };
  }

  static fromJSON(json: Oncarriageindicator): OncarriageindicatorClass {
    return new OncarriageindicatorClass(json);
  }
}

export interface Orangehazardplacardid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class OrangehazardplacardidClass implements Orangehazardplacardid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Orangehazardplacardid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Orangehazardplacardid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Orangehazardplacardid): OrangehazardplacardidClass {
    return new OrangehazardplacardidClass(json);
  }
}

export interface Orderableindicator {
}


export class OrderableindicatorClass implements Orderableindicator {

  constructor(data: Partial<Orderableindicator> = {}) {
  }

  toJSON(): Orderableindicator {
    return {
    };
  }

  static fromJSON(json: Orderableindicator): OrderableindicatorClass {
    return new OrderableindicatorClass(json);
  }
}

export interface Orderableunit {
  languageid?: any;
}


export class OrderableunitClass implements Orderableunit {
  languageid?: any;

  constructor(data: Partial<Orderableunit> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Orderableunit {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Orderableunit): OrderableunitClass {
    return new OrderableunitClass(json);
  }
}

export interface Orderableunitfactorrate {
}


export class OrderableunitfactorrateClass implements Orderableunitfactorrate {

  constructor(data: Partial<Orderableunitfactorrate> = {}) {
  }

  toJSON(): Orderableunitfactorrate {
    return {
    };
  }

  static fromJSON(json: Orderableunitfactorrate): OrderableunitfactorrateClass {
    return new OrderableunitfactorrateClass(json);
  }
}

export interface Orderid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class OrderidClass implements Orderid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Orderid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Orderid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Orderid): OrderidClass {
    return new OrderidClass(json);
  }
}

export interface Orderquantity {
  unitcode?: any;
}


export class OrderquantityClass implements Orderquantity {
  unitcode?: any;

  constructor(data: Partial<Orderquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Orderquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Orderquantity): OrderquantityClass {
    return new OrderquantityClass(json);
  }
}

export interface Orderquantityincrementnumeric {
}


export class OrderquantityincrementnumericClass implements Orderquantityincrementnumeric {

  constructor(data: Partial<Orderquantityincrementnumeric> = {}) {
  }

  toJSON(): Orderquantityincrementnumeric {
    return {
    };
  }

  static fromJSON(json: Orderquantityincrementnumeric): OrderquantityincrementnumericClass {
    return new OrderquantityincrementnumericClass(json);
  }
}

export interface Organizationdepartment {
  languageid?: any;
}


export class OrganizationdepartmentClass implements Organizationdepartment {
  languageid?: any;

  constructor(data: Partial<Organizationdepartment> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Organizationdepartment {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Organizationdepartment): OrganizationdepartmentClass {
    return new OrganizationdepartmentClass(json);
  }
}

export interface Originaljobid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class OriginaljobidClass implements Originaljobid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Originaljobid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Originaljobid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Originaljobid): OriginaljobidClass {
    return new OriginaljobidClass(json);
  }
}

export interface Otherinstruction {
  languageid?: any;
}


export class OtherinstructionClass implements Otherinstruction {
  languageid?: any;

  constructor(data: Partial<Otherinstruction> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Otherinstruction {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Otherinstruction): OtherinstructionClass {
    return new OtherinstructionClass(json);
  }
}

export interface Outstandingquantity {
  unitcode?: any;
}


export class OutstandingquantityClass implements Outstandingquantity {
  unitcode?: any;

  constructor(data: Partial<Outstandingquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Outstandingquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Outstandingquantity): OutstandingquantityClass {
    return new OutstandingquantityClass(json);
  }
}

export interface Outstandingreason {
  languageid?: any;
}


export class OutstandingreasonClass implements Outstandingreason {
  languageid?: any;

  constructor(data: Partial<Outstandingreason> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Outstandingreason {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Outstandingreason): OutstandingreasonClass {
    return new OutstandingreasonClass(json);
  }
}

export interface Oversupplyquantity {
  unitcode?: any;
}


export class OversupplyquantityClass implements Oversupplyquantity {
  unitcode?: any;

  constructor(data: Partial<Oversupplyquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Oversupplyquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Oversupplyquantity): OversupplyquantityClass {
    return new OversupplyquantityClass(json);
  }
}

export interface Ownertypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class OwnertypecodeClass implements Ownertypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Ownertypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Ownertypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Ownertypecode): OwnertypecodeClass {
    return new OwnertypecodeClass(json);
  }
}

export interface Packagelevelcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PackagelevelcodeClass implements Packagelevelcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Packagelevelcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Packagelevelcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Packagelevelcode): PackagelevelcodeClass {
    return new PackagelevelcodeClass(json);
  }
}

export interface Packagequantity {
  unitcode?: any;
}


export class PackagequantityClass implements Packagequantity {
  unitcode?: any;

  constructor(data: Partial<Packagequantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Packagequantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Packagequantity): PackagequantityClass {
    return new PackagequantityClass(json);
  }
}

export interface Packagesquantity {
  unitcode?: any;
}


export class PackagesquantityClass implements Packagesquantity {
  unitcode?: any;

  constructor(data: Partial<Packagesquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Packagesquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Packagesquantity): PackagesquantityClass {
    return new PackagesquantityClass(json);
  }
}

export interface Packagingtypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PackagingtypecodeClass implements Packagingtypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Packagingtypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Packagingtypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Packagingtypecode): PackagingtypecodeClass {
    return new PackagingtypecodeClass(json);
  }
}

export interface Packingcriteriacode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PackingcriteriacodeClass implements Packingcriteriacode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Packingcriteriacode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Packingcriteriacode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Packingcriteriacode): PackingcriteriacodeClass {
    return new PackingcriteriacodeClass(json);
  }
}

export interface Packingmaterial {
  languageid?: any;
}


export class PackingmaterialClass implements Packingmaterial {
  languageid?: any;

  constructor(data: Partial<Packingmaterial> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Packingmaterial {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Packingmaterial): PackingmaterialClass {
    return new PackingmaterialClass(json);
  }
}

export interface Packlevelcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PacklevelcodeClass implements Packlevelcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Packlevelcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Packlevelcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Packlevelcode): PacklevelcodeClass {
    return new PacklevelcodeClass(json);
  }
}

export interface Packquantity {
  unitcode?: any;
}


export class PackquantityClass implements Packquantity {
  unitcode?: any;

  constructor(data: Partial<Packquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Packquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Packquantity): PackquantityClass {
    return new PackquantityClass(json);
  }
}

export interface Packsizenumeric {
}


export class PacksizenumericClass implements Packsizenumeric {

  constructor(data: Partial<Packsizenumeric> = {}) {
  }

  toJSON(): Packsizenumeric {
    return {
    };
  }

  static fromJSON(json: Packsizenumeric): PacksizenumericClass {
    return new PacksizenumericClass(json);
  }
}

export interface Paidamount {
  currencyid: any;
}


export class PaidamountClass implements Paidamount {
  currencyid: any;

  constructor(data: Partial<Paidamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Paidamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Paidamount): PaidamountClass {
    return new PaidamountClass(json);
  }
}

export interface Paiddate {
}


export class PaiddateClass implements Paiddate {

  constructor(data: Partial<Paiddate> = {}) {
  }

  toJSON(): Paiddate {
    return {
    };
  }

  static fromJSON(json: Paiddate): PaiddateClass {
    return new PaiddateClass(json);
  }
}

export interface Paidtime {
}


export class PaidtimeClass implements Paidtime {

  constructor(data: Partial<Paidtime> = {}) {
  }

  toJSON(): Paidtime {
    return {
    };
  }

  static fromJSON(json: Paidtime): PaidtimeClass {
    return new PaidtimeClass(json);
  }
}

export interface Parentdocumentid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ParentdocumentidClass implements Parentdocumentid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Parentdocumentid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Parentdocumentid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Parentdocumentid): ParentdocumentidClass {
    return new ParentdocumentidClass(json);
  }
}

export interface Parentdocumenttypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ParentdocumenttypecodeClass implements Parentdocumenttypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Parentdocumenttypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Parentdocumenttypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Parentdocumenttypecode): ParentdocumenttypecodeClass {
    return new ParentdocumenttypecodeClass(json);
  }
}

export interface Partialdeliveryindicator {
}


export class PartialdeliveryindicatorClass implements Partialdeliveryindicator {

  constructor(data: Partial<Partialdeliveryindicator> = {}) {
  }

  toJSON(): Partialdeliveryindicator {
    return {
    };
  }

  static fromJSON(json: Partialdeliveryindicator): PartialdeliveryindicatorClass {
    return new PartialdeliveryindicatorClass(json);
  }
}

export interface Payableamount {
  currencyid: any;
}


export class PayableamountClass implements Payableamount {
  currencyid: any;

  constructor(data: Partial<Payableamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Payableamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Payableamount): PayableamountClass {
    return new PayableamountClass(json);
  }
}

export interface Payableroundingamount {
  currencyid: any;
}


export class PayableroundingamountClass implements Payableroundingamount {
  currencyid: any;

  constructor(data: Partial<Payableroundingamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Payableroundingamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Payableroundingamount): PayableroundingamountClass {
    return new PayableroundingamountClass(json);
  }
}

export interface Payerreference {
  languageid?: any;
}


export class PayerreferenceClass implements Payerreference {
  languageid?: any;

  constructor(data: Partial<Payerreference> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Payerreference {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Payerreference): PayerreferenceClass {
    return new PayerreferenceClass(json);
  }
}

export interface Paymentalternativecurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PaymentalternativecurrencycodeClass implements Paymentalternativecurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Paymentalternativecurrencycode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Paymentalternativecurrencycode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Paymentalternativecurrencycode): PaymentalternativecurrencycodeClass {
    return new PaymentalternativecurrencycodeClass(json);
  }
}

export interface Paymentamount {
  currencyid: any;
}


export class PaymentamountClass implements Paymentamount {
  currencyid: any;

  constructor(data: Partial<Paymentamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Paymentamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Paymentamount): PaymentamountClass {
    return new PaymentamountClass(json);
  }
}

export interface Paymentchannelcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PaymentchannelcodeClass implements Paymentchannelcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Paymentchannelcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Paymentchannelcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Paymentchannelcode): PaymentchannelcodeClass {
    return new PaymentchannelcodeClass(json);
  }
}

export interface Paymentcurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PaymentcurrencycodeClass implements Paymentcurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Paymentcurrencycode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Paymentcurrencycode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Paymentcurrencycode): PaymentcurrencycodeClass {
    return new PaymentcurrencycodeClass(json);
  }
}

export interface Paymentduedate {
}


export class PaymentduedateClass implements Paymentduedate {

  constructor(data: Partial<Paymentduedate> = {}) {
  }

  toJSON(): Paymentduedate {
    return {
    };
  }

  static fromJSON(json: Paymentduedate): PaymentduedateClass {
    return new PaymentduedateClass(json);
  }
}

export interface Paymentid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class PaymentidClass implements Paymentid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Paymentid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Paymentid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Paymentid): PaymentidClass {
    return new PaymentidClass(json);
  }
}

export interface Paymentmeanscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PaymentmeanscodeClass implements Paymentmeanscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Paymentmeanscode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Paymentmeanscode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Paymentmeanscode): PaymentmeanscodeClass {
    return new PaymentmeanscodeClass(json);
  }
}

export interface Paymentmeansid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class PaymentmeansidClass implements Paymentmeansid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Paymentmeansid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Paymentmeansid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Paymentmeansid): PaymentmeansidClass {
    return new PaymentmeansidClass(json);
  }
}

export interface Paymentnote {
  languageid?: any;
}


export class PaymentnoteClass implements Paymentnote {
  languageid?: any;

  constructor(data: Partial<Paymentnote> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Paymentnote {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Paymentnote): PaymentnoteClass {
    return new PaymentnoteClass(json);
  }
}

export interface Paymentorderreference {
  languageid?: any;
}


export class PaymentorderreferenceClass implements Paymentorderreference {
  languageid?: any;

  constructor(data: Partial<Paymentorderreference> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Paymentorderreference {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Paymentorderreference): PaymentorderreferenceClass {
    return new PaymentorderreferenceClass(json);
  }
}

export interface Penaltysurchargepercent {
}


export class PenaltysurchargepercentClass implements Penaltysurchargepercent {

  constructor(data: Partial<Penaltysurchargepercent> = {}) {
  }

  toJSON(): Penaltysurchargepercent {
    return {
    };
  }

  static fromJSON(json: Penaltysurchargepercent): PenaltysurchargepercentClass {
    return new PenaltysurchargepercentClass(json);
  }
}

export interface Percent {
}


export class PercentClass implements Percent {

  constructor(data: Partial<Percent> = {}) {
  }

  toJSON(): Percent {
    return {
    };
  }

  static fromJSON(json: Percent): PercentClass {
    return new PercentClass(json);
  }
}

export interface Perunitamount {
  currencyid: any;
}


export class PerunitamountClass implements Perunitamount {
  currencyid: any;

  constructor(data: Partial<Perunitamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Perunitamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Perunitamount): PerunitamountClass {
    return new PerunitamountClass(json);
  }
}

export interface Placardendorsement {
  languageid?: any;
}


export class PlacardendorsementClass implements Placardendorsement {
  languageid?: any;

  constructor(data: Partial<Placardendorsement> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Placardendorsement {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Placardendorsement): PlacardendorsementClass {
    return new PlacardendorsementClass(json);
  }
}

export interface Placardnotation {
  languageid?: any;
}


export class PlacardnotationClass implements Placardnotation {
  languageid?: any;

  constructor(data: Partial<Placardnotation> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Placardnotation {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Placardnotation): PlacardnotationClass {
    return new PlacardnotationClass(json);
  }
}

export interface Plotidentification {
  languageid?: any;
}


export class PlotidentificationClass implements Plotidentification {
  languageid?: any;

  constructor(data: Partial<Plotidentification> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Plotidentification {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Plotidentification): PlotidentificationClass {
    return new PlotidentificationClass(json);
  }
}

export interface Positioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PositioncodeClass implements Positioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Positioncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Positioncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Positioncode): PositioncodeClass {
    return new PositioncodeClass(json);
  }
}

export interface Postalzone {
  languageid?: any;
}


export class PostalzoneClass implements Postalzone {
  languageid?: any;

  constructor(data: Partial<Postalzone> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Postalzone {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Postalzone): PostalzoneClass {
    return new PostalzoneClass(json);
  }
}

export interface Postbox {
  languageid?: any;
}


export class PostboxClass implements Postbox {
  languageid?: any;

  constructor(data: Partial<Postbox> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Postbox {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Postbox): PostboxClass {
    return new PostboxClass(json);
  }
}

export interface Precarriageindicator {
}


export class PrecarriageindicatorClass implements Precarriageindicator {

  constructor(data: Partial<Precarriageindicator> = {}) {
  }

  toJSON(): Precarriageindicator {
    return {
    };
  }

  static fromJSON(json: Precarriageindicator): PrecarriageindicatorClass {
    return new PrecarriageindicatorClass(json);
  }
}

export interface Preferencecriterioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PreferencecriterioncodeClass implements Preferencecriterioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Preferencecriterioncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Preferencecriterioncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Preferencecriterioncode): PreferencecriterioncodeClass {
    return new PreferencecriterioncodeClass(json);
  }
}

export interface Prepaidamount {
  currencyid: any;
}


export class PrepaidamountClass implements Prepaidamount {
  currencyid: any;

  constructor(data: Partial<Prepaidamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Prepaidamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Prepaidamount): PrepaidamountClass {
    return new PrepaidamountClass(json);
  }
}

export interface Prepaidindicator {
}


export class PrepaidindicatorClass implements Prepaidindicator {

  constructor(data: Partial<Prepaidindicator> = {}) {
  }

  toJSON(): Prepaidindicator {
    return {
    };
  }

  static fromJSON(json: Prepaidindicator): PrepaidindicatorClass {
    return new PrepaidindicatorClass(json);
  }
}

export interface Prepaidpaymentreferenceid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class PrepaidpaymentreferenceidClass implements Prepaidpaymentreferenceid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Prepaidpaymentreferenceid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Prepaidpaymentreferenceid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Prepaidpaymentreferenceid): PrepaidpaymentreferenceidClass {
    return new PrepaidpaymentreferenceidClass(json);
  }
}

export interface Previousjobid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class PreviousjobidClass implements Previousjobid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Previousjobid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Previousjobid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Previousjobid): PreviousjobidClass {
    return new PreviousjobidClass(json);
  }
}

export interface Previousversionid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class PreviousversionidClass implements Previousversionid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Previousversionid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Previousversionid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Previousversionid): PreviousversionidClass {
    return new PreviousversionidClass(json);
  }
}

export interface Priceamount {
  currencyid: any;
}


export class PriceamountClass implements Priceamount {
  currencyid: any;

  constructor(data: Partial<Priceamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Priceamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Priceamount): PriceamountClass {
    return new PriceamountClass(json);
  }
}

export interface Pricechangereason {
  languageid?: any;
}


export class PricechangereasonClass implements Pricechangereason {
  languageid?: any;

  constructor(data: Partial<Pricechangereason> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Pricechangereason {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Pricechangereason): PricechangereasonClass {
    return new PricechangereasonClass(json);
  }
}

export interface Pricetype {
  languageid?: any;
}


export class PricetypeClass implements Pricetype {
  languageid?: any;

  constructor(data: Partial<Pricetype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Pricetype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Pricetype): PricetypeClass {
    return new PricetypeClass(json);
  }
}

export interface Pricetypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PricetypecodeClass implements Pricetypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Pricetypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Pricetypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Pricetypecode): PricetypecodeClass {
    return new PricetypecodeClass(json);
  }
}

export interface Pricingcurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class PricingcurrencycodeClass implements Pricingcurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Pricingcurrencycode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Pricingcurrencycode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Pricingcurrencycode): PricingcurrencycodeClass {
    return new PricingcurrencycodeClass(json);
  }
}

export interface Pricingupdaterequestindicator {
}


export class PricingupdaterequestindicatorClass implements Pricingupdaterequestindicator {

  constructor(data: Partial<Pricingupdaterequestindicator> = {}) {
  }

  toJSON(): Pricingupdaterequestindicator {
    return {
    };
  }

  static fromJSON(json: Pricingupdaterequestindicator): PricingupdaterequestindicatorClass {
    return new PricingupdaterequestindicatorClass(json);
  }
}

export interface Primaryaccountnumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class PrimaryaccountnumberidClass implements Primaryaccountnumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Primaryaccountnumberid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Primaryaccountnumberid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Primaryaccountnumberid): PrimaryaccountnumberidClass {
    return new PrimaryaccountnumberidClass(json);
  }
}

export interface Printqualifier {
  languageid?: any;
}


export class PrintqualifierClass implements Printqualifier {
  languageid?: any;

  constructor(data: Partial<Printqualifier> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Printqualifier {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Printqualifier): PrintqualifierClass {
    return new PrintqualifierClass(json);
  }
}

export interface Priority {
  languageid?: any;
}


export class PriorityClass implements Priority {
  languageid?: any;

  constructor(data: Partial<Priority> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Priority {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Priority): PriorityClass {
    return new PriorityClass(json);
  }
}

export interface Producttraceid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ProducttraceidClass implements Producttraceid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Producttraceid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Producttraceid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Producttraceid): ProducttraceidClass {
    return new ProducttraceidClass(json);
  }
}

export interface Profileid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ProfileidClass implements Profileid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Profileid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Profileid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Profileid): ProfileidClass {
    return new ProfileidClass(json);
  }
}

export interface Providertypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ProvidertypecodeClass implements Providertypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Providertypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Providertypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Providertypecode): ProvidertypecodeClass {
    return new ProvidertypecodeClass(json);
  }
}

export interface Qualifier {
  languageid?: any;
}


export class QualifierClass implements Qualifier {
  languageid?: any;

  constructor(data: Partial<Qualifier> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Qualifier {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Qualifier): QualifierClass {
    return new QualifierClass(json);
  }
}

export interface Quantity {
  unitcode?: any;
}


export class QuantityClass implements Quantity {
  unitcode?: any;

  constructor(data: Partial<Quantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Quantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Quantity): QuantityClass {
    return new QuantityClass(json);
  }
}

export interface Railcarid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class RailcaridClass implements Railcarid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Railcarid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Railcarid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Railcarid): RailcaridClass {
    return new RailcaridClass(json);
  }
}

export interface Reason {
  languageid?: any;
}


export class ReasonClass implements Reason {
  languageid?: any;

  constructor(data: Partial<Reason> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Reason {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Reason): ReasonClass {
    return new ReasonClass(json);
  }
}

export interface Receiveddate {
}


export class ReceiveddateClass implements Receiveddate {

  constructor(data: Partial<Receiveddate> = {}) {
  }

  toJSON(): Receiveddate {
    return {
    };
  }

  static fromJSON(json: Receiveddate): ReceiveddateClass {
    return new ReceiveddateClass(json);
  }
}

export interface Receivedquantity {
  unitcode?: any;
}


export class ReceivedquantityClass implements Receivedquantity {
  unitcode?: any;

  constructor(data: Partial<Receivedquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Receivedquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Receivedquantity): ReceivedquantityClass {
    return new ReceivedquantityClass(json);
  }
}

export interface Reference {
  languageid?: any;
}


export class ReferenceClass implements Reference {
  languageid?: any;

  constructor(data: Partial<Reference> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Reference {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Reference): ReferenceClass {
    return new ReferenceClass(json);
  }
}

export interface Referencedate {
}


export class ReferencedateClass implements Referencedate {

  constructor(data: Partial<Referencedate> = {}) {
  }

  toJSON(): Referencedate {
    return {
    };
  }

  static fromJSON(json: Referencedate): ReferencedateClass {
    return new ReferencedateClass(json);
  }
}

export interface Referenceeventcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ReferenceeventcodeClass implements Referenceeventcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Referenceeventcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Referenceeventcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Referenceeventcode): ReferenceeventcodeClass {
    return new ReferenceeventcodeClass(json);
  }
}

export interface Referenceid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ReferenceidClass implements Referenceid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Referenceid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Referenceid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Referenceid): ReferenceidClass {
    return new ReferenceidClass(json);
  }
}

export interface Referencetime {
}


export class ReferencetimeClass implements Referencetime {

  constructor(data: Partial<Referencetime> = {}) {
  }

  toJSON(): Referencetime {
    return {
    };
  }

  static fromJSON(json: Referencetime): ReferencetimeClass {
    return new ReferencetimeClass(json);
  }
}

export interface Refrigerationonindicator {
}


export class RefrigerationonindicatorClass implements Refrigerationonindicator {

  constructor(data: Partial<Refrigerationonindicator> = {}) {
  }

  toJSON(): Refrigerationonindicator {
    return {
    };
  }

  static fromJSON(json: Refrigerationonindicator): RefrigerationonindicatorClass {
    return new RefrigerationonindicatorClass(json);
  }
}

export interface Region {
  languageid?: any;
}


export class RegionClass implements Region {
  languageid?: any;

  constructor(data: Partial<Region> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Region {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Region): RegionClass {
    return new RegionClass(json);
  }
}

export interface Registrationid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class RegistrationidClass implements Registrationid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Registrationid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Registrationid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Registrationid): RegistrationidClass {
    return new RegistrationidClass(json);
  }
}

export interface Registrationname {
  languageid?: any;
}


export class RegistrationnameClass implements Registrationname {
  languageid?: any;

  constructor(data: Partial<Registrationname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Registrationname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Registrationname): RegistrationnameClass {
    return new RegistrationnameClass(json);
  }
}

export interface Registrationnationality {
  languageid?: any;
}


export class RegistrationnationalityClass implements Registrationnationality {
  languageid?: any;

  constructor(data: Partial<Registrationnationality> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Registrationnationality {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Registrationnationality): RegistrationnationalityClass {
    return new RegistrationnationalityClass(json);
  }
}

export interface Registrationnationalityid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class RegistrationnationalityidClass implements Registrationnationalityid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Registrationnationalityid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Registrationnationalityid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Registrationnationalityid): RegistrationnationalityidClass {
    return new RegistrationnationalityidClass(json);
  }
}

export interface Rejectactioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class RejectactioncodeClass implements Rejectactioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Rejectactioncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Rejectactioncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Rejectactioncode): RejectactioncodeClass {
    return new RejectactioncodeClass(json);
  }
}

export interface Rejectedquantity {
  unitcode?: any;
}


export class RejectedquantityClass implements Rejectedquantity {
  unitcode?: any;

  constructor(data: Partial<Rejectedquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Rejectedquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Rejectedquantity): RejectedquantityClass {
    return new RejectedquantityClass(json);
  }
}

export interface Rejectionnote {
  languageid?: any;
}


export class RejectionnoteClass implements Rejectionnote {
  languageid?: any;

  constructor(data: Partial<Rejectionnote> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Rejectionnote {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Rejectionnote): RejectionnoteClass {
    return new RejectionnoteClass(json);
  }
}

export interface Rejectreason {
  languageid?: any;
}


export class RejectreasonClass implements Rejectreason {
  languageid?: any;

  constructor(data: Partial<Rejectreason> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Rejectreason {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Rejectreason): RejectreasonClass {
    return new RejectreasonClass(json);
  }
}

export interface Rejectreasoncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class RejectreasoncodeClass implements Rejectreasoncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Rejectreasoncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Rejectreasoncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Rejectreasoncode): RejectreasoncodeClass {
    return new RejectreasoncodeClass(json);
  }
}

export interface Remarks {
  languageid?: any;
}


export class RemarksClass implements Remarks {
  languageid?: any;

  constructor(data: Partial<Remarks> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Remarks {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Remarks): RemarksClass {
    return new RemarksClass(json);
  }
}

export interface Remindersequencenumeric {
}


export class RemindersequencenumericClass implements Remindersequencenumeric {

  constructor(data: Partial<Remindersequencenumeric> = {}) {
  }

  toJSON(): Remindersequencenumeric {
    return {
    };
  }

  static fromJSON(json: Remindersequencenumeric): RemindersequencenumericClass {
    return new RemindersequencenumericClass(json);
  }
}

export interface Remindertypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class RemindertypecodeClass implements Remindertypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Remindertypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Remindertypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Remindertypecode): RemindertypecodeClass {
    return new RemindertypecodeClass(json);
  }
}

export interface Requesteddespatchdate {
}


export class RequesteddespatchdateClass implements Requesteddespatchdate {

  constructor(data: Partial<Requesteddespatchdate> = {}) {
  }

  toJSON(): Requesteddespatchdate {
    return {
    };
  }

  static fromJSON(json: Requesteddespatchdate): RequesteddespatchdateClass {
    return new RequesteddespatchdateClass(json);
  }
}

export interface Requesteddespatchtime {
}


export class RequesteddespatchtimeClass implements Requesteddespatchtime {

  constructor(data: Partial<Requesteddespatchtime> = {}) {
  }

  toJSON(): Requesteddespatchtime {
    return {
    };
  }

  static fromJSON(json: Requesteddespatchtime): RequesteddespatchtimeClass {
    return new RequesteddespatchtimeClass(json);
  }
}

export interface Requestedinvoicecurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class RequestedinvoicecurrencycodeClass implements Requestedinvoicecurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Requestedinvoicecurrencycode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Requestedinvoicecurrencycode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Requestedinvoicecurrencycode): RequestedinvoicecurrencycodeClass {
    return new RequestedinvoicecurrencycodeClass(json);
  }
}

export interface Requiredcustomsid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class RequiredcustomsidClass implements Requiredcustomsid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Requiredcustomsid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Requiredcustomsid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Requiredcustomsid): RequiredcustomsidClass {
    return new RequiredcustomsidClass(json);
  }
}

export interface Responsecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ResponsecodeClass implements Responsecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Responsecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Responsecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Responsecode): ResponsecodeClass {
    return new ResponsecodeClass(json);
  }
}

export interface Responsedate {
}


export class ResponsedateClass implements Responsedate {

  constructor(data: Partial<Responsedate> = {}) {
  }

  toJSON(): Responsedate {
    return {
    };
  }

  static fromJSON(json: Responsedate): ResponsedateClass {
    return new ResponsedateClass(json);
  }
}

export interface Responsetime {
}


export class ResponsetimeClass implements Responsetime {

  constructor(data: Partial<Responsetime> = {}) {
  }

  toJSON(): Responsetime {
    return {
    };
  }

  static fromJSON(json: Responsetime): ResponsetimeClass {
    return new ResponsetimeClass(json);
  }
}

export interface Returnabilityindicator {
}


export class ReturnabilityindicatorClass implements Returnabilityindicator {

  constructor(data: Partial<Returnabilityindicator> = {}) {
  }

  toJSON(): Returnabilityindicator {
    return {
    };
  }

  static fromJSON(json: Returnabilityindicator): ReturnabilityindicatorClass {
    return new ReturnabilityindicatorClass(json);
  }
}

export interface Returnablematerialindicator {
}


export class ReturnablematerialindicatorClass implements Returnablematerialindicator {

  constructor(data: Partial<Returnablematerialindicator> = {}) {
  }

  toJSON(): Returnablematerialindicator {
    return {
    };
  }

  static fromJSON(json: Returnablematerialindicator): ReturnablematerialindicatorClass {
    return new ReturnablematerialindicatorClass(json);
  }
}

export interface Revisiondate {
}


export class RevisiondateClass implements Revisiondate {

  constructor(data: Partial<Revisiondate> = {}) {
  }

  toJSON(): Revisiondate {
    return {
    };
  }

  static fromJSON(json: Revisiondate): RevisiondateClass {
    return new RevisiondateClass(json);
  }
}

export interface Revisiontime {
}


export class RevisiontimeClass implements Revisiontime {

  constructor(data: Partial<Revisiontime> = {}) {
  }

  toJSON(): Revisiontime {
    return {
    };
  }

  static fromJSON(json: Revisiontime): RevisiontimeClass {
    return new RevisiontimeClass(json);
  }
}

export interface Rolecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class RolecodeClass implements Rolecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Rolecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Rolecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Rolecode): RolecodeClass {
    return new RolecodeClass(json);
  }
}

export interface Room {
  languageid?: any;
}


export class RoomClass implements Room {
  languageid?: any;

  constructor(data: Partial<Room> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Room {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Room): RoomClass {
    return new RoomClass(json);
  }
}

export interface Roundingamount {
  currencyid: any;
}


export class RoundingamountClass implements Roundingamount {
  currencyid: any;

  constructor(data: Partial<Roundingamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Roundingamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Roundingamount): RoundingamountClass {
    return new RoundingamountClass(json);
  }
}

export interface Salesorderid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SalesorderidClass implements Salesorderid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Salesorderid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Salesorderid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Salesorderid): SalesorderidClass {
    return new SalesorderidClass(json);
  }
}

export interface Salesorderlineid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SalesorderlineidClass implements Salesorderlineid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Salesorderlineid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Salesorderlineid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Salesorderlineid): SalesorderlineidClass {
    return new SalesorderlineidClass(json);
  }
}

export interface Schemeuri {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SchemeuriClass implements Schemeuri {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Schemeuri> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Schemeuri {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Schemeuri): SchemeuriClass {
    return new SchemeuriClass(json);
  }
}

export interface Sealingpartytype {
  languageid?: any;
}


export class SealingpartytypeClass implements Sealingpartytype {
  languageid?: any;

  constructor(data: Partial<Sealingpartytype> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Sealingpartytype {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Sealingpartytype): SealingpartytypeClass {
    return new SealingpartytypeClass(json);
  }
}

export interface Sealissuertypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class SealissuertypecodeClass implements Sealissuertypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Sealissuertypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Sealissuertypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Sealissuertypecode): SealissuertypecodeClass {
    return new SealissuertypecodeClass(json);
  }
}

export interface Sealstatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class SealstatuscodeClass implements Sealstatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Sealstatuscode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Sealstatuscode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Sealstatuscode): SealstatuscodeClass {
    return new SealstatuscodeClass(json);
  }
}

export interface Sequenceid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SequenceidClass implements Sequenceid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Sequenceid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Sequenceid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Sequenceid): SequenceidClass {
    return new SequenceidClass(json);
  }
}

export interface Sequencenumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SequencenumberidClass implements Sequencenumberid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Sequencenumberid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Sequencenumberid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Sequencenumberid): SequencenumberidClass {
    return new SequencenumberidClass(json);
  }
}

export interface Sequencenumeric {
}


export class SequencenumericClass implements Sequencenumeric {

  constructor(data: Partial<Sequencenumeric> = {}) {
  }

  toJSON(): Sequencenumeric {
    return {
    };
  }

  static fromJSON(json: Sequencenumeric): SequencenumericClass {
    return new SequencenumericClass(json);
  }
}

export interface Serialid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SerialidClass implements Serialid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Serialid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Serialid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Serialid): SerialidClass {
    return new SerialidClass(json);
  }
}

export interface Settlementdiscountpercent {
}


export class SettlementdiscountpercentClass implements Settlementdiscountpercent {

  constructor(data: Partial<Settlementdiscountpercent> = {}) {
  }

  toJSON(): Settlementdiscountpercent {
    return {
    };
  }

  static fromJSON(json: Settlementdiscountpercent): SettlementdiscountpercentClass {
    return new SettlementdiscountpercentClass(json);
  }
}

export interface Shippingmarks {
  languageid?: any;
}


export class ShippingmarksClass implements Shippingmarks {
  languageid?: any;

  constructor(data: Partial<Shippingmarks> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Shippingmarks {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Shippingmarks): ShippingmarksClass {
    return new ShippingmarksClass(json);
  }
}

export interface Shippingorderid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ShippingorderidClass implements Shippingorderid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Shippingorderid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Shippingorderid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Shippingorderid): ShippingorderidClass {
    return new ShippingorderidClass(json);
  }
}

export interface Shippingprioritylevelcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ShippingprioritylevelcodeClass implements Shippingprioritylevelcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Shippingprioritylevelcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Shippingprioritylevelcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Shippingprioritylevelcode): ShippingprioritylevelcodeClass {
    return new ShippingprioritylevelcodeClass(json);
  }
}

export interface Shortageactioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class ShortageactioncodeClass implements Shortageactioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Shortageactioncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Shortageactioncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Shortageactioncode): ShortageactioncodeClass {
    return new ShortageactioncodeClass(json);
  }
}

export interface Shortquantity {
  unitcode?: any;
}


export class ShortquantityClass implements Shortquantity {
  unitcode?: any;

  constructor(data: Partial<Shortquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Shortquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Shortquantity): ShortquantityClass {
    return new ShortquantityClass(json);
  }
}

export interface Signaturemethod {
  languageid?: any;
}


export class SignaturemethodClass implements Signaturemethod {
  languageid?: any;

  constructor(data: Partial<Signaturemethod> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Signaturemethod {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Signaturemethod): SignaturemethodClass {
    return new SignaturemethodClass(json);
  }
}

export interface Sizetypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class SizetypecodeClass implements Sizetypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Sizetypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Sizetypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Sizetypecode): SizetypecodeClass {
    return new SizetypecodeClass(json);
  }
}

export interface Sourcecurrencybaserate {
}


export class SourcecurrencybaserateClass implements Sourcecurrencybaserate {

  constructor(data: Partial<Sourcecurrencybaserate> = {}) {
  }

  toJSON(): Sourcecurrencybaserate {
    return {
    };
  }

  static fromJSON(json: Sourcecurrencybaserate): SourcecurrencybaserateClass {
    return new SourcecurrencybaserateClass(json);
  }
}

export interface Sourcecurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class SourcecurrencycodeClass implements Sourcecurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Sourcecurrencycode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Sourcecurrencycode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Sourcecurrencycode): SourcecurrencycodeClass {
    return new SourcecurrencycodeClass(json);
  }
}

export interface Specialinstructions {
  languageid?: any;
}


export class SpecialinstructionsClass implements Specialinstructions {
  languageid?: any;

  constructor(data: Partial<Specialinstructions> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Specialinstructions {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Specialinstructions): SpecialinstructionsClass {
    return new SpecialinstructionsClass(json);
  }
}

export interface Specialterms {
  languageid?: any;
}


export class SpecialtermsClass implements Specialterms {
  languageid?: any;

  constructor(data: Partial<Specialterms> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Specialterms {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Specialterms): SpecialtermsClass {
    return new SpecialtermsClass(json);
  }
}

export interface Splitconsignmentindicator {
}


export class SplitconsignmentindicatorClass implements Splitconsignmentindicator {

  constructor(data: Partial<Splitconsignmentindicator> = {}) {
  }

  toJSON(): Splitconsignmentindicator {
    return {
    };
  }

  static fromJSON(json: Splitconsignmentindicator): SplitconsignmentindicatorClass {
    return new SplitconsignmentindicatorClass(json);
  }
}

export interface Startdate {
}


export class StartdateClass implements Startdate {

  constructor(data: Partial<Startdate> = {}) {
  }

  toJSON(): Startdate {
    return {
    };
  }

  static fromJSON(json: Startdate): StartdateClass {
    return new StartdateClass(json);
  }
}

export interface Starttime {
}


export class StarttimeClass implements Starttime {

  constructor(data: Partial<Starttime> = {}) {
  }

  toJSON(): Starttime {
    return {
    };
  }

  static fromJSON(json: Starttime): StarttimeClass {
    return new StarttimeClass(json);
  }
}

export interface Statuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class StatuscodeClass implements Statuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Statuscode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Statuscode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Statuscode): StatuscodeClass {
    return new StatuscodeClass(json);
  }
}

export interface Statusreason {
  languageid?: any;
}


export class StatusreasonClass implements Statusreason {
  languageid?: any;

  constructor(data: Partial<Statusreason> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Statusreason {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Statusreason): StatusreasonClass {
    return new StatusreasonClass(json);
  }
}

export interface Statusreasoncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class StatusreasoncodeClass implements Statusreasoncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Statusreasoncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Statusreasoncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Statusreasoncode): StatusreasoncodeClass {
    return new StatusreasoncodeClass(json);
  }
}

export interface Streetname {
  languageid?: any;
}


export class StreetnameClass implements Streetname {
  languageid?: any;

  constructor(data: Partial<Streetname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Streetname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Streetname): StreetnameClass {
    return new StreetnameClass(json);
  }
}

export interface Substitutionstatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class SubstitutionstatuscodeClass implements Substitutionstatuscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Substitutionstatuscode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Substitutionstatuscode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Substitutionstatuscode): SubstitutionstatuscodeClass {
    return new SubstitutionstatuscodeClass(json);
  }
}

export interface Summarydescription {
  languageid?: any;
}


export class SummarydescriptionClass implements Summarydescription {
  languageid?: any;

  constructor(data: Partial<Summarydescription> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Summarydescription {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Summarydescription): SummarydescriptionClass {
    return new SummarydescriptionClass(json);
  }
}

export interface Supplierassignedaccountid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class SupplierassignedaccountidClass implements Supplierassignedaccountid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Supplierassignedaccountid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Supplierassignedaccountid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Supplierassignedaccountid): SupplierassignedaccountidClass {
    return new SupplierassignedaccountidClass(json);
  }
}

export interface Surchargepercent {
}


export class SurchargepercentClass implements Surchargepercent {

  constructor(data: Partial<Surchargepercent> = {}) {
  }

  toJSON(): Surchargepercent {
    return {
    };
  }

  static fromJSON(json: Surchargepercent): SurchargepercentClass {
    return new SurchargepercentClass(json);
  }
}

export interface Targetcurrencybaserate {
}


export class TargetcurrencybaserateClass implements Targetcurrencybaserate {

  constructor(data: Partial<Targetcurrencybaserate> = {}) {
  }

  toJSON(): Targetcurrencybaserate {
    return {
    };
  }

  static fromJSON(json: Targetcurrencybaserate): TargetcurrencybaserateClass {
    return new TargetcurrencybaserateClass(json);
  }
}

export interface Targetcurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TargetcurrencycodeClass implements Targetcurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Targetcurrencycode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Targetcurrencycode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Targetcurrencycode): TargetcurrencycodeClass {
    return new TargetcurrencycodeClass(json);
  }
}

export interface Tariffclasscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TariffclasscodeClass implements Tariffclasscode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Tariffclasscode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Tariffclasscode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Tariffclasscode): TariffclasscodeClass {
    return new TariffclasscodeClass(json);
  }
}

export interface Tariffcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TariffcodeClass implements Tariffcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Tariffcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Tariffcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Tariffcode): TariffcodeClass {
    return new TariffcodeClass(json);
  }
}

export interface Tariffdescription {
  languageid?: any;
}


export class TariffdescriptionClass implements Tariffdescription {
  languageid?: any;

  constructor(data: Partial<Tariffdescription> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Tariffdescription {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Tariffdescription): TariffdescriptionClass {
    return new TariffdescriptionClass(json);
  }
}

export interface Taxableamount {
  currencyid: any;
}


export class TaxableamountClass implements Taxableamount {
  currencyid: any;

  constructor(data: Partial<Taxableamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Taxableamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Taxableamount): TaxableamountClass {
    return new TaxableamountClass(json);
  }
}

export interface Taxamount {
  currencyid: any;
}


export class TaxamountClass implements Taxamount {
  currencyid: any;

  constructor(data: Partial<Taxamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Taxamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Taxamount): TaxamountClass {
    return new TaxamountClass(json);
  }
}

export interface Taxcurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TaxcurrencycodeClass implements Taxcurrencycode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Taxcurrencycode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Taxcurrencycode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Taxcurrencycode): TaxcurrencycodeClass {
    return new TaxcurrencycodeClass(json);
  }
}

export interface Taxevidenceindicator {
}


export class TaxevidenceindicatorClass implements Taxevidenceindicator {

  constructor(data: Partial<Taxevidenceindicator> = {}) {
  }

  toJSON(): Taxevidenceindicator {
    return {
    };
  }

  static fromJSON(json: Taxevidenceindicator): TaxevidenceindicatorClass {
    return new TaxevidenceindicatorClass(json);
  }
}

export interface Taxexclusiveamount {
  currencyid: any;
}


export class TaxexclusiveamountClass implements Taxexclusiveamount {
  currencyid: any;

  constructor(data: Partial<Taxexclusiveamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Taxexclusiveamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Taxexclusiveamount): TaxexclusiveamountClass {
    return new TaxexclusiveamountClass(json);
  }
}

export interface Taxexemptionreason {
  languageid?: any;
}


export class TaxexemptionreasonClass implements Taxexemptionreason {
  languageid?: any;

  constructor(data: Partial<Taxexemptionreason> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Taxexemptionreason {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Taxexemptionreason): TaxexemptionreasonClass {
    return new TaxexemptionreasonClass(json);
  }
}

export interface Taxexemptionreasoncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TaxexemptionreasoncodeClass implements Taxexemptionreasoncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Taxexemptionreasoncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Taxexemptionreasoncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Taxexemptionreasoncode): TaxexemptionreasoncodeClass {
    return new TaxexemptionreasoncodeClass(json);
  }
}

export interface Taxinclusiveamount {
  currencyid: any;
}


export class TaxinclusiveamountClass implements Taxinclusiveamount {
  currencyid: any;

  constructor(data: Partial<Taxinclusiveamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Taxinclusiveamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Taxinclusiveamount): TaxinclusiveamountClass {
    return new TaxinclusiveamountClass(json);
  }
}

export interface Taxlevelcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TaxlevelcodeClass implements Taxlevelcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Taxlevelcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Taxlevelcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Taxlevelcode): TaxlevelcodeClass {
    return new TaxlevelcodeClass(json);
  }
}

export interface Taxpointdate {
}


export class TaxpointdateClass implements Taxpointdate {

  constructor(data: Partial<Taxpointdate> = {}) {
  }

  toJSON(): Taxpointdate {
    return {
    };
  }

  static fromJSON(json: Taxpointdate): TaxpointdateClass {
    return new TaxpointdateClass(json);
  }
}

export interface Taxtypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TaxtypecodeClass implements Taxtypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Taxtypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Taxtypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Taxtypecode): TaxtypecodeClass {
    return new TaxtypecodeClass(json);
  }
}

export interface Technicalname {
  languageid?: any;
}


export class TechnicalnameClass implements Technicalname {
  languageid?: any;

  constructor(data: Partial<Technicalname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Technicalname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Technicalname): TechnicalnameClass {
    return new TechnicalnameClass(json);
  }
}

export interface Telefax {
  languageid?: any;
}


export class TelefaxClass implements Telefax {
  languageid?: any;

  constructor(data: Partial<Telefax> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Telefax {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Telefax): TelefaxClass {
    return new TelefaxClass(json);
  }
}

export interface Telephone {
  languageid?: any;
}


export class TelephoneClass implements Telephone {
  languageid?: any;

  constructor(data: Partial<Telephone> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Telephone {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Telephone): TelephoneClass {
    return new TelephoneClass(json);
  }
}

export interface Terms {
  languageid?: any;
}


export class TermsClass implements Terms {
  languageid?: any;

  constructor(data: Partial<Terms> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Terms {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Terms): TermsClass {
    return new TermsClass(json);
  }
}

export interface Text {
  languageid?: any;
}


export class TextClass implements Text {
  languageid?: any;

  constructor(data: Partial<Text> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Text {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Text): TextClass {
    return new TextClass(json);
  }
}

export interface Tierrange {
  languageid?: any;
}


export class TierrangeClass implements Tierrange {
  languageid?: any;

  constructor(data: Partial<Tierrange> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Tierrange {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Tierrange): TierrangeClass {
    return new TierrangeClass(json);
  }
}

export interface Tierratepercent {
}


export class TierratepercentClass implements Tierratepercent {

  constructor(data: Partial<Tierratepercent> = {}) {
  }

  toJSON(): Tierratepercent {
    return {
    };
  }

  static fromJSON(json: Tierratepercent): TierratepercentClass {
    return new TierratepercentClass(json);
  }
}

export interface Time {
}


export class TimeClass implements Time {

  constructor(data: Partial<Time> = {}) {
  }

  toJSON(): Time {
    return {
    };
  }

  static fromJSON(json: Time): TimeClass {
    return new TimeClass(json);
  }
}

export interface Timezoneoffset {
  languageid?: any;
}


export class TimezoneoffsetClass implements Timezoneoffset {
  languageid?: any;

  constructor(data: Partial<Timezoneoffset> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Timezoneoffset {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Timezoneoffset): TimezoneoffsetClass {
    return new TimezoneoffsetClass(json);
  }
}

export interface Timingcomplaint {
  languageid?: any;
}


export class TimingcomplaintClass implements Timingcomplaint {
  languageid?: any;

  constructor(data: Partial<Timingcomplaint> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Timingcomplaint {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Timingcomplaint): TimingcomplaintClass {
    return new TimingcomplaintClass(json);
  }
}

export interface Timingcomplaintcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TimingcomplaintcodeClass implements Timingcomplaintcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Timingcomplaintcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Timingcomplaintcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Timingcomplaintcode): TimingcomplaintcodeClass {
    return new TimingcomplaintcodeClass(json);
  }
}

export interface Title {
  languageid?: any;
}


export class TitleClass implements Title {
  languageid?: any;

  constructor(data: Partial<Title> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Title {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Title): TitleClass {
    return new TitleClass(json);
  }
}

export interface Toorderindicator {
}


export class ToorderindicatorClass implements Toorderindicator {

  constructor(data: Partial<Toorderindicator> = {}) {
  }

  toJSON(): Toorderindicator {
    return {
    };
  }

  static fromJSON(json: Toorderindicator): ToorderindicatorClass {
    return new ToorderindicatorClass(json);
  }
}

export interface Totalbalanceamount {
  currencyid: any;
}


export class TotalbalanceamountClass implements Totalbalanceamount {
  currencyid: any;

  constructor(data: Partial<Totalbalanceamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Totalbalanceamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Totalbalanceamount): TotalbalanceamountClass {
    return new TotalbalanceamountClass(json);
  }
}

export interface Totalcreditamount {
  currencyid: any;
}


export class TotalcreditamountClass implements Totalcreditamount {
  currencyid: any;

  constructor(data: Partial<Totalcreditamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Totalcreditamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Totalcreditamount): TotalcreditamountClass {
    return new TotalcreditamountClass(json);
  }
}

export interface Totaldebitamount {
  currencyid: any;
}


export class TotaldebitamountClass implements Totaldebitamount {
  currencyid: any;

  constructor(data: Partial<Totaldebitamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Totaldebitamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Totaldebitamount): TotaldebitamountClass {
    return new TotaldebitamountClass(json);
  }
}

export interface Totalgoodsitemquantity {
  unitcode?: any;
}


export class TotalgoodsitemquantityClass implements Totalgoodsitemquantity {
  unitcode?: any;

  constructor(data: Partial<Totalgoodsitemquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Totalgoodsitemquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Totalgoodsitemquantity): TotalgoodsitemquantityClass {
    return new TotalgoodsitemquantityClass(json);
  }
}

export interface Totalinvoiceamount {
  currencyid: any;
}


export class TotalinvoiceamountClass implements Totalinvoiceamount {
  currencyid: any;

  constructor(data: Partial<Totalinvoiceamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Totalinvoiceamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Totalinvoiceamount): TotalinvoiceamountClass {
    return new TotalinvoiceamountClass(json);
  }
}

export interface Totalpackagequantity {
  unitcode?: any;
}


export class TotalpackagequantityClass implements Totalpackagequantity {
  unitcode?: any;

  constructor(data: Partial<Totalpackagequantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Totalpackagequantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Totalpackagequantity): TotalpackagequantityClass {
    return new TotalpackagequantityClass(json);
  }
}

export interface Totalpackagesquantity {
  unitcode?: any;
}


export class TotalpackagesquantityClass implements Totalpackagesquantity {
  unitcode?: any;

  constructor(data: Partial<Totalpackagesquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Totalpackagesquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Totalpackagesquantity): TotalpackagesquantityClass {
    return new TotalpackagesquantityClass(json);
  }
}

export interface Totalpaymentamount {
  currencyid: any;
}


export class TotalpaymentamountClass implements Totalpaymentamount {
  currencyid: any;

  constructor(data: Partial<Totalpaymentamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Totalpaymentamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Totalpaymentamount): TotalpaymentamountClass {
    return new TotalpaymentamountClass(json);
  }
}

export interface Totaltaxamount {
  currencyid: any;
}


export class TotaltaxamountClass implements Totaltaxamount {
  currencyid: any;

  constructor(data: Partial<Totaltaxamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Totaltaxamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Totaltaxamount): TotaltaxamountClass {
    return new TotaltaxamountClass(json);
  }
}

export interface Totaltransporthandlingunitquantity {
  unitcode?: any;
}


export class TotaltransporthandlingunitquantityClass implements Totaltransporthandlingunitquantity {
  unitcode?: any;

  constructor(data: Partial<Totaltransporthandlingunitquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Totaltransporthandlingunitquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Totaltransporthandlingunitquantity): TotaltransporthandlingunitquantityClass {
    return new TotaltransporthandlingunitquantityClass(json);
  }
}

export interface Trackingid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class TrackingidClass implements Trackingid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Trackingid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Trackingid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Trackingid): TrackingidClass {
    return new TrackingidClass(json);
  }
}

export interface Tradingrestrictions {
  languageid?: any;
}


export class TradingrestrictionsClass implements Tradingrestrictions {
  languageid?: any;

  constructor(data: Partial<Tradingrestrictions> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Tradingrestrictions {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Tradingrestrictions): TradingrestrictionsClass {
    return new TradingrestrictionsClass(json);
  }
}

export interface Trainid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class TrainidClass implements Trainid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Trainid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Trainid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Trainid): TrainidClass {
    return new TrainidClass(json);
  }
}

export interface Transactioncurrencytaxamount {
  currencyid: any;
}


export class TransactioncurrencytaxamountClass implements Transactioncurrencytaxamount {
  currencyid: any;

  constructor(data: Partial<Transactioncurrencytaxamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Transactioncurrencytaxamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Transactioncurrencytaxamount): TransactioncurrencytaxamountClass {
    return new TransactioncurrencytaxamountClass(json);
  }
}

export interface Transitdirectioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransitdirectioncodeClass implements Transitdirectioncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transitdirectioncode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transitdirectioncode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transitdirectioncode): TransitdirectioncodeClass {
    return new TransitdirectioncodeClass(json);
  }
}

export interface Transportauthorizationcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransportauthorizationcodeClass implements Transportauthorizationcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transportauthorizationcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transportauthorizationcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transportauthorizationcode): TransportauthorizationcodeClass {
    return new TransportauthorizationcodeClass(json);
  }
}

export interface Transportemergencycardcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransportemergencycardcodeClass implements Transportemergencycardcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transportemergencycardcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transportemergencycardcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transportemergencycardcode): TransportemergencycardcodeClass {
    return new TransportemergencycardcodeClass(json);
  }
}

export interface Transportequipmenttypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransportequipmenttypecodeClass implements Transportequipmenttypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transportequipmenttypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transportequipmenttypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transportequipmenttypecode): TransportequipmenttypecodeClass {
    return new TransportequipmenttypecodeClass(json);
  }
}

export interface Transporteventtypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransporteventtypecodeClass implements Transporteventtypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transporteventtypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transporteventtypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transporteventtypecode): TransporteventtypecodeClass {
    return new TransporteventtypecodeClass(json);
  }
}

export interface Transporthandlingunitquantity {
  unitcode?: any;
}


export class TransporthandlingunitquantityClass implements Transporthandlingunitquantity {
  unitcode?: any;

  constructor(data: Partial<Transporthandlingunitquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Transporthandlingunitquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Transporthandlingunitquantity): TransporthandlingunitquantityClass {
    return new TransporthandlingunitquantityClass(json);
  }
}

export interface Transporthandlingunittypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransporthandlingunittypecodeClass implements Transporthandlingunittypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transporthandlingunittypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transporthandlingunittypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transporthandlingunittypecode): TransporthandlingunittypecodeClass {
    return new TransporthandlingunittypecodeClass(json);
  }
}

export interface Transportmeanstypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransportmeanstypecodeClass implements Transportmeanstypecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transportmeanstypecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transportmeanstypecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transportmeanstypecode): TransportmeanstypecodeClass {
    return new TransportmeanstypecodeClass(json);
  }
}

export interface Transportmodecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransportmodecodeClass implements Transportmodecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transportmodecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transportmodecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transportmodecode): TransportmodecodeClass {
    return new TransportmodecodeClass(json);
  }
}

export interface Transportservicecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class TransportservicecodeClass implements Transportservicecode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Transportservicecode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Transportservicecode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Transportservicecode): TransportservicecodeClass {
    return new TransportservicecodeClass(json);
  }
}

export interface Ublversionid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class UblversionidClass implements Ublversionid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Ublversionid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Ublversionid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Ublversionid): UblversionidClass {
    return new UblversionidClass(json);
  }
}

export interface Undgcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;
}


export class UndgcodeClass implements Undgcode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Undgcode> = {}) {
    this.listid = data.listid;
    this.listagencyid = data.listagencyid;
    this.listagencyname = data.listagencyname;
    this.listname = data.listname;
    this.listversionid = data.listversionid;
    this.name = data.name;
    this.languageid = data.languageid;
    this.listuri = data.listuri;
    this.listschemeuri = data.listschemeuri;
  }

  toJSON(): Undgcode {
    return {
      listid: this.listid,
      listagencyid: this.listagencyid,
      listagencyname: this.listagencyname,
      listname: this.listname,
      listversionid: this.listversionid,
      name: this.name,
      languageid: this.languageid,
      listuri: this.listuri,
      listschemeuri: this.listschemeuri,
    };
  }

  static fromJSON(json: Undgcode): UndgcodeClass {
    return new UndgcodeClass(json);
  }
}

export interface Unit {
  languageid?: any;
}


export class UnitClass implements Unit {
  languageid?: any;

  constructor(data: Partial<Unit> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Unit {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Unit): UnitClass {
    return new UnitClass(json);
  }
}

export interface Unitquantity {
  unitcode?: any;
}


export class UnitquantityClass implements Unitquantity {
  unitcode?: any;

  constructor(data: Partial<Unitquantity> = {}) {
    this.unitcode = data.unitcode;
  }

  toJSON(): Unitquantity {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Unitquantity): UnitquantityClass {
    return new UnitquantityClass(json);
  }
}

export interface Upperorangehazardplacardid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class UpperorangehazardplacardidClass implements Upperorangehazardplacardid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Upperorangehazardplacardid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Upperorangehazardplacardid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Upperorangehazardplacardid): UpperorangehazardplacardidClass {
    return new UpperorangehazardplacardidClass(json);
  }
}

export interface Uri {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class UriClass implements Uri {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Uri> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Uri {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Uri): UriClass {
    return new UriClass(json);
  }
}

export interface Uuid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class UuidClass implements Uuid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Uuid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Uuid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Uuid): UuidClass {
    return new UuidClass(json);
  }
}

export interface Validationdate {
}


export class ValidationdateClass implements Validationdate {

  constructor(data: Partial<Validationdate> = {}) {
  }

  toJSON(): Validationdate {
    return {
    };
  }

  static fromJSON(json: Validationdate): ValidationdateClass {
    return new ValidationdateClass(json);
  }
}

export interface Validationtime {
}


export class ValidationtimeClass implements Validationtime {

  constructor(data: Partial<Validationtime> = {}) {
  }

  toJSON(): Validationtime {
    return {
    };
  }

  static fromJSON(json: Validationtime): ValidationtimeClass {
    return new ValidationtimeClass(json);
  }
}

export interface Validatorid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ValidatoridClass implements Validatorid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Validatorid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Validatorid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Validatorid): ValidatoridClass {
    return new ValidatoridClass(json);
  }
}

export interface Validitystartdate {
}


export class ValiditystartdateClass implements Validitystartdate {

  constructor(data: Partial<Validitystartdate> = {}) {
  }

  toJSON(): Validitystartdate {
    return {
    };
  }

  static fromJSON(json: Validitystartdate): ValiditystartdateClass {
    return new ValiditystartdateClass(json);
  }
}

export interface Value {
  languageid?: any;
}


export class ValueClass implements Value {
  languageid?: any;

  constructor(data: Partial<Value> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Value {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Value): ValueClass {
    return new ValueClass(json);
  }
}

export interface Valueamount {
  currencyid: any;
}


export class ValueamountClass implements Valueamount {
  currencyid: any;

  constructor(data: Partial<Valueamount> = {}) {
    this.currencyid = data.currencyid ?? undefined;
  }

  toJSON(): Valueamount {
    return {
      currencyid: this.currencyid,
    };
  }

  static fromJSON(json: Valueamount): ValueamountClass {
    return new ValueamountClass(json);
  }
}

export interface Versionid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class VersionidClass implements Versionid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Versionid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Versionid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Versionid): VersionidClass {
    return new VersionidClass(json);
  }
}

export interface Vesselid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class VesselidClass implements Vesselid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Vesselid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Vesselid {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Vesselid): VesselidClass {
    return new VesselidClass(json);
  }
}

export interface Vesselname {
  languageid?: any;
}


export class VesselnameClass implements Vesselname {
  languageid?: any;

  constructor(data: Partial<Vesselname> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Vesselname {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Vesselname): VesselnameClass {
    return new VesselnameClass(json);
  }
}

export interface Volumemeasure {
  unitcode: any;
}


export class VolumemeasureClass implements Volumemeasure {
  unitcode: any;

  constructor(data: Partial<Volumemeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Volumemeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Volumemeasure): VolumemeasureClass {
    return new VolumemeasureClass(json);
  }
}

export interface Warrantyinformation {
  languageid?: any;
}


export class WarrantyinformationClass implements Warrantyinformation {
  languageid?: any;

  constructor(data: Partial<Warrantyinformation> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Warrantyinformation {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Warrantyinformation): WarrantyinformationClass {
    return new WarrantyinformationClass(json);
  }
}

export interface Websiteuri {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class WebsiteuriClass implements Websiteuri {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Websiteuri> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Websiteuri {
    return {
      schemeid: this.schemeid,
      schemename: this.schemename,
      schemeagencyid: this.schemeagencyid,
      schemeagencyname: this.schemeagencyname,
      schemeversionid: this.schemeversionid,
      schemedatauri: this.schemedatauri,
      schemeuri: this.schemeuri,
    };
  }

  static fromJSON(json: Websiteuri): WebsiteuriClass {
    return new WebsiteuriClass(json);
  }
}

export interface Weightmeasure {
  unitcode: any;
}


export class WeightmeasureClass implements Weightmeasure {
  unitcode: any;

  constructor(data: Partial<Weightmeasure> = {}) {
    this.unitcode = data.unitcode ?? undefined;
  }

  toJSON(): Weightmeasure {
    return {
      unitcode: this.unitcode,
    };
  }

  static fromJSON(json: Weightmeasure): WeightmeasureClass {
    return new WeightmeasureClass(json);
  }
}

export interface Xpath {
  languageid?: any;
}


export class XpathClass implements Xpath {
  languageid?: any;

  constructor(data: Partial<Xpath> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Xpath {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Xpath): XpathClass {
    return new XpathClass(json);
  }
}

export interface Zone {
  languageid?: any;
}


export class ZoneClass implements Zone {
  languageid?: any;

  constructor(data: Partial<Zone> = {}) {
    this.languageid = data.languageid;
  }

  toJSON(): Zone {
    return {
      languageid: this.languageid,
    };
  }

  static fromJSON(json: Zone): ZoneClass {
    return new ZoneClass(json);
  }
}
