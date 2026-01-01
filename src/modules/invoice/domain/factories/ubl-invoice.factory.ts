
import { renameKeysDeep, round2 } from "src/utils/invoices.utils";
import { InvoiceLineEntity } from "../entities/invoice-line.entity";
import { DocumentNumber } from "../value-objects/document-number.vo";
import { getCurrentIssueDateTime } from "src/utils/date.utils";
import { TaxCalculation } from "../value-objects/tax-calculation.vo";
import { Invoicetype, InvoicetypeClass } from "src/schemas/xsd/2.1/maindoc/UBL_Invoice_2.1";
import { UblextensionstypeClass } from "src/schemas/xsd/2.1/common/UBL_CommonExtensionComponents_2.1";
import { AmounttypeClass, CustomizationidtypeClass, DescriptiontypeClass, DocumentcurrencycodetypeClass, Idtype, Issuedatetype, Issuetimetype, LinecountnumerictypeClass, NotetypeClass, Paymentduedatetype, PaymentduedatetypeClass, Paymentmeansidtype, PaymentmeansidtypeClass, ProfileidtypeClass, UblversionidtypeClass } from "src/schemas/xsd/2.1/common/UBL_CommonBasicComponents_2.1";
import { AddresslinetypeClass, CommodityclassificationtypeClass, CustomerpartytypeClass, InvoicelinetypeClass, MonetarytotaltypeClass, PaymenttermstypeClass, SupplierpartytypeClass, TaxtotaltypeClass } from "src/schemas/xsd/2.1/common/UBL_CommonAggregateComponents_2.1";
import { Leyenda } from "../interfaces/leyenda.interface";
import { PaymentTypeEnum } from "src/utils/enums/invoice.enums";
import { UBLPaymentInstallment, UBLAmount, UBLPaymentDueDate } from "../types/ubl.types";

export class UBLInvoiceFactory {
  static createFromRequest(
    documentNumber: DocumentNumber,
    taxCalculation: TaxCalculation,
    branch: any,
    customer: any,
    items: InvoiceLineEntity[],
    taxRate: number = 18,
    operationType: string,
    paymentType: PaymentTypeEnum = PaymentTypeEnum.CONTADO,
    paymentInstallments?: UBLPaymentInstallment[],
    leyendas?: Leyenda[], // Leyendas guardadas
  ): Invoicetype {
    const invoice = new InvoicetypeClass();


    // ============================================
    // 1️⃣ UBL EXTENSIONS
    // ============================================
    invoice.ublextensions = new UblextensionstypeClass({
      ublextension: [
        {
          extensioncontent: {},
        },
      ],
    });


    // ============================================
    // 2️⃣ UBL VERSION & CUSTOMIZATION
    // ============================================
    invoice.ublversionid = new UblversionidtypeClass({ value: '2.1' });

    invoice.customizationid = new CustomizationidtypeClass({
      value: '2.0',
      schemeName: 'Tipo de Operacion',
      schemeAgencyName: 'PE:SUNAT',
      schemeURI: 'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo51',
    });

    invoice.profileid = new ProfileidtypeClass({
      schemeName: 'Tipo de Operación',
      schemeAgencyName: 'PE:SUNAT',
      schemeURI: 'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo17',
    });

    // ============================================
    // 3️⃣ DOCUMENT ID & DATES
    // ============================================
    invoice.id = {
      value: documentNumber.fullNumber,
    } as Idtype;

    const { issuedate, issuetime } = getCurrentIssueDateTime();
    invoice.issuedate = { value: issuedate } as Issuedatetype;
    invoice.issuetime = { value: issuetime } as Issuetimetype;
    invoice.duedate = { value: issuedate } as Issuedatetype;

    // ============================================
    // 4️⃣ INVOICE TYPE CODE
    // ============================================
    invoice.invoicetypecode = {
      value: '01',
      listAgencyName: 'PE:SUNAT',
      listName: 'Tipo de Documento',
      listURI: 'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo01',
      listID: '0101',
      name: 'Tipo de Operacion',
    };

    // ============================================
    // 4️⃣.1️⃣ LEGENDS (NOTES)
    // ============================================
    if (leyendas && leyendas.length > 0) {
      invoice.note = leyendas.map((leyenda) => ({
        value: leyenda.value,
        languageLocaleID: leyenda.code,
      } as any));
    }

    // ============================================
    // 5️⃣ CURRENCY
    // ============================================
    invoice.documentcurrencycode = new DocumentcurrencycodetypeClass({
      value: 'PEN',
      listID: 'ISO 4217 Alpha',
      listName: 'Currency',
      listAgencyName: 'United Nations Economic Commission for Europe',
    });

    // ============================================
    // 6️⃣ LINE COUNT
    // ============================================
    invoice.linecountnumeric = new LinecountnumerictypeClass({
      value: items.length.toString(),
    });

    const renameMap = {
      partyname: 'PartyName',
      partyidentification: 'PartyIdentification',
      id: 'ID',
      name: 'Name',
    };

    // ============================================
    // 7️⃣ SIGNATURE
    // ============================================
    invoice.signature = [
      {
        ID: { value: documentNumber.fullNumber },
        SignatoryParty: {
          PartyIdentification: [
            {
              ID: {
                value: branch.company.numeroDocumento || '',
                schemeID: '6',
                schemeName: 'Documento de Identidad',
                schemeAgencyName: 'PE:SUNAT',
              },
            },
          ],
          PartyName: [
            {
              name: { value: branch.company.nombreComercial || '' },
            },
          ],
        },
        DigitalSignatureAttachment: {
          ExternalReference: {
            URI: { value: 'signature' },
          },
        },
      },
    ];

    // ============================================
    // 8️⃣ SUPPLIER PARTY (Emisor)
    // ============================================
    invoice.accountingsupplierparty = new SupplierpartytypeClass({
      party: {
        PartyIdentification: [
          {
            ID: {
              value: branch.company.numeroDocumento || '',
              schemeID: '6',
              schemeName: 'Documento de Identidad',
              schemeAgencyName: 'PE:SUNAT',
            },
          },
        ],
        PartyName: [
          {
            name: { value: branch.company.nombreComercial || '' },
          },
        ],
        PartyTaxScheme: [
          {
            RegistrationName: { value: branch.company.razonSocial || '' },
            CompanyID: {
              value: branch.company.numeroDocumento || '',
              schemeID: '6',
              schemeName: 'SUNAT',
              schemeAgencyName: 'PE:SUNAT',
              schemeURI: 'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo06',
            },
            TaxScheme: {
              ID: {
                value: branch.company.numeroDocumento,
                schemeID: '6',
                schemeName: 'SUNAT:Identificador de Documento de Identidad',
                schemeAgencyName: 'PE:SUNAT',
                schemeDataURI:
                  'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo06',
              },
            },
          },
        ],
        PartyLegalEntity: [
          {
            RegistrationName: {
              value: branch.company.razonSocial || '',
            },
            RegistrationAddress: {
              ID: {
                value: branch.company.ubigeo || '',
                schemeName: 'Ubigeos',
                schemeAgencyName: 'PE:INEI',
              },
              AddressTypeCode: {
                value: '0000',
                listAgencyName: 'PE:SUNAT',
                listName: 'Establecimientos anexos',
              },
              CityName: {
                value: 'LIMA',
              },
              CountrySubentity: {
                value: 'LIMA',
              },
              District: {
                value: 'MIRAFLORES',
              },
              AddressLine: [
                new AddresslinetypeClass({
                  line: {
                    value: branch.direccion || 'SIN DIRECCION',
                  },
                }),
              ],
              Country: {
                IdentificationCode: {
                  value: 'PE',
                  listID: 'ISO 3166-1',
                  listAgencyName:
                    'United Nations Economic Commission for Europe',
                  listName: 'Country',
                },
              },
            },
          },
        ],
      },
    });

    // ============================================
    // 9️⃣ CUSTOMER PARTY (Receptor)
    // ============================================
    invoice.accountingcustomerparty = new CustomerpartytypeClass({
      party: {
        PartyIdentification: [
          {
            ID: {
              value: customer.documentNumber || customer.numero_documento || '',
              schemeID: customer.documentType || '6',
              schemeName: 'Documento de Identidad',
              schemeAgencyName: 'PE:SUNAT',
              schemeURI: 'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo06',
            },
          },
        ],
        PartyName: [
          {
            name: { value: customer.name || customer.razon_social_nombres || '' },
          },
        ],
        PartyTaxScheme: [
          {
            RegistrationName: {
              value: customer.name || customer.razon_social_nombres || '',
            },
            CompanyID: {
              value: customer.documentNumber || customer.numero_documento || '',
              schemeID: customer.documentType || '6',
              schemeName: 'SUNAT',
              schemeAgencyName: 'PE:SUNAT',
              schemeURI: 'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo06',
            },
            TaxScheme: {
              ID: {
                value: customer.documentNumber || customer.numero_documento || '',
                schemeID: customer.documentType || '6',
                schemeName: 'SUNAT:Identificador de Documento de Identidad',
                schemeAgencyName: 'PE:SUNAT',
                schemeURI: 'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo06',
              },
            },
          },
        ],
        PartyLegalEntity: [
          {
            RegistrationName: {
              value: customer.name || customer.razon_social_nombres || '',
            },
            RegistrationAddress: {
              ID: {
                value: branch.company.ubigeo || '',
                schemeName: 'Ubigeos',
                schemeAgencyName: 'PE:INEI',
              },
              AddressTypeCode: {
                value: '0000',
                listAgencyName: 'PE:SUNAT',
                listName: 'Establecimientos anexos',
              },
              CityName: {
                value: customer.ciudad || 'LIMA',
              },
              CountrySubentity: {
                value: customer.provincia || 'LIMA',
              },
              District: {
                value: customer.distrito || 'LIMA',
              },
              AddressLine: [
                new AddresslinetypeClass({
                  line: {
                    value: customer.address || customer.direccion || 'SIN DIRECCION',
                  },
                }),
              ],
              Country: {
                IdentificationCode: {
                  value: 'PE',
                  listID: 'ISO 3166-1',
                  listAgencyName:
                    'United Nations Economic Commission for Europe',
                  listName: 'Country',
                },
              },
            },
          },
        ],
      },
    });

    // ============================================
    // 🔟 PAYMENT TERMS
    // ============================================
    const paymentTerms: any[] = [];

    // Primer PaymentTerms - Forma de pago general
    paymentTerms.push(
      new PaymenttermstypeClass({
        ID: { value: 'FormaPago' } as Idtype,
        PaymentMeansID: [new PaymentmeansidtypeClass({ value: paymentType })],
        amount: (paymentType === PaymentTypeEnum.CREDITO ? {
          value: taxCalculation.total.amount,
          currencyID: 'PEN',
        } : undefined) as any, // UBL usa convención personalizada con 'value'
      }),
    );

    // Si es Crédito y hay cuotas, agregar PaymentTerms por cada cuota
    if (paymentType === PaymentTypeEnum.CREDITO && paymentInstallments && paymentInstallments.length > 0) {
      paymentInstallments.forEach((installment) => {
        paymentTerms.push(
          new PaymenttermstypeClass({
            ID: { value: 'FormaPago' } as Idtype,
            PaymentMeansID: [new PaymentmeansidtypeClass({ value: installment.cuota })],
            amount: {
              value: installment.monto,
              currencyID: installment.moneda || 'PEN',
            } as any,
            paymentduedate: {
              value: new Date(installment.fechaPago).toISOString().split('T')[0],
            } as any,
          } as any),
        );
      });
    }

    invoice.paymentterms = paymentTerms;


    // ============================================
    // 1️⃣1️⃣ TAX TOTALS - Calcular por tipo de afectación
    // ============================================
    // Calcular totales separados para gravados y exonerados
    let totalGravadoBase = 0;
    let totalGravadoIgv = 0;
    let totalExonerado = 0;

    items.forEach((item) => {
      const tipoAfectacion = String(item.tipoIgvCodigo || '10');
      const esExonerado = tipoAfectacion === '20';
      const precioUnitario = item.mtoPrecioUnitario;
      const cantidad = item.cantidad;

      if (esExonerado) {
        totalExonerado += precioUnitario * cantidad;
      } else {
        const precioSinIGV = precioUnitario / (1 + taxRate / 100);
        const subtotal = precioSinIGV * cantidad;
        totalGravadoBase += subtotal;
        totalGravadoIgv += subtotal * (taxRate / 100);
      }
    });

    const taxSubtotals: any[] = [];

    // TaxSubtotal para operaciones gravadas (solo si hay)
    if (totalGravadoBase > 0) {
      taxSubtotals.push({
        TaxableAmount: {
          value: round2(totalGravadoBase),
          currencyID: 'PEN',
        },
        TaxAmount: {
          value: round2(totalGravadoIgv),
          currencyID: 'PEN',
        },
        TaxCategory: {
          ID: {
            value: 'S',
            schemeID: 'UN/ECE 5305',
            schemeAgencyName: 'United Nations Economic Commission for Europe',
          },
          TaxScheme: {
            ID: {
              value: '1000',
              schemeID: 'UN/ECE 5153',
              schemeAgencyID: '6',
            },
            name: { value: 'IGV' },
            TaxTypeCode: { value: 'VAT' },
          },
        },
      });
    }

    // TaxSubtotal para operaciones exoneradas (solo si hay)
    if (totalExonerado > 0) {
      taxSubtotals.push({
        TaxableAmount: {
          value: round2(totalExonerado),
          currencyID: 'PEN',
        },
        TaxAmount: {
          value: 0,
          currencyID: 'PEN',
        },
        TaxCategory: {
          ID: {
            value: 'E',
            schemeID: 'UN/ECE 5305',
            schemeAgencyName: 'United Nations Economic Commission for Europe',
          },
          TaxScheme: {
            ID: {
              value: '9997',
              schemeID: 'UN/ECE 5153',
              schemeAgencyID: '6',
            },
            name: { value: 'EXO' },
            TaxTypeCode: { value: 'VAT' },
          },
        },
      });
    }

    invoice.taxtotal = [
      new TaxtotaltypeClass({
        TaxAmount: {
          value: round2(totalGravadoIgv), // Total IGV (solo gravados)
          currencyID: 'PEN',
        },
        TaxSubtotal: taxSubtotals,
      }),
    ];

    // ============================================
    // 1️⃣2️⃣ MONETARY TOTALS
    // ============================================
    const totalBase = totalGravadoBase + totalExonerado;
    const totalConIgv = totalBase + totalGravadoIgv;

    invoice.legalmonetarytotal = new MonetarytotaltypeClass({
      LineExtensionAmount: {
        value: round2(totalBase),
        currencyID: 'PEN',
      },
      TaxInclusiveAmount: {
        value: round2(totalConIgv),
        currencyID: 'PEN',
      },
      PayableAmount: {
        value: round2(totalConIgv),
        currencyID: 'PEN',
      },
    });

    // ============================================
    // 1️⃣3️⃣ INVOICE LINES
    // ============================================
    invoice.invoiceline = this.buildInvoiceLines(items, taxRate);


    return invoice;
  }

  // ============================================
  // HELPER: BUILD INVOICE LINES
  // ============================================
  private static buildInvoiceLines(
    items: InvoiceLineEntity[],
    taxRate: number,
  ): InvoicelinetypeClass[] {
    return items.map((item, index) => {
      const cantidad = item.cantidad;
      const precioUnitario = item.mtoPrecioUnitario;
      const tipoAfectacion = String(item.tipoIgvCodigo || '10');

      // Determinar si es exonerado (20) o gravado (10, 11, etc.)
      const esExonerado = tipoAfectacion === '20';

      // Para exonerados: el precio ya no tiene IGV
      // Para gravados: calcular precio sin IGV
      const precioSinIGV = esExonerado
        ? precioUnitario
        : precioUnitario / (1 + taxRate / 100);
      const subtotal = precioSinIGV * cantidad;
      const igv = esExonerado ? 0 : subtotal * (taxRate / 100);

      // Configurar TaxCategory según tipo de afectación
      const taxCategoryConfig = esExonerado
        ? {
          ID: {
            value: 'E',
            schemeID: 'UN/ECE 5305',
            schemeAgencyName: 'United Nations Economic Commission for Europe',
          },
          percent: { value: 0 },
          TaxExemptionReasonCode: {
            listAgencyName: 'PE:SUNAT',
            listName: 'Afectacion del IGV',
            listURI: 'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo07',
            value: tipoAfectacion,
          },
          TaxScheme: {
            ID: {
              value: '9997',
              schemeID: 'UN/ECE 5153',
              schemeAgencyID: '6',
            },
            name: { value: 'EXO' },
            TaxTypeCode: { value: 'VAT' },
          },
        }
        : {
          ID: {
            value: 'S',
            schemeID: 'UN/ECE 5305',
            schemeAgencyName: 'United Nations Economic Commission for Europe',
          },
          percent: { value: taxRate },
          TaxExemptionReasonCode: {
            listAgencyName: 'PE:SUNAT',
            listName: 'Afectacion del IGV',
            listURI: 'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo07',
            value: tipoAfectacion,
          },
          TaxScheme: {
            ID: {
              value: '1000',
              schemeID: 'UN/ECE 5153',
              schemeAgencyID: '6',
            },
            name: { value: 'IGV' },
            TaxTypeCode: { value: 'VAT' },
          },
        };

      return new InvoicelinetypeClass({
        ID: { value: (index + 1).toString() },
        InvoicedQuantity: {
          value: cantidad,
          unitCode: item.unidad,
          unitCodeListID: 'UN/ECE rec 20',
          unitCodeListAgencyName:
            'United Nations Economic Commission for Europe',
        },
        LineExtensionAmount: {
          currencyID: 'PEN',
          value: round2(subtotal),
        },
        PricingReference: {
          AlternativeConditionPrice: [
            {
              PriceAmount: {
                currencyID: 'PEN',
                value: round2(precioUnitario),
              },
              PriceTypeCode: {
                value: '01',
                listName: 'Tipo de Precio',
                listAgencyName: 'PE:SUNAT',
                listURI: 'urn:pe:gob:sunat:cpe:see:gem:catalogos:catalogo16',
              },
            },
          ],
        },
        TaxTotal: [
          {
            TaxAmount: {
              currencyID: 'PEN',
              value: round2(igv),
            },
            TaxSubtotal: [
              {
                TaxableAmount: {
                  currencyID: 'PEN',
                  value: round2(subtotal),
                },
                TaxAmount: {
                  currencyID: 'PEN',
                  value: round2(igv),
                },
                TaxCategory: taxCategoryConfig as any,
              },
            ],
          },
        ],
        Item: {
          description: [new DescriptiontypeClass({ value: item.producto })],
          SellersItemIdentification: {
            ID: { value: (index + 1).toString() },
          },
          CommodityClassification: [
            new CommodityclassificationtypeClass({
              ItemClassificationCode: {
                value: item.codigoProducto,
                listID: 'UNSPSC',
                listAgencyName: 'GS1 US',
                listName: 'Item Classification',
              },
            }),
          ],
        },
        Price: {
          PriceAmount: {
            currencyID: 'PEN',
            value: round2(precioSinIGV),
          },
        },
      });
    });
  }
}
