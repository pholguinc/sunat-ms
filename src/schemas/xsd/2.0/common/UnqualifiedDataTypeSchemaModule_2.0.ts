// Auto-generated from UnqualifiedDataTypeSchemaModule-2.0.xsd
// Namespace: urn:un:unece:uncefact:data:specification:UnqualifiedDataTypesSchemaModule:2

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

export interface Binaryobjecttype {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;
}


export class BinaryobjecttypeClass implements Binaryobjecttype {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  charactersetcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Binaryobjecttype> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? undefined;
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
  mimecode: any;
  encodingcode?: string;
  uri?: string;
  filename?: string;
}


export class GraphictypeClass implements Graphictype {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Graphictype> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? undefined;
    this.encodingcode = data.encodingcode;
    this.uri = data.uri;
    this.filename = data.filename;
  }

  toJSON(): Graphictype {
    return {
      format: this.format,
      mimecode: this.mimecode,
      encodingcode: this.encodingcode,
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
  mimecode: any;
  encodingcode?: string;
  uri?: string;
  filename?: string;
}


export class PicturetypeClass implements Picturetype {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Picturetype> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? undefined;
    this.encodingcode = data.encodingcode;
    this.uri = data.uri;
    this.filename = data.filename;
  }

  toJSON(): Picturetype {
    return {
      format: this.format,
      mimecode: this.mimecode,
      encodingcode: this.encodingcode,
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
  mimecode: any;
  encodingcode?: string;
  uri?: string;
  filename?: string;
}


export class SoundtypeClass implements Soundtype {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Soundtype> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? undefined;
    this.encodingcode = data.encodingcode;
    this.uri = data.uri;
    this.filename = data.filename;
  }

  toJSON(): Soundtype {
    return {
      format: this.format,
      mimecode: this.mimecode,
      encodingcode: this.encodingcode,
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
  mimecode: any;
  encodingcode?: string;
  uri?: string;
  filename?: string;
}


export class VideotypeClass implements Videotype {
  format?: string;
  mimecode: any;
  encodingcode?: string;
  uri?: string;
  filename?: string;

  constructor(data: Partial<Videotype> = {}) {
    this.format = data.format;
    this.mimecode = data.mimecode ?? undefined;
    this.encodingcode = data.encodingcode;
    this.uri = data.uri;
    this.filename = data.filename;
  }

  toJSON(): Videotype {
    return {
      format: this.format,
      mimecode: this.mimecode,
      encodingcode: this.encodingcode,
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
  value: Date;
}


export class DatetimetypeClass implements Datetimetype {
  value: Date;

  constructor(data: Partial<Datetimetype> = {}) {
    this.value = data.value ?? new Date();
  }

  toJSON(): Datetimetype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Datetimetype): DatetimetypeClass {
    return new DatetimetypeClass(json);
  }
}

export interface Datetype {
  value: Date;
}


export class DatetypeClass implements Datetype {
  value: Date;

  constructor(data: Partial<Datetype> = {}) {
    this.value = data.value ?? new Date();
  }

  toJSON(): Datetype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Datetype): DatetypeClass {
    return new DatetypeClass(json);
  }
}

export interface Timetype {
  value: Date;
}


export class TimetypeClass implements Timetype {
  value: Date;

  constructor(data: Partial<Timetype> = {}) {
    this.value = data.value ?? new Date();
  }

  toJSON(): Timetype {
    return {
      value: this.value,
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
  value: boolean;
}


export class IndicatortypeClass implements Indicatortype {
  value: boolean;

  constructor(data: Partial<Indicatortype> = {}) {
    this.value = data.value ?? false;
  }

  toJSON(): Indicatortype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Indicatortype): IndicatortypeClass {
    return new IndicatortypeClass(json);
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

export interface Numerictype {
  value: number;
}


export class NumerictypeClass implements Numerictype {
  value: number;

  constructor(data: Partial<Numerictype> = {}) {
    this.value = data.value ?? 0;
  }

  toJSON(): Numerictype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Numerictype): NumerictypeClass {
    return new NumerictypeClass(json);
  }
}

export interface Valuetype {
  value: number;
}


export class ValuetypeClass implements Valuetype {
  value: number;

  constructor(data: Partial<Valuetype> = {}) {
    this.value = data.value ?? 0;
  }

  toJSON(): Valuetype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Valuetype): ValuetypeClass {
    return new ValuetypeClass(json);
  }
}

export interface Percenttype {
  value: number;
}


export class PercenttypeClass implements Percenttype {
  value: number;

  constructor(data: Partial<Percenttype> = {}) {
    this.value = data.value ?? 0;
  }

  toJSON(): Percenttype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Percenttype): PercenttypeClass {
    return new PercenttypeClass(json);
  }
}

export interface Ratetype {
  value: number;
}


export class RatetypeClass implements Ratetype {
  value: number;

  constructor(data: Partial<Ratetype> = {}) {
    this.value = data.value ?? 0;
  }

  toJSON(): Ratetype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Ratetype): RatetypeClass {
    return new RatetypeClass(json);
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
