// Auto-generated from CodeList_MIMEMediaTypeCode_IANA_7_04.xsd
// Namespace: urn:un:unece:uncefact:codelist:specification:IANAMIMEMediaType:2003

export interface Binaryobjectmimecodecontenttype {
  value: string;
}


export class BinaryobjectmimecodecontenttypeClass implements Binaryobjectmimecodecontenttype {
  value: string;

  constructor(data: Partial<Binaryobjectmimecodecontenttype> = {}) {
    this.value = data.value ?? "";
  }

  toJSON(): Binaryobjectmimecodecontenttype {
    return {
      value: this.value,
    };
  }

  static fromJSON(json: Binaryobjectmimecodecontenttype): BinaryobjectmimecodecontenttypeClass {
    return new BinaryobjectmimecodecontenttypeClass(json);
  }
}
