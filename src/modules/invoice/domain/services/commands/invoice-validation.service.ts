import { BadRequestException, Injectable } from '@nestjs/common';

interface ItemWithIgv {
    producto: string;
    mtoIgv?: number | string;
    valor_igv?: number | string;
    tipo_afectacion_igv?: number | string;
    tipoIgvCodigo?: number | string;  // Campo en la BD
}

interface IgvError {
    producto: string;
    valor_igv_recibido: number;
    valor_igv_esperado: number;
}

@Injectable()
export class InvoiceValidationService {
    /**
     * Valida que todos los items tengan un valor de IGV correcto según su tipo de afectación
     * - Tipo 10 (gravado): IGV debe ser 18%
     * - Tipo 20 (exonerado): IGV debe ser 0%
     * @param items Array de items a validar
     * @returns Array de items con errores (vacío si no hay errores)
     */
    validateIgvItems(items: ItemWithIgv[]): IgvError[] {
        const itemsWithErrors: IgvError[] = [];

        for (const item of items) {
            // Usar mtoIgv o valor_igv (compatibilidad)
            const valorIgv = parseFloat(String(item.mtoIgv ?? item.valor_igv ?? 0));
            // Buscar tipo de afectación en varios campos posibles (request vs BD)
            const tipoAfectacion = String(item.tipo_afectacion_igv ?? item.tipoIgvCodigo ?? '10');

            // Determinar el IGV esperado según el tipo de afectación
            const esExonerado = tipoAfectacion === '20';
            const igvEsperado = esExonerado ? 0 : 18;

            if (valorIgv !== igvEsperado) {
                itemsWithErrors.push({
                    producto: item.producto,
                    valor_igv_recibido: valorIgv,
                    valor_igv_esperado: igvEsperado,
                });
            }
        }

        return itemsWithErrors;
    }

    /**
     * Lanza una BadRequestException si hay errores de IGV
     * @param errors Array de errores de IGV
     * @throws BadRequestException si hay errores
     */
    throwIfIgvErrors(errors: IgvError[]): void {
        if (errors.length > 0) {
            throw new BadRequestException({
                message: 'El valor del IGV no corresponde al tipo de afectación en algunos items',
                items_error: errors,
            });
        }
    }

    /**
     * Valida los items de IGV y lanza excepción si hay errores
     * @param items Array de items a validar
     * @throws BadRequestException si hay items con IGV incorrecto
     */
    validateAndThrowIgvErrors(items: ItemWithIgv[]): void {
        const errors = this.validateIgvItems(items);
        this.throwIfIgvErrors(errors);
    }
}
