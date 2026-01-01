import { IAmount } from "./interfaces/amount.interface";
import { ITaxCode } from "./interfaces/tax-code.interface";

export function taxCodeData(code: number | string): ITaxCode {
    const datos: ITaxCode = {
      codigo_tributo: '',
      codigo_internacional: '',
      nombre: '',
    };
    const cod = Number(code); 
  
    if (cod === 10) {
      datos.codigo_tributo = '1000';
      datos.codigo_internacional = 'VAT';
      datos.nombre = 'IGV';
    } else if ([11, 12, 13, 14, 15, 16, 17].includes(cod)) {
      datos.codigo_tributo = '9996';
      datos.codigo_internacional = 'FRE';
      datos.nombre = 'GRA';
    } else if (cod === 20) {
      datos.codigo_tributo = '9997';
      datos.codigo_internacional = 'VAT';
      datos.nombre = 'EXO';
    } else if ([21, 31, 32, 33, 34, 36, 37].includes(cod)) {
      datos.codigo_tributo = '9996';
      datos.codigo_internacional = 'FRE';
      datos.nombre = 'GRA';
    } else if (cod === 30) {
      datos.codigo_tributo = '9998';
      datos.codigo_internacional = 'FRE';
      datos.nombre = 'INA';
    } else if (cod === 40) {
      datos.codigo_tributo = '9995';
      datos.codigo_internacional = 'FRE';
      datos.nombre = 'EXP';
    }
  
    return datos;
  }
  
  export function price_amount(request: IAmount) {
    const descuento = request.descuento ?? 0;
    let price_amount = 0;
  
    if (request.codigo_de_tributo === 1000) {
      price_amount =
        (request.precio_base - descuento) * (1 + request.percent) + request.icbper;
    } else {
      price_amount = request.precio_base - descuento + request.icbper;
    }
  
    return price_amount.toFixed(2);
  }

  export function taxtAmount(
    cantidad: number,
    precio_base: number,
    codigo_de_tributo: number,
    percent: number,
    descuento = 0,
  ) {
    let taxAmount = 0;
  
    if (codigo_de_tributo === 1000) {
      taxAmount = cantidad * (precio_base - descuento) * percent;
    } else if (codigo_de_tributo === 9995) {
      taxAmount = 0.0;
    } else if (codigo_de_tributo === 9996) {
      taxAmount = cantidad * (precio_base / (1 + percent)) * percent;
    } else if ([9997, 9998].includes(codigo_de_tributo)) {
      taxAmount = 0.0;
    }
  
    return taxAmount;
  }
  