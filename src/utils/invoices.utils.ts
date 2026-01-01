import * as path from 'path';
import * as fs from 'fs';
import * as AdmZip from 'adm-zip';

type ItemDTO = {
  precio: number | string;
  cantidad: number | string;
};

export interface SoapSunatRequest {
  ruc: string;
  user: string;
  password: string;
  fileContentBase64: string;
  fileName: string;
  fileTemplate: string;
  invoiceDocumentId: string;
}

/** Redondea un número a 2 decimales */
export function round2(num: number | string | null | undefined): number {
  const parsed = Number(num);

  if (isNaN(parsed) || !isFinite(parsed)) {
    console.warn(`⚠️ round2: valor inválido recibido: ${num}, devolviendo 0`);
    return 0;
  }

  return Math.round(parsed * 100) / 100;
}

/** Formatea un monto a string con exactamente 2 decimales para XML */
export function formatAmount(num: number | string | null | undefined): string {
  return round2(num).toFixed(2);
}

/** Calcula el subtotal (operación gravada 18% incluido en precio) */
export function calculateSubtotal(items: ItemDTO[]): number {
  const subtotal = items.reduce((sum, item) => {
    const precio = Number(item.precio) || 0;
    const cantidad = Number(item.cantidad) || 0;
    return sum + (precio * cantidad) / 1.18;
  }, 0);
  return round2(subtotal);
}

/** Calcula el IGV (18%) sobre subtotal */
export function calculateTax(subtotal: number, taxRate = 0.18): number {
  return round2(subtotal * taxRate);
}

/** Calcula el total sumando subtotal + IGV */
export function calculateTotal(subtotal: number, taxTotal: number): number {
  return round2(subtotal + taxTotal);
}

/**
 * 🔹 Genera un archivo ZIP con un XML firmado dentro.
 * @param baseDir Carpeta base donde guardar (por defecto ./facturas/zip)
 * @param fileName Nombre base del archivo (sin extensión)
 * @param xmlContent Contenido XML firmado
 * @returns Ruta absoluta del archivo ZIP generado
 */
export async function createSignedXMLZip(
  xmlContent: string,
  fileName: string,
  baseDir: string = path.join(process.cwd(), 'media'),
) {

  console.log('xmlContent', xmlContent);


  // validateXMLContent(xmlContent, fileName)
  //   .then((result) => {
  //     if (result.isValid) {
  //       console.log('🚀 Listo para enviar a SUNAT');
  //     } else {
  //       console.log('⚠️ Debes corregir los errores antes de enviar');
  //     }
  //   })
  //   .catch(console.error);

  console.log('basedir', baseDir);
  // ✅ Crear directorio si no existe
  if (!fs.existsSync(baseDir)) {
    fs.mkdirSync(baseDir, { recursive: true });
  }

  const xmlFilePath = path.join(baseDir, `${fileName}.xml`);
  const zipFilePath = path.join(baseDir, `${fileName}.zip`);

  // ✅ Guardar el XML temporal
  fs.writeFileSync(xmlFilePath, xmlContent, 'utf8');

  // ✅ Crear ZIP y agregar XML
  const zip = new AdmZip();

  zip.addLocalFile(xmlFilePath);
  zip.writeZip(zipFilePath);

  // ✅ Eliminar el XML temporal (opcional)
  fs.unlinkSync(xmlFilePath);

  console.log(`📦 ZIP generado correctamente: ${zipFilePath}`);

  return zipFilePath;
}

export function zipToBase64(zipFilePath: string): string {
  const zipBuffer = fs.readFileSync(zipFilePath);
  return zipBuffer.toString('base64');
}


export function renameKeys<T extends Record<string, any>>(
  obj: T,
  renameMap: Record<string, string>,
): any {
  if (!obj || typeof obj !== 'object') return obj;

  if (Array.isArray(obj)) {
    return obj.map((v) => renameKeys(v, renameMap));
  }

  return Object.entries(obj).reduce((acc, [key, value]) => {
    const newKey = renameMap[key] || key;

    if (Array.isArray(value)) {
      acc[newKey] = value.map((v) => renameKeys(v, renameMap));
    } else if (typeof value === 'object' && value !== null) {
      acc[newKey] = renameKeys(value, renameMap);
    } else {
      acc[newKey] = value;
    }

    return acc;
  }, {} as any);
}


export function renameKeysDeep(
  obj: any,
  renameMap: Record<string, string>,
): any {
  if (Array.isArray(obj)) {
    return obj.map((item) => renameKeysDeep(item, renameMap));
  }

  if (obj && typeof obj === 'object') {
    const newObj: any = {};

    for (const [key, value] of Object.entries(obj)) {
      const lowerKey = key.toLowerCase();
      const newKey = renameMap[lowerKey] ?? key;

      // Recursivo solo si es objeto o array
      if (typeof value === 'object' && value !== null) {
        newObj[newKey] = renameKeysDeep(value, renameMap);
      } else {
        newObj[newKey] = value;
      }
    }

    return newObj;
  }

  // Valor primitivo (string, number, etc.)
  return obj;
}

// Convierte instancias de clases UBL a objetos planos
export function plainObject(obj: any): any {
  if (Array.isArray(obj)) {
    return obj.map(plainObject);
  }
  if (obj && typeof obj === 'object') {
    // Si es una instancia de clase UBL, convierte sus props a un objeto simple
    const plain: any = {};
    for (const key of Object.keys(obj)) {
      plain[key] = plainObject((obj as any)[key]);
    }
    return plain;
  }
  return obj;
}


// 🧠 Convierte instancias de clases UBL a objetos planos
export function toPlainObject(obj: any): any {
  if (obj === null || obj === undefined) return obj;
  if (Array.isArray(obj)) return obj.map(toPlainObject);

  if (typeof obj === 'object') {
    // Si el objeto tiene propiedades enumerables, procesarlas
    const keys = Object.keys(obj);
    if (keys.length > 0) {
      const plain: any = {};
      for (const key of keys) {
        plain[key] = toPlainObject(obj[key]);
      }
      return plain;
    }

    // Si no tiene keys, pero sí propiedades no enumerables (como las clases XSD)
    const entries = Object.entries(Object.getOwnPropertyDescriptors(obj))
      .filter(([k, d]) => typeof d.value !== 'function')
      .map(([k, d]) => [k, d.value]);

    if (entries.length > 0) {
      const plain: any = {};
      for (const [key, value] of entries) {
        plain[key] = toPlainObject(value);
      }
      return plain;
    }
  }

  return obj;
}

// 🔠 Convierte la primera letra a mayúscula (PascalCase)
function toPascalCase(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}


