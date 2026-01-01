// Auto-generated from CodeList_UnitCode_UNECE_7_04.xsd
// Namespace: urn:un:unece:uncefact:codelist:specification:66411:2001

export interface Unitcodecontenttype {
  value: string;
}


export class UnitcodecontenttypeClass implements Unitcodecontenttype {
  value: string;

  constructor(data: Partial<Unitcodecontenttype> = {}) {
    this.value = data.value ?? "";
  }

  toJSON(): Unitcodecontenttype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Unitcodecontenttype): UnitcodecontenttypeClass {
    return new UnitcodecontenttypeClass(json);
  }
}
