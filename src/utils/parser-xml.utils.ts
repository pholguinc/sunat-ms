import { XMLParser } from 'fast-xml-parser';
import * as fs from 'fs';
import * as path from 'path';
export function parseFromFile(path: string){
    const xmlData = fs.readFileSync(path, 'utf-8');
    return this.parser.parse(xmlData);
  }

  export function  parseFromString(xml: string){
    return this.parser.parse(xml);
  }

  export function parseXml(fileName: string, type: string) {
    const folder = type === 'FACTURA' ? 'FACTURAS' : 'BOLETAS';
    const filePath = path.join(
      process.cwd(), 
      'media',
      'facturador',
      folder,
      'FIRMADOS',
      fileName,
    );

    if (!fs.existsSync(filePath)) {
      throw new Error(`El archivo XML no existe en: ${filePath}`);
    }

    const xmlData = fs.readFileSync(filePath, 'utf-8');
    const parser = new XMLParser({ ignoreAttributes: false });
    return parser.parse(xmlData);
  }

  