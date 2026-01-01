import * as fs from 'fs';
import * as crypto from 'crypto';

export function NumberLetters(quantity: number | string, currency: string = 'PEN') {
    let numero = '';
    quantity = parseFloat(String(quantity));

    // Determinar nombre de moneda
    const currencyName = currency === 'USD' ? 'DÓLARES' : 'SOLES';

    if (quantity === 0.00 || quantity === 0) {
        return `CERO con 00/100 ${currencyName}`;
    } else {
        const ent = String(quantity).split(".");
        const array = separate_split(ent[0]);
        const longitud = array.length;

        if (longitud === 1) {
            numero = units(String(array[0]));
        } else if (longitud === 2) {
            numero = tens(String(array[0]), String(array[1]));
        } else if (longitud === 3) {
            numero = cents(String(array[0]), String(array[1]), String(array[2]));
        } else if (longitud === 4) {
            numero = thousands(String(array[0]), String(array[1]), String(array[2]), String(array[3]));
        } else if (longitud === 5) {
            numero = tenThousand(String(array[0]), String(array[1]), String(array[2]), String(array[3]), String(array[4]));
        } else if (longitud === 6) {
            numero = hundredMiles(String(array[0]), String(array[1]), String(array[2]), String(array[3]), String(array[4]), String(array[5]));
        }

        ent[1] = ent[1] && /^\d+$/.test(ent[1]) ? ent[1] : '00';

        return `${numero} con ${ent[1]}/100 ${currencyName}`;
    }
}

export function separate_split(texto: string) {
    return Array.from(texto);
}

export function units(unit: string) {
    const units = ['UN ', 'DOS ', 'TRES ', 'CUATRO ', 'CINCO ', 'SEIS ', 'SIETE ', 'OCHO ', 'NUEVE '];
    return units[parseInt(unit) - 1];
}


export function tens(tenss: string, unit: string) {
    const ten = ['ONCE ', 'DOCE ', 'TRECE ', 'CATORCE ', 'QUINCE ', 'DIECISEIS ', 'DIECISIETE ', 'DIECIOCHO ', 'DIECINUEVE '];
    const tens = ['DIEZ ', 'VEINTE ', 'TREINTA ', 'CUARENTA ', 'CINCUENTA ', 'SESENTA ', 'SETENTA ', 'OCHENTA ', 'NOVENTA '];

    if (tenss === '0' && unit === '0') {
        return "";
    } else if (tenss === '0' && unit !== '0') {
        return units(unit);
    } else if (tenss === '1') {
        return unit === '0' ? tens[0] : ten[parseInt(unit) - 1];
    } else if (tenss === '2') {
        if (unit === '0') {
            return tens[parseInt(tenss) - 1];
        } else if (unit === '1') {
            return "VEINTIUNO";
        } else {
            return `VEINTI${units(unit)}`;
        }
    } else {
        if (unit === '0') {
            return `${tens[parseInt(tenss) - 1]} `;
        } else if (unit === '1') {
            return `${tens[parseInt(tenss) - 1]}Y UNO`;
        } else {
            return `${tens[parseInt(tenss) - 1]}Y ${units(unit)}`;
        }
    }
}

export function cents(hundreds: string, tenss: string, unit: string) {
    const hundred = ["CIENTO ", "DOSCIENTOS ", "TRESCIENTOS ", "CUATROCIENTOS ", "QUINIENTOS ", "SEISCIENTOS ",
        "SETECIENTOS ", "OCHOCIENTOS ", "NOVECIENTOS "];

    if (hundreds === '0' && tenss === '0' && unit === '0') {
        return "";
    } else if (hundreds === '1' && tenss === '0' && unit === '0') {
        return "CIEN ";
    } else if (hundreds === '0' && tenss === '0' && unit !== '0') {
        return units(unit);
    } else if (tenss === '0' && unit === '0') {
        return hundred[parseInt(hundreds) - 1] + "";
    } else if (tenss === '0') {
        return hundred[parseInt(hundreds) - 1] + tens(tenss, unit).replace(" Y ", " ");
    } else if (hundreds === '0') {
        return tens(tenss, unit);
    } else {
        return hundred[parseInt(hundreds) - 1] + tens(tenss, unit);
    }
}

export function thousands(thousand: string, centss: string, tenss: string, unit: string) {
    let number = `${units(thousand)}MIL ${cents(centss, tenss, unit)}`;
    number = number.replace("UN MIL ", "MIL ");
    return unit === '0' ? number.replace(" Y ", " ") : number;
}

export function tenThousand(tenthousand: string, thousand: string, centss: string, tenss: string, unit: string) {
    return `${tens(tenthousand, thousand)}MIL ${cents(centss, tenss, unit)}`;
}

export function hundredMiles(hundredMiles: string, tenThousand: string, thousand: string, centss: string, tenss: string, unit: string) {
    return `${cents(hundredMiles, tenThousand, thousand)}MIL ${cents(centss, tenss, unit)}`;
}
export function getValue(node: any): string {
    if (!node) return '';
    if (typeof node === 'string') return node;
    if (typeof node === 'object' && '#text' in node) return node['#text'];
    return '';
}
export function safeString(value: any): string {
    if (!value) return '';
    if (typeof value === 'string') return value.trim();
    if (typeof value === 'object' && '#text' in value)
        return String(value['#text']).trim();
    return String(value);
}

export function escapeHtml(text: any) {
    if (text === null || text === undefined) return '';
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}


// --- FUNCIÓN AUXILIAR ---
export function getP12(filePath: string): ArrayBuffer {
    try {
        const p12Buffer = fs.readFileSync(filePath);
        const arrayBuffer = p12Buffer.buffer.slice(
            p12Buffer.byteOffset,
            p12Buffer.byteOffset + p12Buffer.byteLength
        );
        return arrayBuffer instanceof ArrayBuffer
            ? arrayBuffer
            : ArrayBuffer.prototype.slice.call(arrayBuffer, 0);
    } catch (error: any) {
        throw new Error(`❌ Error al leer el archivo P12: ${error.message}`);
    }
}

export function encryptPassword(password: string): string {
    const secret = process.env.JWT_SECRET;

    console.log('JWT_SECRET:', secret);
    console.log('JWT_SECRET Length:', secret ? secret.length : 'undefined');
    if (!secret || secret.length !== 64) {
        throw new Error('❌ JWT_SECRET debe tener 64 caracteres hexadecimales');
    }

    const iv = crypto.randomBytes(16);
    const key = Buffer.from(secret, 'hex');

    const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
    let encrypted = cipher.update(password, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    // Retorna: "iv:contraseña_encriptada"
    return iv.toString('hex') + ':' + encrypted;
}


export function decryptPassword(encryptedPassword: string): string {
    const encryptionKey = process.env.JWT_SECRET;

    if (!encryptionKey) {
        throw new Error(
            '❌ JWT_SECRET no está configurada en las variables de entorno',
        );
    }

    const [ivHex, encryptedHex] = encryptedPassword.split(':');
    const iv = Buffer.from(ivHex, 'hex');
    const key = Buffer.from(encryptionKey, 'hex');

    const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
    let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
}