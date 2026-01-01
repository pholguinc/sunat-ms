// Auto-generated from CodeList_CurrencyCode_ISO_7_04.xsd
// Namespace: urn:un:unece:uncefact:codelist:specification:54217:2001

export interface Currencycodecontenttype {
  value: string;
}


export class CurrencycodecontenttypeClass implements Currencycodecontenttype {
  value: string;

  constructor(data: Partial<Currencycodecontenttype> = {}) {
    this.value = data.value ?? "";
  }

  toJSON(): Currencycodecontenttype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Currencycodecontenttype): CurrencycodecontenttypeClass {
    return new CurrencycodecontenttypeClass(json);
  }
}
