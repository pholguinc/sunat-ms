import { Injectable } from '@nestjs/common';
import * as forge from 'node-forge';
import { SignedXml } from 'xml-crypto';

@Injectable()
export class XmlSignerService {
  async sign(
    xmlContent: string,
    certificateBuffer: Buffer,
    password: string,
  ): Promise<string> {
    const p12Asn1 = forge.asn1.fromDer(certificateBuffer.toString('binary'));
    const p12 = forge.pkcs12.pkcs12FromAsn1(p12Asn1, password);

    let privateKey: string | null = null;
    let certificate: string | null = null;

    p12.safeContents.forEach((safeContent: any) => {
      safeContent.safeBags.forEach((bag: any) => {
        if (bag.type === forge.pki.oids.pkcs8ShroudedKeyBag && !privateKey)
          privateKey = forge.pki.privateKeyToPem(bag.key);
        if (bag.type === forge.pki.oids.certBag && !certificate)
          certificate = forge.pki.certificateToPem(bag.cert);
      });
    });

    if (!privateKey || !certificate) {
      throw new Error('No se pudo extraer certificado o clave privada');
    }

    const sig: any = new SignedXml({
      signatureAlgorithm: 'http://www.w3.org/2000/09/xmldsig#rsa-sha1',
      canonicalizationAlgorithm: 'http://www.w3.org/2001/10/xml-exc-c14n#',
      privateKey,
      publicCert: certificate,
    });

    // Autodetectar el elemento raíz para la firma (Invoice, CreditNote, DebitNote, etc.)
    const rootMatch = xmlContent.match(/<(?:[a-zA-Z0-9\-]+:)?(Invoice|CreditNote|DebitNote|BillOfLading)/);
    const rootTag = rootMatch ? rootMatch[1] : 'Invoice'; // Fallback a Invoice

    sig.addReference({
      xpath: `//*[local-name(.)='${rootTag}']`,
      digestAlgorithm: 'http://www.w3.org/2000/09/xmldsig#sha1',
      transforms: [
        'http://www.w3.org/2000/09/xmldsig#enveloped-signature',
        'http://www.w3.org/2001/10/xml-exc-c14n#',
      ],
      isEmptyUri: true, // Esto es clave para UBL 2.1
    });

    sig.computeSignature(xmlContent, {
      location: {
        reference: "//*[local-name(.)='ExtensionContent']",
        action: 'append',
      },
      prefix: 'ds',
    });

    return sig.getSignedXml();
  }
}
