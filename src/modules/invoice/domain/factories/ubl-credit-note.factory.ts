
import { DocumentNumber } from "../value-objects/document-number.vo";
import { getCurrentIssueDateTime } from "src/utils/date.utils";
import { InvoiceLineEntity } from "../entities/invoice-line.entity";
import { DiscrepancyResponseDto, RelatedDocumentDto } from "../../application/dtos/requests/credit-note-request.dto";
import { calculateInvoiceTotals, CalculatedItem } from "../value-objects/invoices-functions.vo";
import { Creditnotetype } from "src/schemas/xsd/2.1/maindoc/UBL_CreditNote_2.1";

export class UBLCreditNoteFactory {
    static create(
        documentNumber: DocumentNumber,
        branch: any,
        customer: any,
        items: InvoiceLineEntity[],
        taxRate: number = 18,
        discrepancyResponse?: DiscrepancyResponseDto,
        relatedDocument?: RelatedDocumentDto
    ): Creditnotetype {
        const { issuedate, issuetime } = getCurrentIssueDateTime();
        const totals = calculateInvoiceTotals(items, taxRate);

        // Construct CreditNote as a plain object to ensure correct property casing for serializer
        const creditNote: any = {
            UBLExtensions: {
                UBLExtension: [{ ExtensionContent: {} }]
            },
            UBLVersionID: { value: '2.1' },
            CustomizationID: { value: '2.0' },
            ProfileID: {
                value: '0101',
                schemeName: 'SUNAT:Identificador de Tipo de Operación',
                schemeAgencyName: 'PE:SUNAT',
                schemeURI: 'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo17'
            },
            ID: { value: documentNumber.fullNumber },
            IssueDate: { value: issuedate },
            IssueTime: { value: issuetime },
            DocumentCurrencyCode: {
                value: 'PEN',
                listID: 'ISO 4217 Alpha',
                listAgencyName: 'United Nations Economic Commission for Europe',
                listName: 'Currency',
            },
            DiscrepancyResponse: discrepancyResponse ? [{
                ReferenceID: { value: discrepancyResponse.referenceID },
                ResponseCode: { value: discrepancyResponse.responseCode },
                Description: [{ value: discrepancyResponse.description }]
            }] : undefined,
            BillingReference: relatedDocument ? [{
                InvoiceDocumentReference: {
                    ID: { value: relatedDocument.documentNumber },
                    DocumentTypeCode: { value: relatedDocument.documentType },
                }
            }] : undefined,
            AccountingSupplierParty: {
                Party: {
                    PartyIdentification: [{
                        ID: { value: branch.company.numeroDocumento, schemeID: '6', schemeName: 'Documento de Identidad', schemeAgencyName: 'PE:SUNAT' }
                    }],
                    PartyName: [{
                        Name: { value: branch.company.nombreComercial }
                    }],
                    PartyTaxScheme: [{
                        RegistrationName: { value: branch.company.razonSocial },
                        CompanyID: { value: branch.company.numeroDocumento, schemeID: '6', schemeName: 'SUNAT', schemeAgencyName: 'PE:SUNAT', schemeURI: 'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo06' },
                        TaxScheme: {
                            ID: { value: branch.company.numeroDocumento, schemeID: '6', schemeName: 'SUNAT:Identificador de Documento de Identidad', schemeAgencyName: 'PE:SUNAT', schemeDataURI: 'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo06' }
                        }
                    }],
                    PartyLegalEntity: [{
                        RegistrationName: { value: branch.company.razonSocial },
                        RegistrationAddress: {
                            ID: { value: branch.company.ubigeo || '', schemeName: 'Ubigeos', schemeAgencyName: 'PE:INEI' },
                            AddressTypeCode: { value: '0000', listAgencyName: 'PE:SUNAT', listName: 'Establecimientos anexos' },
                            CityName: { value: 'LIMA' },
                            CountrySubentity: { value: 'LIMA' },
                            District: { value: 'MIRAFLORES' },
                            AddressLine: [{ Line: { value: branch.direccion || 'SIN DIRECCION' } }],
                            Country: { IdentificationCode: { value: 'PE', listID: 'ISO 3166-1', listAgencyName: 'United Nations Economic Commission for Europe', listName: 'Country' } }
                        }
                    }]
                }
            },
            AccountingCustomerParty: {
                Party: {
                    PartyIdentification: [{
                        ID: { value: customer.documentNumber, schemeID: customer.documentType || '6', schemeName: 'Documento de Identidad', schemeAgencyName: 'PE:SUNAT' }
                    }],
                    PartyLegalEntity: [{
                        RegistrationName: { value: customer.name }
                    }]
                }
            },
            TaxTotal: [{
                TaxAmount: { value: totals.mtoIgv, currencyID: 'PEN' },
                TaxSubtotal: [{
                    TaxableAmount: { value: totals.mtoOperGravadas, currencyID: 'PEN' },
                    TaxAmount: { value: totals.mtoIgv, currencyID: 'PEN' },
                    TaxCategory: {
                        ID: { value: 'S' }, // Mandatory. Default to Standard for now.
                        Percent: { value: 18 },
                        TaxExemptionReasonCode: { value: '10' },
                        TaxScheme: {
                            ID: { value: '1000', schemeID: 'UN/ECE 5153', schemeName: 'Tax Scheme Identifier', schemeAgencyName: 'United Nations Economic Commission for Europe' },
                            Name: { value: 'IGV' },
                            TaxTypeCode: { value: 'VAT' }
                        }
                    }
                }]
            }],
            LegalMonetaryTotal: {
                AllowanceTotalAmount: { value: 0, currencyID: 'PEN' },
                ChargeTotalAmount: { value: 0, currencyID: 'PEN' },
                PrepaidAmount: { value: 0, currencyID: 'PEN' },
                PayableAmount: { value: totals.mtoImpVenta, currencyID: 'PEN' } // Must be last
            },
            CreditNoteLine: totals.items.map((item: CalculatedItem, index: number) => {
                const qty = parseFloat(item.cantidad);
                const subTotal = item.subtotal;
                const taxAmount = item.valor_igv;
                const priceAmount = parseFloat(item.mtoPrecioUnitario);
                const unitValue = parseFloat((subTotal / qty).toFixed(10));

                return {
                    ID: { value: (index + 1).toString() },
                    CreditedQuantity: { value: qty, unitCode: item.unidad },
                    LineExtensionAmount: { value: subTotal, currencyID: 'PEN' },
                    PricingReference: {
                        AlternativeConditionPrice: [{
                            PriceAmount: { value: priceAmount, currencyID: 'PEN' },
                            PriceTypeCode: { value: '01' }
                        }]
                    },
                    TaxTotal: [{
                        TaxAmount: { value: taxAmount, currencyID: 'PEN' },
                        TaxSubtotal: [{
                            TaxableAmount: { value: subTotal, currencyID: 'PEN' },
                            TaxAmount: { value: taxAmount, currencyID: 'PEN' },
                            TaxCategory: {
                                ID: { value: item.tipo_afectacion_igv === '10' ? 'S' : 'E' }, // Rudimentary mapping
                                Percent: { value: 18 },
                                TaxExemptionReasonCode: { value: item.tipo_afectacion_igv || '10' },
                                TaxScheme: {
                                    ID: { value: '1000', schemeID: 'UN/ECE 5153', schemeName: 'Tax Scheme Identifier', schemeAgencyName: 'United Nations Economic Commission for Europe' },
                                    Name: { value: 'IGV' },
                                    TaxTypeCode: { value: 'VAT' }
                                }
                            }
                        }]
                    }],
                    Item: {
                        Description: [{ value: item.producto }],
                        SellersItemIdentification: {
                            ID: { value: item.codigo_producto || 'NIU' }
                        }
                    },
                    Price: {
                        PriceAmount: { value: unitValue, currencyID: 'PEN' }
                    }
                };
            })
        };

        return creditNote;
    }
}

