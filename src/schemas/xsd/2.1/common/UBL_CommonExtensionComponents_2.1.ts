// Auto-generated from UBL-CommonExtensionComponents-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2

import { Idtype, Nametype } from "./UBL_CommonBasicComponents_2.1";

/**
 * A container for all extensions present in the document.
 */
export interface Ublextensionstype {
  ublextension: Ublextensiontype[];
}


export class UblextensionstypeClass implements Ublextensionstype {
  ublextension: Ublextensiontype[];

  constructor(data: Partial<Ublextensionstype> = {}) {
    this.ublextension = data.ublextension ?? [];
  }

  toJSON(): Ublextensionstype {
    return {
      ublextension: this.ublextension,
    };
  }

  static fromJSON(json: Ublextensionstype): UblextensionstypeClass {
    return new UblextensionstypeClass(json);
  }
}

/**
 * A single extension for private use.
 */
export interface Ublextensiontype {
  id?: Idtype;
  name?: Nametype;
  extensionagencyid?: Extensionagencyidtype;
  extensionagencyname?: Extensionagencynametype;
  extensionversionid?: Extensionversionidtype;
  extensionagencyuri?: Extensionagencyuritype;
  extensionuri?: Extensionuritype;
  extensionreasoncode?: Extensionreasoncodetype;
  extensionreason?: Extensionreasontype;
  extensioncontent: Extensioncontenttype;
}


export class UblextensiontypeClass implements Ublextensiontype {
  id?: Idtype;
  name?: Nametype;
  extensionagencyid?: Extensionagencyidtype;
  extensionagencyname?: Extensionagencynametype;
  extensionversionid?: Extensionversionidtype;
  extensionagencyuri?: Extensionagencyuritype;
  extensionuri?: Extensionuritype;
  extensionreasoncode?: Extensionreasoncodetype;
  extensionreason?: Extensionreasontype;
  extensioncontent: Extensioncontenttype;

  constructor(data: Partial<Ublextensiontype> = {}) {
    this.id = data.id;
    this.name = data.name;
    this.extensionagencyid = data.extensionagencyid;
    this.extensionagencyname = data.extensionagencyname;
    this.extensionversionid = data.extensionversionid;
    this.extensionagencyuri = data.extensionagencyuri;
    this.extensionuri = data.extensionuri;
    this.extensionreasoncode = data.extensionreasoncode;
    this.extensionreason = data.extensionreason;
    this.extensioncontent = data.extensioncontent ?? {} as Extensioncontenttype;
  }

  toJSON(): Ublextensiontype {
    return {
      id: this.id,
      name: this.name,
      extensionagencyid: this.extensionagencyid,
      extensionagencyname: this.extensionagencyname,
      extensionversionid: this.extensionversionid,
      extensionagencyuri: this.extensionagencyuri,
      extensionuri: this.extensionuri,
      extensionreasoncode: this.extensionreasoncode,
      extensionreason: this.extensionreason,
      extensioncontent: this.extensioncontent,
    };
  }

  static fromJSON(json: Ublextensiontype): UblextensiontypeClass {
    return new UblextensiontypeClass(json);
  }
}

export interface Extensionagencyidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ExtensionagencyidtypeClass implements Extensionagencyidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Extensionagencyidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Extensionagencyidtype {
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

  static fromJSON(json: Extensionagencyidtype): ExtensionagencyidtypeClass {
    return new ExtensionagencyidtypeClass(json);
  }
}

export interface Extensionagencynametype {
  languageid?: any;
  languagelocaleid?: string;
}


export class ExtensionagencynametypeClass implements Extensionagencynametype {
  languageid?: any;
  languagelocaleid?: string;

  constructor(data: Partial<Extensionagencynametype> = {}) {
    this.languageid = data.languageid;
    this.languagelocaleid = data.languagelocaleid;
  }

  toJSON(): Extensionagencynametype {
    return {
      languageid: this.languageid,
      languagelocaleid: this.languagelocaleid,
    };
  }

  static fromJSON(json: Extensionagencynametype): ExtensionagencynametypeClass {
    return new ExtensionagencynametypeClass(json);
  }
}

export interface Extensionagencyuritype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ExtensionagencyuritypeClass implements Extensionagencyuritype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Extensionagencyuritype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Extensionagencyuritype {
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

  static fromJSON(json: Extensionagencyuritype): ExtensionagencyuritypeClass {
    return new ExtensionagencyuritypeClass(json);
  }
}

export interface Extensionreasontype {
  languageid?: any;
  languagelocaleid?: string;
}


export class ExtensionreasontypeClass implements Extensionreasontype {
  languageid?: any;
  languagelocaleid?: string;

  constructor(data: Partial<Extensionreasontype> = {}) {
    this.languageid = data.languageid;
    this.languagelocaleid = data.languagelocaleid;
  }

  toJSON(): Extensionreasontype {
    return {
      languageid: this.languageid,
      languagelocaleid: this.languagelocaleid,
    };
  }

  static fromJSON(json: Extensionreasontype): ExtensionreasontypeClass {
    return new ExtensionreasontypeClass(json);
  }
}

export interface Extensionreasoncodetype {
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


export class ExtensionreasoncodetypeClass implements Extensionreasoncodetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Extensionreasoncodetype> = {}) {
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

  toJSON(): Extensionreasoncodetype {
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

  static fromJSON(json: Extensionreasoncodetype): ExtensionreasoncodetypeClass {
    return new ExtensionreasoncodetypeClass(json);
  }
}

export interface Extensionuritype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ExtensionuritypeClass implements Extensionuritype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Extensionuritype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Extensionuritype {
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

  static fromJSON(json: Extensionuritype): ExtensionuritypeClass {
    return new ExtensionuritypeClass(json);
  }
}

export interface Extensionversionidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ExtensionversionidtypeClass implements Extensionversionidtype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Extensionversionidtype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Extensionversionidtype {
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

  static fromJSON(json: Extensionversionidtype): ExtensionversionidtypeClass {
    return new ExtensionversionidtypeClass(json);
  }
}

export interface Extensioncontenttype {
}


export class ExtensioncontenttypeClass implements Extensioncontenttype {

  constructor(data: Partial<Extensioncontenttype> = {}) {
  }

  toJSON(): Extensioncontenttype {
    return {
    };
  }

  static fromJSON(json: Extensioncontenttype): ExtensioncontenttypeClass {
    return new ExtensioncontenttypeClass(json);
  }
}

/**
 * A container for all extensions present in the document.
 */
export interface Ublextensions {
  ublextension: Ublextensiontype[];
}


export class UblextensionsClass implements Ublextensions {
  ublextension: Ublextensiontype[];

  constructor(data: Partial<Ublextensions> = {}) {
    this.ublextension = data.ublextension ?? [];
  }

  toJSON(): Ublextensions {
    return {
      ublextension: this.ublextension,
    };
  }

  static fromJSON(json: Ublextensions): UblextensionsClass {
    return new UblextensionsClass(json);
  }
}

/**
 * A single extension for private use.
 */
export interface Ublextension {
  id?: Idtype;
  name?: Nametype;
  extensionagencyid?: Extensionagencyidtype;
  extensionagencyname?: Extensionagencynametype;
  extensionversionid?: Extensionversionidtype;
  extensionagencyuri?: Extensionagencyuritype;
  extensionuri?: Extensionuritype;
  extensionreasoncode?: Extensionreasoncodetype;
  extensionreason?: Extensionreasontype;
  extensioncontent: Extensioncontenttype;
}


export class UblextensionClass implements Ublextension {
  id?: Idtype;
  name?: Nametype;
  extensionagencyid?: Extensionagencyidtype;
  extensionagencyname?: Extensionagencynametype;
  extensionversionid?: Extensionversionidtype;
  extensionagencyuri?: Extensionagencyuritype;
  extensionuri?: Extensionuritype;
  extensionreasoncode?: Extensionreasoncodetype;
  extensionreason?: Extensionreasontype;
  extensioncontent: Extensioncontenttype;

  constructor(data: Partial<Ublextension> = {}) {
    this.id = data.id;
    this.name = data.name;
    this.extensionagencyid = data.extensionagencyid;
    this.extensionagencyname = data.extensionagencyname;
    this.extensionversionid = data.extensionversionid;
    this.extensionagencyuri = data.extensionagencyuri;
    this.extensionuri = data.extensionuri;
    this.extensionreasoncode = data.extensionreasoncode;
    this.extensionreason = data.extensionreason;
    this.extensioncontent = data.extensioncontent ?? {} as Extensioncontenttype;
  }

  toJSON(): Ublextension {
    return {
      id: this.id,
      name: this.name,
      extensionagencyid: this.extensionagencyid,
      extensionagencyname: this.extensionagencyname,
      extensionversionid: this.extensionversionid,
      extensionagencyuri: this.extensionagencyuri,
      extensionuri: this.extensionuri,
      extensionreasoncode: this.extensionreasoncode,
      extensionreason: this.extensionreason,
      extensioncontent: this.extensioncontent,
    };
  }

  static fromJSON(json: Ublextension): UblextensionClass {
    return new UblextensionClass(json);
  }
}

export interface Extensionagencyid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ExtensionagencyidClass implements Extensionagencyid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Extensionagencyid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Extensionagencyid {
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

  static fromJSON(json: Extensionagencyid): ExtensionagencyidClass {
    return new ExtensionagencyidClass(json);
  }
}

export interface Extensionagencyname {
  languageid?: any;
  languagelocaleid?: string;
}


export class ExtensionagencynameClass implements Extensionagencyname {
  languageid?: any;
  languagelocaleid?: string;

  constructor(data: Partial<Extensionagencyname> = {}) {
    this.languageid = data.languageid;
    this.languagelocaleid = data.languagelocaleid;
  }

  toJSON(): Extensionagencyname {
    return {
      languageid: this.languageid,
      languagelocaleid: this.languagelocaleid,
    };
  }

  static fromJSON(json: Extensionagencyname): ExtensionagencynameClass {
    return new ExtensionagencynameClass(json);
  }
}

export interface Extensionagencyuri {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ExtensionagencyuriClass implements Extensionagencyuri {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Extensionagencyuri> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Extensionagencyuri {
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

  static fromJSON(json: Extensionagencyuri): ExtensionagencyuriClass {
    return new ExtensionagencyuriClass(json);
  }
}

export interface Extensioncontent {
}


export class ExtensioncontentClass implements Extensioncontent {

  constructor(data: Partial<Extensioncontent> = {}) {
  }

  toJSON(): Extensioncontent {
    return {
    };
  }

  static fromJSON(json: Extensioncontent): ExtensioncontentClass {
    return new ExtensioncontentClass(json);
  }
}

export interface Extensionreason {
  languageid?: any;
  languagelocaleid?: string;
}


export class ExtensionreasonClass implements Extensionreason {
  languageid?: any;
  languagelocaleid?: string;

  constructor(data: Partial<Extensionreason> = {}) {
    this.languageid = data.languageid;
    this.languagelocaleid = data.languagelocaleid;
  }

  toJSON(): Extensionreason {
    return {
      languageid: this.languageid,
      languagelocaleid: this.languagelocaleid,
    };
  }

  static fromJSON(json: Extensionreason): ExtensionreasonClass {
    return new ExtensionreasonClass(json);
  }
}

export interface Extensionreasoncode {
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


export class ExtensionreasoncodeClass implements Extensionreasoncode {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Extensionreasoncode> = {}) {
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

  toJSON(): Extensionreasoncode {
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

  static fromJSON(json: Extensionreasoncode): ExtensionreasoncodeClass {
    return new ExtensionreasoncodeClass(json);
  }
}

export interface Extensionuri {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ExtensionuriClass implements Extensionuri {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Extensionuri> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Extensionuri {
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

  static fromJSON(json: Extensionuri): ExtensionuriClass {
    return new ExtensionuriClass(json);
  }
}

export interface Extensionversionid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class ExtensionversionidClass implements Extensionversionid {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Extensionversionid> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Extensionversionid {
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

  static fromJSON(json: Extensionversionid): ExtensionversionidClass {
    return new ExtensionversionidClass(json);
  }
}
