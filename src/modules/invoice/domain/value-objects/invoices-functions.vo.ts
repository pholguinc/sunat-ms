import { InvoiceLineEntity } from "../entities/invoice-line.entity";

/**
 * Funciones utilitarias para cálculos de facturas
 * Encapsula la lógica de cálculo de impuestos según normativa SUNAT
 */

/**
 * Redondea a 2 decimales (estándar SUNAT)
 */
export function round2(value: number): number {
    return Math.round(value * 100) / 100;
}

/**
 * Calcula el IGV de un item individual
 * @param precioUnitario - Precio unitario CON IGV incluido
 * @param cantidad - Cantidad del item
 * @param taxRate - Tasa de IGV (default: 18%)
 * @param tipoAfectacion - Tipo de afectación IGV (10: gravado, 20: exonerado)
 * @returns Monto del IGV del item
 */
export function calculateItemIgv(
    precioUnitario: number,
    cantidad: number,
    taxRate: number = 18,
    tipoAfectacion: number = 10,
): number {
    // Si es exonerado (20), no hay IGV
    if (tipoAfectacion === 20) {
        return 0;
    }

    const precioSinIgv = precioUnitario / (1 + taxRate / 100);
    const subtotal = precioSinIgv * cantidad;
    const igv = subtotal * (taxRate / 100);
    return round2(igv);
}

/**
 * Calcula el subtotal (sin IGV) de un item
 */
export function calculateItemSubtotal(
    precioUnitario: number,
    cantidad: number,
    taxRate: number = 18,
    tipoAfectacion: number = 10,
): number {
    // Si es exonerado (20), el precio ya es sin IGV
    if (tipoAfectacion === 20) {
        return round2(precioUnitario * cantidad);
    }

    const precioSinIgv = precioUnitario / (1 + taxRate / 100);
    return round2(precioSinIgv * cantidad);
}

/**
 * Resultado del cálculo de totales de factura
 */
export interface InvoiceTotals {
    mtoOperGravadas: number;    // Subtotal sin IGV (operaciones gravadas)
    mtoOperExoneradas: number;  // Total operaciones exoneradas
    mtoIgv: number;             // Total IGV
    mtoImpVenta: number;        // Total con IGV (importe de venta)
    valorVenta: number;         // Valor de venta
    subTotal: number;           // Subtotal
    items: CalculatedItem[];    // Items con valores calculados
}

export interface CalculatedItem {
    producto: string;
    cantidad: string;
    mtoPrecioUnitario: string;
    codigo_producto: string;
    tipo_afectacion_igv: string;
    unidad: string;
    mtoIgv: number;
    valor_igv: number;
    subtotal: number;
    total: number;
}

/**
 * Calcula todos los totales de una factura a partir de los items
 * IMPORTANTE: Considera el tipo de afectación de cada item
 * - Tipo 10: Gravado (con IGV)
 * - Tipo 20: Exonerado (sin IGV)
 * @param items - Array de InvoiceLineEntity
 * @param taxRate - Tasa de IGV (default: 18%)
 * @returns Objeto con todos los totales calculados
 */
export function calculateInvoiceTotals(
    items: InvoiceLineEntity[],
    taxRate: number = 18,
): InvoiceTotals {
    let totalGravado = 0;
    let totalExonerado = 0;
    let totalIgv = 0;

    items.forEach((item) => {
        const tipoAfectacion = item.tipoIgvCodigo || 10;
        const totalItem = item.mtoPrecioUnitario * item.cantidad;

        if (tipoAfectacion === 20) {
            // Exonerado: el precio ya es sin IGV
            totalExonerado += totalItem;
        } else {
            // Gravado: calcular subtotal sin IGV y el IGV
            const precioSinIgv = item.mtoPrecioUnitario / (1 + taxRate / 100);
            const subtotal = precioSinIgv * item.cantidad;
            totalGravado += subtotal;
            totalIgv += subtotal * (taxRate / 100);
        }
    });

    // Redondear totales finales
    totalGravado = round2(totalGravado);
    totalExonerado = round2(totalExonerado);
    totalIgv = round2(totalIgv);

    // El valor de venta es la suma de gravado + exonerado (sin IGV)
    const valorVenta = round2(totalGravado + totalExonerado);

    // El importe total incluye el IGV solo en gravados
    const mtoImpVenta = round2(valorVenta + totalIgv);

    // Calcular items individuales para el detalle
    const calculatedItems: CalculatedItem[] = items.map((item) => {
        const tipoAfectacion = item.tipoIgvCodigo || 10;
        let igvItem = 0;
        let subtotalItem = 0;
        const totalItem = round2(item.mtoPrecioUnitario * item.cantidad);

        if (tipoAfectacion === 20) {
            // Exonerado: el precio ya es sin IGV
            subtotalItem = totalItem;
        } else {
            // Gravado: calcular subtotal sin IGV y el IGV
            const precioSinIgv = item.mtoPrecioUnitario / (1 + taxRate / 100);
            subtotalItem = round2(precioSinIgv * item.cantidad);
            igvItem = round2(subtotalItem * (taxRate / 100));
        }

        return {
            producto: item.producto,
            cantidad: String(item.cantidad),
            unidad: item.unidad,
            codigo_producto: item.codigoProducto,
            mtoPrecioUnitario: String(round2(item.mtoPrecioUnitario)),
            tipo_afectacion_igv: String(tipoAfectacion),
            mtoIgv: tipoAfectacion === 20 ? 0 : taxRate, // Para validación (tasa %)
            valor_igv: igvItem,                          // Para PDF (monto)
            subtotal: subtotalItem,
            total: totalItem,
        };
    });

    return {
        mtoOperGravadas: totalGravado,
        mtoOperExoneradas: totalExonerado,
        mtoIgv: totalIgv,
        mtoImpVenta: mtoImpVenta,
        valorVenta: valorVenta,
        subTotal: valorVenta,
        items: calculatedItems,
    };
}

/**
 * Calcula solo el total de IGV de los items
 * @param items - Array de InvoiceLineEntity
 * @param taxRate - Tasa de IGV (default: 18%)
 * @returns Total del IGV
 */
export function calculateTotalIgv(
    items: InvoiceLineEntity[],
    taxRate: number = 18,
): number {
    let totalIgv = 0;

    items.forEach((item) => {
        const tipoAfectacion = item.tipoIgvCodigo || 10;

        // Solo calcular IGV para items gravados
        if (tipoAfectacion !== 20) {
            const precioSinIgv = item.mtoPrecioUnitario / (1 + taxRate / 100);
            const subtotal = precioSinIgv * item.cantidad;
            totalIgv += subtotal * (taxRate / 100);
        }
    });

    return round2(totalIgv);
}

/**
 * Calcula el total de operaciones gravadas (subtotal sin IGV)
 */
export function calculateTotalGravadas(
    items: InvoiceLineEntity[],
    taxRate: number = 18,
): number {
    let total = 0;

    items.forEach((item) => {
        const tipoAfectacion = item.tipoIgvCodigo || 10;

        // Solo sumar items gravados
        if (tipoAfectacion !== 20) {
            const precioSinIgv = item.mtoPrecioUnitario / (1 + taxRate / 100);
            total += precioSinIgv * item.cantidad;
        }
    });

    return round2(total);
}

/**
 * Calcula el importe total de venta (con IGV)
 */
export function calculateImporteVenta(
    items: InvoiceLineEntity[],
    taxRate: number = 18,
): number {
    const totals = calculateInvoiceTotals(items, taxRate);
    return totals.mtoImpVenta;
}
