// Auto-generated from UBL-UnqualifiedDataTypes-2.1.xsd
// Namespace: urn:oasis:names:specification:ubl:schema:xsd:UnqualifiedDataTypes-2

export interface Amounttype {
  currencyid: string;
  currencycodelistversionid?: string;
}


export class AmounttypeClass implements Amounttype {
  currencyid: string;
  currencycodelistversionid?: string;

  constructor(data: Partial<Amounttype> = {}) {
    this.currencyid = data.currencyid ?? "";
    this.currencycodelistversionid = data.currencycodelistversionid;
  }

  toJSON(): Amounttype {
    return {
      currencyid: this.currencyid,
      currencycodelistversionid: this.currencycodelistversionid,
    };
  }

  static fromJSON(json: Amounttype): AmounttypeClass {
    return new AmounttypeClass(json);
  }
}

export interface Binaryobjecttype {
  format?: string;
  mimecode: string;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;
}


export class BinaryobjecttypeClass implements Binaryobjecttype {
  format?: string;
  mimecode: string;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Binaryobjecttype> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? "";
    this.encodingcode = data.encodingcode;
    this.charactersetcode = data.charactersetcode;
    this.uri = data.uri;
    this.filename = data.filename;
  }

  toJSON(): Binaryobjecttype {
    return {
      format: this.format,
      mimecode: this.mimecode,
      encodingcode: this.encodingcode,
      charactersetcode: this.charactersetcode,
      uri: this.uri,
      filename: this.filename,
    };
  }

  static fromJSON(json: Binaryobjecttype): BinaryobjecttypeClass {
    return new BinaryobjecttypeClass(json);
  }
}

export interface Graphictype {
  format?: string;
  mimecode: string;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;
}


export class GraphictypeClass implements Graphictype {
  format?: string;
  mimecode: string;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Graphictype> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? "";
    this.encodingcode = data.encodingcode;
    this.charactersetcode = data.charactersetcode;
    this.uri = data.uri;
    this.filename = data.filename;
  }

  toJSON(): Graphictype {
    return {
      format: this.format,
      mimecode: this.mimecode,
      encodingcode: this.encodingcode,
      charactersetcode: this.charactersetcode,
      uri: this.uri,
      filename: this.filename,
    };
  }

  static fromJSON(json: Graphictype): GraphictypeClass {
    return new GraphictypeClass(json);
  }
}

export interface Picturetype {
  format?: string;
  mimecode: string;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;
}


export class PicturetypeClass implements Picturetype {
  format?: string;
  mimecode: string;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Picturetype> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? "";
    this.encodingcode = data.encodingcode;
    this.charactersetcode = data.charactersetcode;
    this.uri = data.uri;
    this.filename = data.filename;
  }

  toJSON(): Picturetype {
    return {
      format: this.format,
      mimecode: this.mimecode,
      encodingcode: this.encodingcode,
      charactersetcode: this.charactersetcode,
      uri: this.uri,
      filename: this.filename,
    };
  }

  static fromJSON(json: Picturetype): PicturetypeClass {
    return new PicturetypeClass(json);
  }
}

export interface Soundtype {
  format?: string;
  mimecode: string;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;
}


export class SoundtypeClass implements Soundtype {
  format?: string;
  mimecode: string;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Soundtype> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? "";
    this.encodingcode = data.encodingcode;
    this.charactersetcode = data.charactersetcode;
    this.uri = data.uri;
    this.filename = data.filename;
  }

  toJSON(): Soundtype {
    return {
      format: this.format,
      mimecode: this.mimecode,
      encodingcode: this.encodingcode,
      charactersetcode: this.charactersetcode,
      uri: this.uri,
      filename: this.filename,
    };
  }

  static fromJSON(json: Soundtype): SoundtypeClass {
    return new SoundtypeClass(json);
  }
}

export interface Videotype {
  format?: string;
  mimecode: string;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;
}


export class VideotypeClass implements Videotype {
  format?: string;
  mimecode: string;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Videotype> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? "";
    this.encodingcode = data.encodingcode;
    this.charactersetcode = data.charactersetcode;
    this.uri = data.uri;
    this.filename = data.filename;
  }

  toJSON(): Videotype {
    return {
      format: this.format,
      mimecode: this.mimecode,
      encodingcode: this.encodingcode,
      charactersetcode: this.charactersetcode,
      uri: this.uri,
      filename: this.filename,
    };
  }

  static fromJSON(json: Videotype): VideotypeClass {
    return new VideotypeClass(json);
  }
}

export interface Codetype {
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


export class CodetypeClass implements Codetype {
  listid?: string;
  listagencyid?: string;
  listagencyname?: string;
  listname?: string;
  listversionid?: string;
  name?: string;
  languageid?: any;
  listuri?: string;
  listschemeuri?: string;

  constructor(data: Partial<Codetype> = {}) {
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

  toJSON(): Codetype {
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

  static fromJSON(json: Codetype): CodetypeClass {
    return new CodetypeClass(json);
  }
}

export interface Datetimetype {
}


export class DatetimetypeClass implements Datetimetype {

  constructor(data: Partial<Datetimetype> = {}) {
  }

  toJSON(): Datetimetype {
    return {
    };
  }

  static fromJSON(json: Datetimetype): DatetimetypeClass {
    return new DatetimetypeClass(json);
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

export interface Identifiertype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;
}


export class IdentifiertypeClass implements Identifiertype {
  schemeid?: string;
  schemename?: string;
  schemeagencyid?: string;
  schemeagencyname?: string;
  schemeversionid?: string;
  schemedatauri?: string;
  schemeuri?: string;

  constructor(data: Partial<Identifiertype> = {}) {
    this.schemeid = data.schemeid;
    this.schemename = data.schemename;
    this.schemeagencyid = data.schemeagencyid;
    this.schemeagencyname = data.schemeagencyname;
    this.schemeversionid = data.schemeversionid;
    this.schemedatauri = data.schemedatauri;
    this.schemeuri = data.schemeuri;
  }

  toJSON(): Identifiertype {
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

  static fromJSON(json: Identifiertype): IdentifiertypeClass {
    return new IdentifiertypeClass(json);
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

export interface Measuretype {
  unitcode: string;
  unitcodelistversionid?: string;
}


export class MeasuretypeClass implements Measuretype {
  unitcode: string;
  unitcodelistversionid?: string;

  constructor(data: Partial<Measuretype> = {}) {
    this.unitcode = data.unitcode ?? "";
    this.unitcodelistversionid = data.unitcodelistversionid;
  }

  toJSON(): Measuretype {
    return {
      unitcode: this.unitcode,
      unitcodelistversionid: this.unitcodelistversionid,
    };
  }

  static fromJSON(json: Measuretype): MeasuretypeClass {
    return new MeasuretypeClass(json);
  }
}

export interface Numerictype {
  format?: string;
}


export class NumerictypeClass implements Numerictype {
  format?: string;

  constructor(data: Partial<Numerictype> = {}) {
    this.format = data.format;
  }

  toJSON(): Numerictype {
    return {
      format: this.format,
    };
  }

  static fromJSON(json: Numerictype): NumerictypeClass {
    return new NumerictypeClass(json);
  }
}

export interface Valuetype {
  format?: string;
}


export class ValuetypeClass implements Valuetype {
  format?: string;

  constructor(data: Partial<Valuetype> = {}) {
    this.format = data.format;
  }

  toJSON(): Valuetype {
    return {
      format: this.format,
    };
  }

  static fromJSON(json: Valuetype): ValuetypeClass {
    return new ValuetypeClass(json);
  }
}

export interface Percenttype {
  format?: string;
}


export class PercenttypeClass implements Percenttype {
  format?: string;

  constructor(data: Partial<Percenttype> = {}) {
    this.format = data.format;
  }

  toJSON(): Percenttype {
    return {
      format: this.format,
    };
  }

  static fromJSON(json: Percenttype): PercenttypeClass {
    return new PercenttypeClass(json);
  }
}

export interface Ratetype {
  format?: string;
}


export class RatetypeClass implements Ratetype {
  format?: string;

  constructor(data: Partial<Ratetype> = {}) {
    this.format = data.format;
  }

  toJSON(): Ratetype {
    return {
      format: this.format,
    };
  }

  static fromJSON(json: Ratetype): RatetypeClass {
    return new RatetypeClass(json);
  }
}

export interface Quantitytype {
  unitcode?: string;
  unitcodelistid?: string;
  unitcodelistagencyid?: string;
  unitcodelistagencyname?: string;
}


export class QuantitytypeClass implements Quantitytype {
  unitcode?: string;
  unitcodelistid?: string;
  unitcodelistagencyid?: string;
  unitcodelistagencyname?: string;

  constructor(data: Partial<Quantitytype> = {}) {
    this.unitcode = data.unitcode;
    this.unitcodelistid = data.unitcodelistid;
    this.unitcodelistagencyid = data.unitcodelistagencyid;
    this.unitcodelistagencyname = data.unitcodelistagencyname;
  }

  toJSON(): Quantitytype {
    return {
      unitcode: this.unitcode,
      unitcodelistid: this.unitcodelistid,
      unitcodelistagencyid: this.unitcodelistagencyid,
      unitcodelistagencyname: this.unitcodelistagencyname,
    };
  }

  static fromJSON(json: Quantitytype): QuantitytypeClass {
    return new QuantitytypeClass(json);
  }
}

export interface Texttype {
  languageid?: any;
  languagelocaleid?: string;
}


export class TexttypeClass implements Texttype {
  languageid?: any;
  languagelocaleid?: string;

  constructor(data: Partial<Texttype> = {}) {
    this.languageid = data.languageid;
    this.languagelocaleid = data.languagelocaleid;
  }

  toJSON(): Texttype {
    return {
      languageid: this.languageid,
      languagelocaleid: this.languagelocaleid,
    };
  }

  static fromJSON(json: Texttype): TexttypeClass {
    return new TexttypeClass(json);
  }
}

export interface Nametype {
  languageid?: any;
  languagelocaleid?: string;
}


export class NametypeClass implements Nametype {
  languageid?: any;
  languagelocaleid?: string;

  constructor(data: Partial<Nametype> = {}) {
    this.languageid = data.languageid;
    this.languagelocaleid = data.languagelocaleid;
  }

  toJSON(): Nametype {
    return {
      languageid: this.languageid,
      languagelocaleid: this.languagelocaleid,
    };
  }

  static fromJSON(json: Nametype): NametypeClass {
    return new NametypeClass(json);
  }
}
