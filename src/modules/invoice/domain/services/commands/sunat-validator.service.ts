import { Injectable } from '@nestjs/common';
import { ValidationError, ValidationResult } from 'src/schemas/validators/validators.interface';

import { parseStringPromise } from 'xml2js';

@Injectable()
export class SunatValidationService {
    constructor() { }

    async validateInvoice(
        xmlContent: string,
        fileName?: string,
    ): Promise<ValidationResult> {
        const errors: ValidationError[] = [];
        const warnings: ValidationError[] = [];

        // 1️⃣ Validar declaración XML
        if (!xmlContent.startsWith('<?xml')) {
            errors.push({
                code: '001',
                message: 'El XML no tiene declaración inicial <?xml ... ?>',
            });
        }

        // 2️⃣ Parsear XML
        let parsed: any;
        try {
            parsed = await parseStringPromise(xmlContent, {
                explicitArray: false,
                ignoreAttrs: false,
                attrkey: '@',
                charkey: '_',
            });
        } catch (err) {
            errors.push({
                code: '002',
                message: 'El XML no es válido o está mal formado',
            });
            return { isValid: false, errors };
        }

        const invoice = parsed?.Invoice;
        if (!invoice) {
            errors.push({
                code: '003',
                message: 'No se encontró la etiqueta <Invoice>',
            });
            return { isValid: false, errors };
        }

        // 3️⃣ Validar nombre del archivo con contenido del XML
        if (fileName) {
            this.validateFileName(fileName, invoice, errors);
        }

        // 4️⃣ Validar UBLVersionID (ERROR 2075, 2074)
        this.validateUBLVersion(invoice, errors);

        // 5️⃣ Validar CustomizationID (ERROR 2073, 2072)
        this.validateCustomizationID(invoice, errors);

        // 6️⃣ Validar InvoiceTypeCode (ERROR 1004, 1003)
        this.validateInvoiceTypeCode(invoice, errors);

        // 7️⃣ Validar DocumentCurrencyCode (ERROR 2070, 2069, 2071)
        this.validateDocumentCurrency(invoice, errors);

        // 8️⃣ Validar Emisor - AccountingSupplierParty
        this.validateSupplier(invoice, errors, warnings);

        // 9️⃣ Validar Cliente - AccountingCustomerParty
        this.validateCustomer(invoice, errors, warnings);

        // 🔟 Validar Documentos de Referencia
        this.validateReferenceDocuments(invoice, errors, warnings);

        // 1️⃣1️⃣ Validar Líneas de Detalle
        this.validateInvoiceLines(invoice, errors, warnings);

        // 1️⃣2️⃣ Validar Totales
        this.validateTotals(invoice, errors, warnings);

        // 1️⃣3️⃣ Validar Tributos
        this.validateTaxes(invoice, errors);

        // 1️⃣4️⃣ Validar Información Adicional
        this.validateAdditionalInfo(invoice, errors, warnings);

        // 1️⃣5️⃣ Validar Anticipos
        this.validatePrepaidPayments(invoice, errors, warnings);

        return {
            isValid: errors.length === 0,
            errors,
            warnings: warnings.length > 0 ? warnings : undefined,
        };
    }

    // ========== VALIDACIÓN DE NOMBRE DE ARCHIVO ==========
    private validateFileName(
        fileName: string,
        invoice: any,
        errors: ValidationError[],
    ): void {
        // Formato esperado: RUC-TT-SSSS-NNNNNNNN.xml
        const parts = fileName.replace('.xml', '').split('-');
        if (parts.length < 3) return;

        const [fileRuc, fileTipoDoc, fileSerie, ...fileNumero] = parts;
        const rucEmitido =
            invoice['cac:AccountingSupplierParty']?.['cbc:CustomerAssignedAccountID']
                ?._;
        const serieNumero = invoice['cbc:ID']?._ || invoice['cbc:ID'];

        // ERROR 1034 - RUC no coincide
        if (fileRuc !== rucEmitido) {
            errors.push({
                code: '1034',
                message:
                    'Numero de RUC del nombre del archivo no coincide con el consignado en el contenido del archivo XML',
            });
        }

        // ERROR 1035 - Serie no coincide
        if (serieNumero && fileSerie !== serieNumero.substring(0, 4)) {
            errors.push({
                code: '1035',
                message:
                    'Numero de Serie del nombre del archivo no coincide con el consignado en el contenido del archivo XML',
            });
        }

        // ERROR 1036 - Número no coincide
        if (serieNumero && fileNumero.join('-') !== serieNumero.substring(5)) {
            errors.push({
                code: '1036',
                message:
                    'Numero de documento en el nombre del archivo no coincide con el consignado en el contenido del XML',
            });
        }
    }

    // ========== VALIDACIÓN UBL VERSION ==========
    private validateUBLVersion(invoice: any, errors: ValidationError[]): void {
        const ublVersion =
            invoice['cbc:UBLVersionID']?._ || invoice['cbc:UBLVersionID'];

        // ERROR 2075 - No existe el Tag
        if (!ublVersion) {
            errors.push({
                code: '2075',
                message: 'No existe el Tag UBLVersionID',
            });
            return;
        }
        if (ublVersion !== '2.1') {
            errors.push({
                code: '2074',
                message: 'El valor del Tag UBLVersionID es diferente de "2.1"',
            });
        }
    }

    // ========== VALIDACIÓN CUSTOMIZATION ID ==========
    private validateCustomizationID(
        invoice: any,
        errors: ValidationError[],
    ): void {
        const customization =
            invoice['cbc:CustomizationID']?._ || invoice['cbc:CustomizationID'];

        if (!customization) {
            errors.push({
                code: '2073',
                message: 'No existe el Tag CustomizationID',
            });
            return;
        }

        if (customization !== '2.0') {
            errors.push({
                code: '2072',
                message: 'El valor del Tag CustomizationID es diferente de "2.0"',
            });
        }
    }

    // ========== VALIDACIÓN INVOICE TYPE CODE ==========
    private validateInvoiceTypeCode(
        invoice: any,
        errors: ValidationError[],
    ): void {
        const typeCode =
            invoice['cbc:InvoiceTypeCode']?._ || invoice['cbc:InvoiceTypeCode'];

        // ERROR 1004 - No existe el Tag
        if (!typeCode) {
            errors.push({
                code: '1004',
                message: 'No existe el Tag InvoiceTypeCode',
            });
            return;
        }

        // ERROR 1003 - Valor diferente de "01"
        // if (typeCode !== '01') {
        //   errors.push({
        //     code: '1003',
        //     message: 'El valor del Tag InvoiceTypeCode es diferente de "01"',
        //   });
        // }
    }

    // ========== VALIDACIÓN DE MONEDA ==========
    private validateDocumentCurrency(
        invoice: any,
        errors: ValidationError[],
    ): void {
        const currency =
            invoice['cbc:DocumentCurrencyCode']?._ ||
            invoice['cbc:DocumentCurrencyCode'];

        // ERROR 2070 - No existe el Tag
        if (!currency) {
            errors.push({
                code: '2070',
                message: 'No existe el Tag DocumentCurrencyCode',
            });
            return;
        }

        // ERROR 2069 - Formato diferente a 3 caracteres alfabéticos
        if (!/^[A-Z]{3}$/.test(currency)) {
            errors.push({
                code: '2069',
                message:
                    'El formato del Tag DocumentCurrencyCode es diferente a alfabético de 3 caracteres',
            });
        }

        // ERROR 2071 - Verificar consistencia de moneda en todo el documento
        this.validateCurrencyConsistency(invoice, currency, errors);
    }

    private validateCurrencyConsistency(
        invoice: any,
        mainCurrency: string,
        errors: ValidationError[],
    ): void {
        // Verificar moneda en líneas de detalle
        const lines = this.getInvoiceLines(invoice);
        for (const line of lines) {
            const lineCurrency = line['cbc:LineExtensionAmount']?.['@']?.currencyID;
            if (lineCurrency && lineCurrency !== mainCurrency) {
                errors.push({
                    code: '2071',
                    message: `La moneda de los totales de línea es diferente a ${mainCurrency}`,
                });
                break;
            }
        }
    }

    // ========== VALIDACIÓN DEL EMISOR ==========
    private validateSupplier(
        invoice: any,
        errors: ValidationError[],
        warnings: ValidationError[],
    ): void {
        const supplier = invoice['cac:AccountingSupplierParty'];

        if (!supplier) {
            errors.push({
                code: '1006',
                message: 'No existe el Tag AccountingSupplierParty',
            });
            return;
        }

        // // ERROR 1008, 1007 - Tipo de documento
        // const supplierDocType =
        //   supplier['cbc:AdditionalAccountID']?._ ||
        //   supplier['cbc:AdditionalAccountID'];
        // if (!supplierDocType) {
        //   errors.push({
        //     code: '1008',
        //     message: 'No existe el Tag AdditionalAccountID del emisor',
        //   });
        // } else if (supplierDocType !== '6') {
        //   errors.push({
        //     code: '1007',
        //     message: 'El tipo de documento del emisor debe ser "6" (RUC)',
        //   });
        // }

        // // ERROR 2362 - Más de un AdditionalAccountID
        // if (Array.isArray(supplier['cbc:AdditionalAccountID'])) {
        //   errors.push({
        //     code: '2362',
        //     message: 'Existe más de un Tag AdditionalAccountID en el emisor',
        //   });
        // }

        // ERROR 1037, 1038 - Razón social
        const registrationName =
            supplier['cac:Party']?.['cac:PartyLegalEntity']?.['cbc:RegistrationName']
                ?._ ||
            supplier['cac:Party']?.['cac:PartyLegalEntity']?.['cbc:RegistrationName'];

        if (!registrationName) {
            warnings.push({
                code: '1037',
                message: 'No existe el Tag RegistrationName del emisor',
            });
        } else if (registrationName.length > 1000) {
            warnings.push({
                code: '1038',
                message:
                    'El formato del Tag RegistrationName es diferente a alfanumérico de hasta 1000 caracteres',
            });
        }
    }

    // ========== VALIDACIÓN DEL CLIENTE ==========
    private validateCustomer(
        invoice: any,
        errors: ValidationError[],
        warnings: ValidationError[],
    ): void {
        const customer = invoice['cac:AccountingCustomerParty'];

        if (!customer) {
            errors.push({
                code: '2014',
                message: 'No existe el Tag AccountingCustomerParty',
            });
            return;
        }

        const party = customer['cac:Party'];
        if (!party) {
            errors.push({
                code: '2014',
                message: 'No existe el Tag Party dentro de AccountingCustomerParty',
            });
            return;
        }

        // Número de documento
        const customerDocNumber =
            party['cac:PartyIdentification']?.['cbc:ID']?._ ||
            party['cac:PartyIdentification']?.['cbc:ID'];

        if (!customerDocNumber) {
            errors.push({
                code: '2014',
                message: 'No existe el Tag cbc:ID del cliente (Número de documento)',
            });
        }

        // Tipo de documento (schemeID)
        const customerDocType =
            party['cac:PartyIdentification']?.['cbc:ID']?.['@']?.schemeID;

        if (!customerDocType) {
            errors.push({
                code: '2015',
                message:
                    'No existe el atributo schemeID en cbc:ID del cliente (Tipo de documento)',
            });
        }

        // ERROR 2363 - Más de un cbc:ID
        const partyIds = party['cac:PartyIdentification'];
        if (Array.isArray(partyIds) && partyIds.length > 1) {
            errors.push({
                code: '2363',
                message:
                    'Existe más de un Tag cbc:ID en PartyIdentification del cliente',
            });
        }

        // Validación de RUC y DNI
        if (customerDocType === '6' && !/^\d{11}$/.test(customerDocNumber)) {
            errors.push({
                code: '2017',
                message:
                    'Si el tipo de documento es RUC (6), debe tener formato numérico de 11 dígitos',
            });
        }

        if (customerDocType === '1' && !/^\d{8}$/.test(customerDocNumber)) {
            errors.push({
                code: '2801',
                message:
                    'Si el tipo de documento es DNI (1), debe tener formato numérico de 8 dígitos',
            });
        }

        // Razón social
        const customerName =
            party['cac:PartyLegalEntity']?.['cbc:RegistrationName']?._ ||
            party['cac:PartyLegalEntity']?.['cbc:RegistrationName'];

        if (!customerName) {
            warnings.push({
                code: '2021',
                message: 'No existe el Tag cbc:RegistrationName del cliente',
            });
        } else if (customerName.length > 1000) {
            warnings.push({
                code: '2022',
                message:
                    'El Tag cbc:RegistrationName del cliente supera 1000 caracteres',
            });
        }
    }

    // ========== VALIDACIÓN DE DOCUMENTOS DE REFERENCIA ==========
    private validateReferenceDocuments(
        invoice: any,
        errors: ValidationError[],
        warnings: ValidationError[],
    ): void {
        // Guías de remisión
        const despatchRefs = invoice['cac:DespatchDocumentReference'];
        if (despatchRefs) {
            const refs = Array.isArray(despatchRefs) ? despatchRefs : [despatchRefs];
            const seen = new Set();

            for (const ref of refs) {
                const docType =
                    ref['cbc:DocumentTypeCode']?._ || ref['cbc:DocumentTypeCode'];
                const docId = ref['cbc:ID']?._ || ref['cbc:ID'];
                const key = `${docType}-${docId}`;

                // ERROR 2364 - Documento duplicado
                if (seen.has(key)) {
                    errors.push({
                        code: '2364',
                        message: `El documento ${key} está duplicado en DespatchDocumentReference`,
                    });
                }
                seen.add(key);

                // OBSERV 4006 - Formato de ID
                if (
                    docId &&
                    !/^(([T][0-9]{3}-[0-9]{1,8})|([0-9]{4}-[0-9]{1,8})|([E][G][0-9]{2}-[0-9]{1,8})|([G][0-9]{3}-[0-9]{1,8}))$/.test(
                        docId,
                    )
                ) {
                    warnings.push({
                        code: '4006',
                        message: `El formato del ID de guía ${docId} no es válido`,
                    });
                }

                // OBSERV 4005 - Tipo de documento
                if (docType && !/^(09|31)$/.test(docType)) {
                    warnings.push({
                        code: '4005',
                        message: `El tipo de documento de guía debe ser 09 o 31, se encontró: ${docType}`,
                    });
                }
            }
        }

        // Otros documentos relacionados
        const additionalRefs = invoice['cac:AdditionalDocumentReference'];
        if (additionalRefs) {
            const refs = Array.isArray(additionalRefs)
                ? additionalRefs
                : [additionalRefs];
            const seen = new Set();

            for (const ref of refs) {
                const docType =
                    ref['cbc:DocumentTypeCode']?._ || ref['cbc:DocumentTypeCode'];
                const docId = ref['cbc:ID']?._ || ref['cbc:ID'];
                const key = `${docType}-${docId}`;

                // ERROR 2365 - Documento duplicado
                if (seen.has(key)) {
                    errors.push({
                        code: '2365',
                        message: `El documento ${key} está duplicado en AdditionalDocumentReference`,
                    });
                }
                seen.add(key);

                // OBSERV 4010 - Formato de ID
                if (docId && docId.length > 100) {
                    warnings.push({
                        code: '4010',
                        message: `El ID de documento adicional no debe exceder 100 caracteres`,
                    });
                }

                // OBSERV 4009 - Tipo de documento
                if (docType && !/^(0[145]|99)$/.test(docType)) {
                    warnings.push({
                        code: '4009',
                        message: `El tipo de documento adicional debe ser 01, 04, 05 o 99, se encontró: ${docType}`,
                    });
                }
            }
        }
    }

    // ========== VALIDACIÓN DE LÍNEAS DE DETALLE ==========
    private validateInvoiceLines(
        invoice: any,
        errors: ValidationError[],
        warnings: ValidationError[],
    ): void {
        const lines = this.getInvoiceLines(invoice);

        if (lines.length === 0) {
            errors.push({
                code: '009',
                message: 'No se encontraron líneas de detalle',
            });
            return;
        }

        const lineIds = new Set();

        lines.forEach((line: any, idx: number) => {
            const lineNumber = idx + 1;
            const lineId = line['cbc:ID']?._ || line['cbc:ID'];

            // ERROR 2023 - Formato de ID
            if (!lineId || !/^(?!0*$)\d{1,3}$/.test(lineId)) {
                errors.push({
                    code: '2023',
                    message: `Error en la línea ${lineNumber}: El formato del ID debe ser numérico de hasta 3 dígitos`,
                });
            }

            // ERROR 2752 - ID duplicado
            if (lineId && lineIds.has(lineId)) {
                errors.push({
                    code: '2752',
                    message: `Error en la línea ${lineNumber}: El ID ${lineId} está duplicado`,
                });
            }
            lineIds.add(lineId);

            // ERROR 2883 - Unidad de medida
            const quantity = line['cbc:InvoicedQuantity'];
            if (quantity && !quantity['@']?.unitCode) {
                errors.push({
                    code: '2883',
                    message: `Error en la línea ${lineNumber}: No existe el atributo unitCode en InvoicedQuantity`,
                });
            }

            // ERROR 2024, 2025 - Cantidad
            const qtyValue = quantity?._ || quantity;
            if (!qtyValue) {
                errors.push({
                    code: '2024',
                    message: `Error en la línea ${lineNumber}: No existe el Tag InvoicedQuantity`,
                });
            } else if (!/^[0-9]{1,12}(\.[0-9]{1,10})?$/.test(qtyValue)) {
                errors.push({
                    code: '2025',
                    message: `Error en la línea ${lineNumber}: El formato de InvoicedQuantity debe ser decimal de 12 enteros y hasta 10 decimales`,
                });
            }

            // ERROR 2026, 2027 - Descripción
            const description =
                line['cac:Item']?.['cbc:Description']?._ ||
                line['cac:Item']?.['cbc:Description'];
            if (!description) {
                warnings.push({
                    code: '2026',
                    message: `Error en la línea ${lineNumber}: No existe el Tag Description`,
                });
            } else if (description.length > 250) {
                warnings.push({
                    code: '2027',
                    message: `Error en la línea ${lineNumber}: La descripción no debe exceder 250 caracteres`,
                });
            }

            // ERROR 2068, 2369 - Precio unitario
            const priceAmount =
                line['cac:Price']?.['cbc:PriceAmount']?._ ||
                line['cac:Price']?.['cbc:PriceAmount'];
            if (!priceAmount) {
                errors.push({
                    code: '2068',
                    message: `Error en la línea ${lineNumber}: No existe el Tag PriceAmount`,
                });
            } else if (!/^-?\d{1,12}(\.\d{1,10})?$/.test(priceAmount)) {
                errors.push({
                    code: '2369',
                    message: `Error en la línea ${lineNumber}: El formato de PriceAmount debe ser decimal de 12 enteros y hasta 10 decimales`,
                });
            }

            // ERROR 2370 - Valor de venta
            const lineExtension =
                line['cbc:LineExtensionAmount']?._ || line['cbc:LineExtensionAmount'];
            if (!lineExtension) {
                errors.push({
                    code: '2370',
                    message: `Error en la línea ${lineNumber}: No existe el Tag LineExtensionAmount`,
                });
            } else if (!/^-?\d{1,12}(\.\d{1,2})?$/.test(lineExtension)) {
                errors.push({
                    code: '2370',
                    message: `Error en la línea ${lineNumber}: El formato de LineExtensionAmount debe ser decimal de 12 enteros y hasta 2 decimales`,
                });
            }

            // ERROR 2042 - Debe existir tributo IGV (1000)
            const taxSubtotals = this.getTaxSubtotals(line);
            const hasIGV = taxSubtotals.some(
                (tax: any) =>
                    (tax['cac:TaxCategory']?.['cac:TaxScheme']?.['cbc:ID']?._ ||
                        tax['cac:TaxCategory']?.['cac:TaxScheme']?.['cbc:ID']) === '1000',
            );
            if (!hasIGV) {
                warnings.push({
                    code: '2042',
                    message: `Error en la línea ${lineNumber}: Debe existir un tributo con ID 1000 (IGV)`,
                });
            }
        });
    }

    // ========== VALIDACIÓN DE TOTALES ==========
    private validateTotals(
        invoice: any,
        errors: ValidationError[],
        warnings: ValidationError[],
    ): void {
        const legalMonetaryTotal = invoice['cac:LegalMonetaryTotal'];

        if (!legalMonetaryTotal) {
            errors.push({
                code: '2062',
                message: 'No existe el Tag LegalMonetaryTotal',
            });
            return;
        }

        // ERROR 2062 - PayableAmount
        const payableAmount =
            legalMonetaryTotal['cbc:PayableAmount']?._ ||
            legalMonetaryTotal['cbc:PayableAmount'];
        if (!payableAmount) {
            errors.push({
                code: '2062',
                message: 'No existe el Tag PayableAmount',
            });
        } else if (!/^-?\d{1,12}(\.\d{1,2})?$/.test(payableAmount)) {
            errors.push({
                code: '2062',
                message:
                    'El formato de PayableAmount debe ser decimal de 12 enteros y hasta 2 decimales',
            });
        }

        // OBSERV 4027 - Verificar suma de totales
        this.validateTotalSum(invoice, parseFloat(payableAmount), warnings);
    }

    private validateTotalSum(
        invoice: any,
        payableAmount: number,
        warnings: ValidationError[],
    ): void {
        const additionalInfo =
            invoice['ext:UBLExtensions']?.['ext:UBLExtension']?.[
            'ext:ExtensionContent'
            ]?.['sac:AdditionalInformation'];
        if (!additionalInfo) return;

        const monetaryTotals = additionalInfo['sac:AdditionalMonetaryTotal'];
        if (!monetaryTotals) return;

        const totals = Array.isArray(monetaryTotals)
            ? monetaryTotals
            : [monetaryTotals];

        let totalGravada = 0;
        let totalInafecta = 0;
        let totalExonerada = 0;

        for (const total of totals) {
            const id = total['cbc:ID']?._ || total['cbc:ID'];
            const amount = parseFloat(
                total['cbc:PayableAmount']?._ || total['cbc:PayableAmount'] || '0',
            );

            if (id === '1001') totalGravada = amount;
            if (id === '1002') totalInafecta = amount;
            if (id === '1003') totalExonerada = amount;
        }

        const igv = this.getTaxAmount(invoice, '1000');
        const isc = this.getTaxAmount(invoice, '2000');

        const calculatedTotal =
            totalGravada + totalInafecta + totalExonerada + igv + isc;

        // Tolerancia de +/- 1
        if (Math.abs(calculatedTotal - payableAmount) > 1) {
            warnings.push({
                code: '4027',
                message: `La suma de totales (${calculatedTotal.toFixed(2)}) difiere del importe total (${payableAmount.toFixed(2)}) en más de 1 sol`,
            });
        }
    }

    // ========== VALIDACIÓN DE TRIBUTOS ==========
    private validateTaxes(invoice: any, errors: ValidationError[]): void {
        const taxTotals = invoice['cac:TaxTotal'];
        if (!taxTotals) return;

        const totals = Array.isArray(taxTotals) ? taxTotals : [taxTotals];

        for (const taxTotal of totals) {
            const taxSubtotals = taxTotal['cac:TaxSubtotal'];
            if (!taxSubtotals) continue;

            const subtotals = Array.isArray(taxSubtotals)
                ? taxSubtotals
                : [taxSubtotals];

            const taxIds = new Set();

            for (const subtotal of subtotals) {
                const taxScheme = subtotal['cac:TaxCategory']?.['cac:TaxScheme'];
                const taxId = taxScheme?.['cbc:ID']?._ || taxScheme?.['cbc:ID'];

                // ERROR 2352 - Tributo duplicado
                if (taxId && taxIds.has(taxId)) {
                    errors.push({
                        code: '2352',
                        message: `El tributo con ID ${taxId} está duplicado en la cabecera`,
                    });
                }
                taxIds.add(taxId);

                // ERROR 2051, 2052 - ID del tributo
                if (!taxId) {
                    errors.push({
                        code: '2052',
                        message: 'No existe el Tag ID del tributo en TaxScheme',
                    });
                }

                // ERROR 2054 - Nombre del tributo
                const taxName = taxScheme?.['cbc:Name']?._ || taxScheme?.['cbc:Name'];
                if (!taxName) {
                    errors.push({
                        code: '2054',
                        message: 'No existe el Tag Name del tributo en TaxScheme',
                    });
                }

                // ERROR 2057 - Validar IGV
                if (taxId === '1000') {
                    const taxTypeCode =
                        taxScheme?.['cbc:TaxTypeCode']?._ || taxScheme?.['cbc:TaxTypeCode'];
                    if (taxName !== 'IGV' && taxName !== 'IVAP') {
                        errors.push({
                            code: '2057',
                            message:
                                'Si el tributo es IGV (1000), el nombre debe ser "IGV" o "IVAP"',
                        });
                    }
                    if (taxTypeCode !== 'VAT') {
                        errors.push({
                            code: '2057',
                            message:
                                'Si el tributo es IGV (1000), el TaxTypeCode debe ser "VAT"',
                        });
                    }
                }

                // ERROR 2058 - Validar ISC
                if (taxId === '2000') {
                    const taxTypeCode =
                        taxScheme?.['cbc:TaxTypeCode']?._ || taxScheme?.['cbc:TaxTypeCode'];
                    if (taxName !== 'ISC') {
                        errors.push({
                            code: '2058',
                            message: 'Si el tributo es ISC (2000), el nombre debe ser "ISC"',
                        });
                    }
                    if (taxTypeCode !== 'EXC') {
                        errors.push({
                            code: '2058',
                            message:
                                'Si el tributo es ISC (2000), el TaxTypeCode debe ser "EXC"',
                        });
                    }
                }
            }
        }
    }

    // ========== VALIDACIÓN DE INFORMACIÓN ADICIONAL ==========
    private validateAdditionalInfo(
        invoice: any,
        errors: ValidationError[],
        warnings: ValidationError[],
    ): void {
        const additionalInfo =
            invoice['ext:UBLExtensions']?.['ext:UBLExtension']?.[
            'ext:ExtensionContent'
            ]?.['sac:AdditionalInformation'];

        if (!additionalInfo) return;

        // ERROR 2427 - No debe repetirse AdditionalInformation
        const allAdditionalInfo =
            invoice['ext:UBLExtensions']?.['ext:UBLExtension'];
        if (Array.isArray(allAdditionalInfo)) {
            const count = allAdditionalInfo.filter(
                (ext: any) =>
                    ext['ext:ExtensionContent']?.['sac:AdditionalInformation'],
            ).length;
            if (count > 1) {
                errors.push({
                    code: '2427',
                    message: 'El Tag AdditionalInformation no debe repetirse',
                });
            }
        }

        // Validar AdditionalMonetaryTotal
        const monetaryTotals = additionalInfo['sac:AdditionalMonetaryTotal'];
        if (monetaryTotals) {
            const totals = Array.isArray(monetaryTotals)
                ? monetaryTotals
                : [monetaryTotals];

            // ERROR 2047 - Debe existir al menos uno de los tipos requeridos
            const requiredTypes = ['1001', '1002', '1003', '1004', '3001'];
            const hasRequired = totals.some((total: any) => {
                const id = total['cbc:ID']?._ || total['cbc:ID'];
                return requiredTypes.includes(id);
            });

            if (!hasRequired) {
                errors.push({
                    code: '2047',
                    message:
                        'Debe existir al menos un AdditionalMonetaryTotal con ID: 1001, 1002, 1003, 1004 o 3001',
                });
            }

            // ERROR 2406 - IDs no duplicados
            const seenIds = new Set();
            for (const total of totals) {
                const id = total['cbc:ID']?._ || total['cbc:ID'];
                if (seenIds.has(id)) {
                    errors.push({
                        code: '2406',
                        message: `El AdditionalMonetaryTotal con ID ${id} está duplicado`,
                    });
                }
                seenIds.add(id);

                // ERROR 2043 - Formato de PayableAmount
                const amount =
                    total['cbc:PayableAmount']?._ || total['cbc:PayableAmount'];
                if (!amount) {
                    errors.push({
                        code: '2043',
                        message: `No existe PayableAmount en AdditionalMonetaryTotal ID ${id}`,
                    });
                } else if (!/^-?\d{1,12}(\.\d{1,2})?$/.test(amount)) {
                    errors.push({
                        code: '2043',
                        message: `El formato de PayableAmount en AdditionalMonetaryTotal ID ${id} debe ser decimal de 12 enteros y hasta 2 decimales`,
                    });
                }

                // Validaciones de Percepción (2001)
                if (id === '2001') {
                    this.validatePercepcion(total, errors, warnings);
                }
            }
        }

        // Validar AdditionalProperty
        const additionalProperties = additionalInfo['sac:AdditionalProperty'];
        if (additionalProperties) {
            const properties = Array.isArray(additionalProperties)
                ? additionalProperties
                : [additionalProperties];

            // ERROR 2407 - IDs no duplicados
            const propertyIds = [
                '1000',
                '1001',
                '1002',
                '2000',
                '2001',
                '2002',
                '2003',
            ];
            const counts: Record<string, number> = {};

            for (const prop of properties) {
                const id = prop['cbc:ID']?._ || prop['cbc:ID'];
                if (propertyIds.includes(id)) {
                    counts[id] = (counts[id] || 0) + 1;
                }

                // ERROR 2366 - Formato de ID
                if (id && !/^\d{4}$/.test(id)) {
                    warnings.push({
                        code: '2366',
                        message: `El formato del ID de AdditionalProperty debe ser numérico de 4 dígitos, se encontró: ${id}`,
                    });
                }

                // ERROR 2066 - Formato de Value
                const value = prop['cbc:Value']?._ || prop['cbc:Value'];
                if (value && value.length > 1000) {
                    errors.push({
                        code: '2066',
                        message: `El valor de AdditionalProperty no debe exceder 1000 caracteres`,
                    });
                }
            }

            for (const [id, count] of Object.entries(counts)) {
                if (count > 1) {
                    errors.push({
                        code: '2407',
                        message: `El AdditionalProperty con ID ${id} está duplicado`,
                    });
                }
            }
        }

        // OBSERV 4042 - Validar SUNATTransaction
        const transaction = additionalInfo['sac:SUNATTransaction'];
        if (transaction) {
            const transactionId = transaction['cbc:ID']?._ || transaction['cbc:ID'];
            if (transactionId) {
                // Validar contra catálogo 17 (aquí deberías implementar la validación real)
                warnings.push({
                    code: '4042',
                    message: `Validar que el tipo de operación ${transactionId} exista en el catálogo 17`,
                });
            }
        }
    }

    // ========== VALIDACIÓN DE PERCEPCIÓN ==========
    private validatePercepcion(
        total: any,
        errors: ValidationError[],
        warnings: ValidationError[],
    ): void {
        // ERROR 2784 - Régimen de percepción
        const schemeId = total['cbc:ID']?.['@']?.schemeID;
        if (!schemeId) {
            warnings.push({
                code: '2784',
                message: 'No existe el atributo schemeID en el ID de percepción',
            });
        }

        // ERROR 2785, 2786 - Base imponible
        const referenceAmount =
            total['sac:ReferenceAmount']?._ || total['sac:ReferenceAmount'];
        if (!referenceAmount) {
            warnings.push({
                code: '2785',
                message: 'No existe ReferenceAmount en percepción',
            });
        } else {
            const refAmount = parseFloat(referenceAmount);
            if (refAmount <= 0) {
                warnings.push({
                    code: '2785',
                    message: 'ReferenceAmount debe ser mayor a cero',
                });
            }
            if (!/^(?!(^0+(\.0+)?$))(\d{1,12}(\.\d{1,2})?)$/.test(referenceAmount)) {
                warnings.push({
                    code: '2786',
                    message:
                        'El formato de ReferenceAmount debe ser decimal de 12 enteros y hasta 2 decimales',
                });
            }
        }

        // ERROR 2788 - Moneda debe ser PEN
        const refCurrency = total['sac:ReferenceAmount']?.['@']?.currencyID;
        if (refCurrency && refCurrency !== 'PEN') {
            warnings.push({
                code: '2788',
                message: 'La moneda de ReferenceAmount debe ser PEN',
            });
        }

        // ERROR 2789, 2790 - Monto de percepción
        const payableAmount =
            total['cbc:PayableAmount']?._ || total['cbc:PayableAmount'];
        if (!payableAmount) {
            warnings.push({
                code: '2789',
                message: 'No existe PayableAmount en percepción',
            });
        } else {
            const payAmount = parseFloat(payableAmount);
            if (payAmount <= 0) {
                warnings.push({
                    code: '2789',
                    message: 'PayableAmount de percepción debe ser mayor a cero',
                });
            }
            if (!/^(?!(^0+(\.0+)?$))(\d{1,12}(\.\d{1,2})?)$/.test(payableAmount)) {
                warnings.push({
                    code: '2790',
                    message:
                        'El formato de PayableAmount debe ser decimal de 12 enteros y hasta 2 decimales',
                });
            }
        }

        // ERROR 2792 - Moneda debe ser PEN
        const payCurrency = total['cbc:PayableAmount']?.['@']?.currencyID;
        if (payCurrency && payCurrency !== 'PEN') {
            warnings.push({
                code: '2792',
                message: 'La moneda de PayableAmount de percepción debe ser PEN',
            });
        }

        // ERROR 2793, 2794 - Total con percepción
        const totalAmount = total['sac:TotalAmount']?._ || total['sac:TotalAmount'];
        if (!totalAmount) {
            warnings.push({
                code: '2793',
                message: 'No existe TotalAmount en percepción',
            });
        } else {
            const totAmount = parseFloat(totalAmount);
            if (totAmount <= 0) {
                warnings.push({
                    code: '2793',
                    message: 'TotalAmount de percepción debe ser mayor a cero',
                });
            }
            if (!/^(?!(^0+(\.0+)?$))(\d{1,12}(\.\d{1,2})?)$/.test(totalAmount)) {
                warnings.push({
                    code: '2794',
                    message:
                        'El formato de TotalAmount debe ser decimal de 12 enteros y hasta 2 decimales',
                });
            }
        }

        // ERROR 2796 - Moneda debe ser PEN
        const totalCurrency = total['sac:TotalAmount']?.['@']?.currencyID;
        if (totalCurrency && totalCurrency !== 'PEN') {
            warnings.push({
                code: '2796',
                message: 'La moneda de TotalAmount de percepción debe ser PEN',
            });
        }

        // ERROR 2799 - Validar cálculo
        if (referenceAmount && payableAmount && totalAmount) {
            const ref = parseFloat(referenceAmount);
            const pay = parseFloat(payableAmount);
            const tot = parseFloat(totalAmount);
            const calculated = Math.round((ref + pay) * 100) / 100;

            if (calculated !== tot) {
                warnings.push({
                    code: '2799',
                    message: `TotalAmount (${tot}) debe ser igual a ReferenceAmount + PayableAmount (${calculated})`,
                });
            }
        }
    }

    // ========== VALIDACIÓN DE ANTICIPOS ==========
    private validatePrepaidPayments(
        invoice: any,
        errors: ValidationError[],
        warnings: ValidationError[],
    ): void {
        const prepaidPayments = invoice['cac:PrepaidPayment'];
        if (!prepaidPayments) return;

        const payments = Array.isArray(prepaidPayments)
            ? prepaidPayments
            : [prepaidPayments];

        let totalPrepaid = 0;
        let hasType02 = false;

        payments.forEach((payment: any, idx: number) => {
            const position = idx + 1;
            const schemeId = payment['cbc:ID']?.['@']?.schemeID;
            const docId = payment['cbc:ID']?._ || payment['cbc:ID'];
            const paidAmount =
                payment['cbc:PaidAmount']?._ || payment['cbc:PaidAmount'];
            const instructionId =
                payment['cbc:InstructionID']?._ || payment['cbc:InstructionID'];
            const instructionScheme = payment['cbc:InstructionID']?.['@']?.schemeID;

            // OBSERV 2504 - Debe existir ID si existe PaidAmount
            if (paidAmount && !docId) {
                warnings.push({
                    code: '2504',
                    message: `Anticipo ${position}: Si existe monto, debe existir el ID del documento`,
                });
            }

            // OBSERV 2505 - Tipo de comprobante debe ser 02 o 03
            if (schemeId && schemeId !== '02' && schemeId !== '03') {
                warnings.push({
                    code: '2505',
                    message: `Anticipo ${position}: El tipo de comprobante debe ser 02 (Factura) o 03 (Boleta), se encontró: ${schemeId}`,
                });
            }

            // OBSERV 2521 - Formato del ID según tipo
            if (schemeId === '02' && docId) {
                if (
                    !/^(([F][A-Z0-9]{3}-[0-9]{1,8})|((E001)-[0-9]{1,8})|([0-9]{1,4}-[0-9]{1,8}))$/.test(
                        docId,
                    )
                ) {
                    warnings.push({
                        code: '2521',
                        message: `Anticipo ${position}: Formato de ID incorrecto para Factura`,
                    });
                }
            }

            if (schemeId === '03' && docId) {
                if (
                    !/^(([B][A-Z0-9]{3}-[0-9]{1,8})|([F][A-Z0-9]{3}-[0-9]{1,8})|(E001-[0-9]{1,8})|(EB01-[0-9]{1,8})|([0-9]{1,4}-[0-9]{1,8}))$/.test(
                        docId,
                    )
                ) {
                    warnings.push({
                        code: '2521',
                        message: `Anticipo ${position}: Formato de ID incorrecto para Boleta`,
                    });
                }
            }

            // OBSERV 2503 - Monto debe ser mayor a 0
            if (paidAmount) {
                const amount = parseFloat(paidAmount);
                if (amount <= 0) {
                    warnings.push({
                        code: '2503',
                        message: `Anticipo ${position}: El monto debe ser mayor a cero`,
                    });
                }
                if (schemeId === '02') {
                    totalPrepaid += amount;
                    hasType02 = true;
                }
            }

            // OBSERV 2529 - RUC del emisor
            if (instructionId && !/^(?!(0)0+$)[0-9]{11}$/.test(instructionId)) {
                warnings.push({
                    code: '2529',
                    message: `Anticipo ${position}: El RUC del emisor debe ser numérico de 11 dígitos`,
                });
            }

            // OBSERV 2520 - Tipo de documento debe ser 6 (RUC)
            if (instructionScheme && instructionScheme !== '6') {
                warnings.push({
                    code: '2520',
                    message: `Anticipo ${position}: El tipo de documento del emisor debe ser 6 (RUC)`,
                });
            }
        });

        // ERROR 2509 - Suma de anticipos tipo 02
        const prepaidAmountTag =
            invoice['cac:LegalMonetaryTotal']?.['cbc:PrepaidAmount']?._ ||
            invoice['cac:LegalMonetaryTotal']?.['cbc:PrepaidAmount'];

        if (hasType02 && prepaidAmountTag) {
            const declared = parseFloat(prepaidAmountTag);
            if (Math.abs(totalPrepaid - declared) > 0.01) {
                warnings.push({
                    code: '2509',
                    message: `La suma de anticipos (${totalPrepaid}) debe ser igual a PrepaidAmount (${declared})`,
                });
            }
        }

        // ERROR 2508 - Si no hay tipo 02, PrepaidAmount debe ser 0
        if (!hasType02 && prepaidAmountTag) {
            const declared = parseFloat(prepaidAmountTag);
            if (declared > 0) {
                warnings.push({
                    code: '2508',
                    message: `Si no existen anticipos tipo 02, PrepaidAmount debe ser 0`,
                });
            }
        }
    }

    // ========== MÉTODOS AUXILIARES ==========

    private getInvoiceLines(invoice: any): any[] {
        const lines = invoice['cac:InvoiceLine'];
        if (!lines) return [];
        return Array.isArray(lines) ? lines : [lines];
    }

    private getTaxSubtotals(line: any): any[] {
        const taxTotals = line['cac:TaxTotal'];
        if (!taxTotals) return [];

        const totals = Array.isArray(taxTotals) ? taxTotals : [taxTotals];
        const subtotals: any[] = [];

        for (const total of totals) {
            const subs = total['cac:TaxSubtotal'];
            if (subs) {
                subtotals.push(...(Array.isArray(subs) ? subs : [subs]));
            }
        }

        return subtotals;
    }

    private getTaxAmount(invoice: any, taxId: string): number {
        const taxTotals = invoice['cac:TaxTotal'];
        if (!taxTotals) return 0;

        const totals = Array.isArray(taxTotals) ? taxTotals : [taxTotals];

        for (const total of totals) {
            const subtotals = total['cac:TaxSubtotal'];
            if (!subtotals) continue;

            const subs = Array.isArray(subtotals) ? subtotals : [subtotals];

            for (const sub of subs) {
                const id =
                    sub['cac:TaxCategory']?.['cac:TaxScheme']?.['cbc:ID']?._ ||
                    sub['cac:TaxCategory']?.['cac:TaxScheme']?.['cbc:ID'];

                if (id === taxId) {
                    const amount = sub['cbc:TaxAmount']?._ || sub['cbc:TaxAmount'];
                    return parseFloat(amount || '0');
                }
            }
        }

        return 0;
    }
}
