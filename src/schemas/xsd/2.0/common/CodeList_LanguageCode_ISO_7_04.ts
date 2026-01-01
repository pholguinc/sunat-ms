// Auto-generated from CodeList_LanguageCode_ISO_7_04.xsd
// Namespace: urn:un:unece:uncefact:codelist:specification:5639:1988

export interface Languagecodecontenttype {
  value: string;
}


export class LanguagecodecontenttypeClass implements Languagecodecontenttype {
  value: string;

  constructor(data: Partial<Languagecodecontenttype> = {}) {
    this.value = data.value ?? "";
  }

  toJSON(): Languagecodecontenttype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Languagecodecontenttype): LanguagecodecontenttypeClass {
    return new LanguagecodecontenttypeClass(json);
  }
}
