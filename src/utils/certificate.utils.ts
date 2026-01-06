import * as forge from 'node-forge';

export const convertPfxToPem = (pfxBase64: string, password: string): string => {
    try {
        const pfxDer = forge.util.decode64(pfxBase64);
        const pfxAsn1 = forge.asn1.fromDer(pfxDer);

        // Decrypt PFX
        const p12 = forge.pkcs12.pkcs12FromAsn1(pfxAsn1, false, password);

        // Get Key
        const keyBags = p12.getBags({ bagType: forge.pki.oids.pkcs8ShroudedKeyBag });
        const keyBag = keyBags[forge.pki.oids.pkcs8ShroudedKeyBag]?.[0];

        // If not found in shrouded, try simple key bag
        let key;
        if (!keyBag) {
            const simpleKeyBags = p12.getBags({ bagType: forge.pki.oids.keyBag });
            const simpleKeyBag = simpleKeyBags[forge.pki.oids.keyBag]?.[0];
            if (!simpleKeyBag) throw new Error('No private key found in PFX');
            key = simpleKeyBag.key;
        } else {
            key = keyBag.key;
        }

        // Get Cert
        const certBags = p12.getBags({ bagType: forge.pki.oids.certBag });
        const certBag = certBags[forge.pki.oids.certBag]?.[0];
        if (!certBag) throw new Error('No certificate found in PFX');
        const cert = certBag.cert;

        // Convert to PEM
        const keyPem = forge.pki.privateKeyToPem(key as forge.pki.PrivateKey);
        const certPem = forge.pki.certificateToPem(cert as forge.pki.Certificate);

        return `${keyPem}\n${certPem}`;
    } catch (error) {
        throw new Error(`Error converting PFX to PEM: ${error.message}`);
    }
};
