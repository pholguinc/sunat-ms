import { Body, Controller, Get, NotFoundException, Param, Post, Query, Header, UseGuards, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiBody, ApiOperation } from '@nestjs/swagger';
import { SendToSunatUseCase } from '../../application/use-cases/commands/soap-sunat.use-case';
import { HttpService } from '@nestjs/axios';
import { InvoiceCreateRequestDto } from '../../application/dtos/requests/invoice-create-request.dto';
import { BillCreateRequestDto } from '../../application/dtos/requests/bill-create-request.dto';
import { BillCreateUseCase } from '../../application/use-cases/commands/bills/bill-create.use-case';
import { AuthGuard } from 'src/modules/auth/infrastructure/guards/auth.guard';
import { InvoiceCreateUseCase } from '../../application/use-cases/commands/invoices/invoice-create.use-case';
import { DocumentNumber } from '../../domain/value-objects/document-number.vo';
import { InvoiceRepositoryPort } from '../../infrastructure/adapters/ports/invoice-hex-repository.port';
import { SoapQueryCdrUseCase } from '../../application/use-cases/commands/soap-query-cdr.use-case';
import { PdfGeneratorRequestDto } from '../../application/dtos/requests/pdf-generator.request.dto';
import { PdfGeneratorUseCase } from '../../application/use-cases/commands/pdf-generator.use-case';
import { StreamableFile, UseInterceptors } from '@nestjs/common';
import { XmlDownloadUseCase } from '../../application/use-cases/commands/xml-download.use-case';
import { CdrDownloadUseCase } from '../../application/use-cases/commands/cdr-download.use-case';
import { XmlGeneratorRequestDto } from '../../application/dtos/requests/xml-generator.request.dto';
import { CustomResponseInterceptor } from 'src/utils/interceptors/custom-response.interceptor';
import { CreditNoteCreateRequestDto } from '../../application/dtos/requests/credit-note-request.dto';
import { CreditNoteCreateUseCase } from '../../application/use-cases/commands/credit-note/credit-note-create.use-case';
import { DebitNoteCreateRequestDto } from '../../application/dtos/requests/debit-note-request.dto';
import { DebitNoteCreateUseCase } from '../../application/use-cases/commands/debit-note/debit-note-create.use-case';
import { ApiErrorResponses, ApiSuccessResponse } from 'src/utils/decorators/api-swagger.decorator';
import { InvoiceCreateResponseDto } from '../../application/dtos/responses/invoice-create-response.dto';
import { SendSunatResponseDto } from '../../application/dtos/responses/send-sunat-response.dto';
import { RequirePermissions } from 'src/modules/auth/infrastructure/decorators/require-permissions.decorator';

import { PermissionsGuard } from 'src/modules/auth/infrastructure/guards/permissions.guard';

@ApiTags('Facturación Electrónica SUNAT')
@Controller('sunat-invoices')
@UseGuards(AuthGuard, PermissionsGuard)
export class InvoiceHexController {
  constructor(
    private readonly invoiceCreateUseCase: InvoiceCreateUseCase,
    private readonly billCreateUseCase: BillCreateUseCase,
    private readonly sendUseCase: SendToSunatUseCase,
    private readonly repository: InvoiceRepositoryPort,
    private readonly soapQueryCdrUseCase: SoapQueryCdrUseCase,
    private readonly pdfGeneratorUseCase: PdfGeneratorUseCase,
    private readonly xmlDownloadUseCase: XmlDownloadUseCase,
    private readonly cdrDownloadUseCase: CdrDownloadUseCase,
    private readonly creditNoteCreateUseCase: CreditNoteCreateUseCase,
    private readonly debitNoteCreateUseCase: DebitNoteCreateUseCase,
  ) { }

  @Post()
  @RequirePermissions('invoice.create')
  @ApiOperation({ summary: 'Crear factura electrónica' })
  @ApiSuccessResponse(HttpStatus.CREATED, 'Factura creada exitosamente', InvoiceCreateResponseDto)
  @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.CONFLICT, HttpStatus.INTERNAL_SERVER_ERROR)
  @ApiBody({
    type: InvoiceCreateRequestDto,
    description: 'Diferentes casos de facturación electrónica',
    examples: {
      facturaGravadaBasica: {
        summary: 'Factura Gravada - Caso Básico',
        description: 'Factura gravada (operación onerosa) con un solo item - Tipo afectación IGV: 10 (Gravado)',
        value: {
          companyId: "company-uuid-123",
          branchId: "branch-uuid-456",
          receiptTypeId: "receipt-type-uuid-789",
          paymentTerm: "CONTADO",
          operationType: "0101",
          customer: {
            documentType: "6",
            documentNumber: "20123456789",
            name: "EMPRESA CLIENTE SAC",
            address: "Av. Los Olivos 123",
            email: "cliente@empresa.com"
          },
          sale: {
            currency: "PEN",
            subtotal: 100.00,
            valor_igv: 18,
            total_igv: 18.00,
            total: 118.00,
            total_descuento: 0,
            total_gravada: 100.00,
            total_exonerada: 0,
            total_inafecta: 0,
            total_gratuita: 0
          },
          items: [
            {
              codigo_producto: "PROD001",
              descripcion: "Laptop HP Pavilion",
              cantidad: 1,
              unidad: "NIU",
              precio: 100.00,
              subtotal: 100.00,
              valor_igv: 18.00,
              total: 118.00,
              descuento: 0,
              tipo_afectacion_igv: "10"
            }
          ]
        }
      },
      facturaGravadaMultiplesItems: {
        summary: 'Factura Gravada - Múltiples Items',
        description: 'Factura con varios productos gravados',
        value: {
          companyId: "company-uuid-123",
          branchId: "branch-uuid-456",
          receiptTypeId: "receipt-type-uuid-789",
          paymentTerm: "CREDITO",
          operationType: "0101",
          customer: {
            documentType: "6",
            documentNumber: "20987654321",
            name: "CORPORACION ABC SAC",
            address: "Jr. Comercio 456",
            email: "ventas@corporacionabc.com"
          },
          sale: {
            currency: "PEN",
            subtotal: 500.00,
            valor_igv: 18,
            total_igv: 90.00,
            total: 590.00,
            total_descuento: 0,
            total_gravada: 500.00,
            total_exonerada: 0,
            total_inafecta: 0,
            total_gratuita: 0
          },
          items: [
            {
              codigo_producto: "PROD001",
              descripcion: "Laptop HP",
              cantidad: 2,
              unidad: "NIU",
              precio: 150.00,
              subtotal: 300.00,
              valor_igv: 54.00,
              total: 354.00,
              descuento: 0,
              tipo_afectacion_igv: "10"
            },
            {
              codigo_producto: "PROD002",
              descripcion: "Mouse Inalámbrico",
              cantidad: 5,
              unidad: "NIU",
              precio: 20.00,
              subtotal: 100.00,
              valor_igv: 18.00,
              total: 118.00,
              descuento: 0,
              tipo_afectacion_igv: "10"
            },
            {
              codigo_producto: "PROD003",
              descripcion: "Teclado Mecánico",
              cantidad: 2,
              unidad: "NIU",
              precio: 50.00,
              subtotal: 100.00,
              valor_igv: 18.00,
              total: 118.00,
              descuento: 0,
              tipo_afectacion_igv: "10"
            }
          ]
        }
      },
      facturaConDescuentos: {
        summary: 'Factura Gravada - Con Descuentos',
        description: 'Factura gravada con descuentos aplicados por item',
        value: {
          companyId: "company-uuid-123",
          branchId: "branch-uuid-456",
          receiptTypeId: "receipt-type-uuid-789",
          paymentTerm: "CONTADO",
          operationType: "0101",
          customer: {
            documentType: "6",
            documentNumber: "20555666777",
            name: "DISTRIBUIDORA NACIONAL SAC",
            address: "Av. Industrial 789",
            email: "compras@distribuidora.com"
          },
          sale: {
            currency: "PEN",
            subtotal: 800.00,
            valor_igv: 18,
            total_igv: 144.00,
            total: 944.00,
            total_descuento: 200.00,
            total_gravada: 800.00,
            total_exonerada: 0,
            total_inafecta: 0,
            total_gratuita: 0
          },
          items: [
            {
              codigo_producto: "PROD004",
              descripcion: "Monitor 27 pulgadas",
              cantidad: 4,
              unidad: "NIU",
              precio: 250.00,
              subtotal: 800.00,
              valor_igv: 144.00,
              total: 944.00,
              descuento: 200.00,
              tipo_afectacion_igv: "10"
            }
          ]
        }
      },
      facturaExonerada: {
        summary: 'Factura Exonerada',
        description: 'Factura con productos exonerados del IGV - Tipo afectación IGV: 20 (Exonerado)',
        value: {
          companyId: "company-uuid-123",
          branchId: "branch-uuid-456",
          receiptTypeId: "receipt-type-uuid-789",
          paymentTerm: "CONTADO",
          operationType: "0101",
          customer: {
            documentType: "6",
            documentNumber: "20333444555",
            name: "AGRICULTURA DEL PERU SAC",
            address: "Carretera Central Km 20",
            email: "ventas@agricultura.com"
          },
          sale: {
            currency: "PEN",
            subtotal: 500.00,
            valor_igv: 18,
            total_igv: 0,
            total: 500.00,
            total_descuento: 0,
            total_gravada: 0,
            total_exonerada: 500.00,
            total_inafecta: 0,
            total_gratuita: 0
          },
          items: [
            {
              codigo_producto: "AGR001",
              descripcion: "Semillas de maíz - Producto exonerado",
              cantidad: 100,
              unidad: "KGM",
              precio: 5.00,
              subtotal: 500.00,
              valor_igv: 0,
              total: 500.00,
              descuento: 0,
              tipo_afectacion_igv: "20"
            }
          ]
        }
      },
      facturaInafecta: {
        summary: 'Factura Inafecta',
        description: 'Factura con productos inafectos al IGV - Tipo afectación IGV: 30 (Inafecto)',
        value: {
          companyId: "company-uuid-123",
          branchId: "branch-uuid-456",
          receiptTypeId: "receipt-type-uuid-789",
          paymentTerm: "CONTADO",
          operationType: "0101",
          customer: {
            documentType: "6",
            documentNumber: "20777888999",
            name: "EDUCATIVOS SAC",
            address: "Av. Universitaria 500",
            email: "administracion@educacion.com"
          },
          sale: {
            currency: "PEN",
            subtotal: 1200.00,
            valor_igv: 18,
            total_igv: 0,
            total: 1200.00,
            total_descuento: 0,
            total_gravada: 0,
            total_exonerada: 0,
            total_inafecta: 1200.00,
            total_gratuita: 0
          },
          items: [
            {
              codigo_producto: "EDU001",
              descripcion: "Servicio educativo - Producto inafecto",
              cantidad: 1,
              unidad: "ZZ",
              precio: 1200.00,
              subtotal: 1200.00,
              valor_igv: 0,
              total: 1200.00,
              descuento: 0,
              tipo_afectacion_igv: "30"
            }
          ]
        }
      },
      facturaMixta: {
        summary: 'Factura Mixta - Gravada + Exonerada',
        description: 'Factura con items gravados y exonerados en la misma transacción',
        value: {
          companyId: "company-uuid-123",
          branchId: "branch-uuid-456",
          receiptTypeId: "receipt-type-uuid-789",
          paymentTerm: "CONTADO",
          operationType: "0101",
          customer: {
            documentType: "6",
            documentNumber: "20444555666",
            name: "COMERCIALIZADORA MIXTA SAC",
            address: "Av. Mixta 123",
            email: "ventas@mixta.com"
          },
          sale: {
            currency: "PEN",
            subtotal: 600.00,
            valor_igv: 18,
            total_igv: 36.00,
            total: 636.00,
            total_descuento: 0,
            total_gravada: 200.00,
            total_exonerada: 400.00,
            total_inafecta: 0,
            total_gratuita: 0
          },
          items: [
            {
              codigo_producto: "PROD010",
              descripcion: "Producto gravado",
              cantidad: 2,
              unidad: "NIU",
              precio: 100.00,
              subtotal: 200.00,
              valor_igv: 36.00,
              total: 236.00,
              descuento: 0,
              tipo_afectacion_igv: "10"
            },
            {
              codigo_producto: "PROD011",
              descripcion: "Producto exonerado",
              cantidad: 4,
              unidad: "NIU",
              precio: 100.00,
              subtotal: 400.00,
              valor_igv: 0,
              total: 400.00,
              descuento: 0,
              tipo_afectacion_igv: "20"
            }
          ]
        }
      },
      facturaDolares: {
        summary: 'Factura en Dólares (USD)',
        description: 'Factura emitida en moneda extranjera',
        value: {
          companyId: "company-uuid-123",
          branchId: "branch-uuid-456",
          receiptTypeId: "receipt-type-uuid-789",
          paymentTerm: "CREDITO",
          operationType: "0101",
          customer: {
            documentType: "6",
            documentNumber: "20111222333",
            name: "IMPORTACIONES DEL SUR SAC",
            address: "Calle Los Exportadores 321",
            email: "importaciones@delsur.com"
          },
          sale: {
            currency: "USD",
            subtotal: 1000.00,
            valor_igv: 18,
            total_igv: 180.00,
            total: 1180.00,
            total_descuento: 0,
            total_gravada: 1000.00,
            total_exonerada: 0,
            total_inafecta: 0,
            total_gratuita: 0
          },
          items: [
            {
              codigo_producto: "IMP001",
              descripcion: "Equipo importado XYZ",
              cantidad: 1,
              unidad: "NIU",
              precio: 1000.00,
              subtotal: 1000.00,
              valor_igv: 180.00,
              total: 1180.00,
              descuento: 0,
              tipo_afectacion_igv: "10"
            }
          ]
        }
      }
    }
  })
  async create(@Body() dto: InvoiceCreateRequestDto) {
    const result = await this.invoiceCreateUseCase.execute(dto);
    console.log('result', result);
    return result;
  }

  @Post('bill')
  @ApiOperation({ summary: 'Crear boleta de venta' })
  @ApiSuccessResponse(HttpStatus.CREATED, 'Boleta creada exitosamente', InvoiceCreateResponseDto)
  @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.CONFLICT, HttpStatus.INTERNAL_SERVER_ERROR)
  @ApiBody({
    type: BillCreateRequestDto,
    description: 'Diferentes casos de boletas de venta',
    examples: {
      gravada: {
        summary: 'Boleta Básica - DNI',
        description: 'Boleta de venta simple con cliente que tiene DNI',
        value: {
          companyId: "company-uuid-123",
          branchId: "branch-uuid-456",
          receiptTypeId: "receipt-type-uuid-789",
          paymentTerm: "CONTADO",
          operationType: "0101",
          customer: {
            documentType: "1",
            documentNumber: "12345678",
            name: "Juan Pérez García",
            address: "Av. Principal 456",
            email: "juan.perez@email.com"
          },
          sale: {
            currency: "PEN",
            subtotal: 50.00,
            valor_igv: 18,
            total_igv: 9.00,
            total: 59.00,
            total_descuento: 0,
            total_gravada: 50.00,
            total_exonerada: 0,
            total_inafecta: 0,
            total_gratuita: 0
          },
          items: [
            {
              codigo_producto: "SERV001",
              descripcion: "Servicio de consultoría",
              cantidad: 1,
              unidad: "ZZ",
              precio: 50.00,
              subtotal: 50.00,
              valor_igv: 9.00,
              total: 59.00,
              descuento: 0,
              tipo_afectacion_igv: "10"
            }
          ]
        }
      },
      boletaMultiplesItems: {
        summary: 'Boleta - Múltiples Items',
        description: 'Boleta con varios productos',
        value: {
          companyId: "company-uuid-123",
          branchId: "branch-uuid-456",
          receiptTypeId: "receipt-type-uuid-789",
          paymentTerm: "CONTADO",
          operationType: "0101",
          customer: {
            documentType: "1",
            documentNumber: "87654321",
            name: "María López Díaz",
            address: "Jr. Las Flores 789",
            email: "maria.lopez@email.com"
          },
          sale: {
            currency: "PEN",
            subtotal: 200.00,
            valor_igv: 18,
            total_igv: 36.00,
            total: 236.00,
            total_descuento: 0,
            total_gravada: 200.00,
            total_exonerada: 0,
            total_inafecta: 0,
            total_gratuita: 0
          },
          items: [
            {
              codigo_producto: "PROD010",
              descripcion: "Camisa deportiva",
              cantidad: 2,
              unidad: "NIU",
              precio: 50.00,
              subtotal: 100.00,
              valor_igv: 18.00,
              total: 118.00,
              descuento: 0,
              tipo_afectacion_igv: "10"
            },
            {
              codigo_producto: "PROD011",
              descripcion: "Pantalón jeans",
              cantidad: 1,
              unidad: "NIU",
              precio: 100.00,
              subtotal: 100.00,
              valor_igv: 18.00,
              total: 118.00,
              descuento: 0,
              tipo_afectacion_igv: "10"
            }
          ]
        }
      },
      boletaSinDocumento: {
        summary: 'Boleta - Sin Documento',
        description: 'Boleta para cliente sin identificación (menores a S/ 700)',
        value: {
          companyId: "company-uuid-123",
          branchId: "branch-uuid-456",
          receiptTypeId: "receipt-type-uuid-789",
          paymentTerm: "CONTADO",
          operationType: "0101",
          customer: {
            documentType: "0",
            documentNumber: "00000000",
            name: "Cliente General",
            address: "-",
            email: ""
          },
          sale: {
            currency: "PEN",
            subtotal: 30.00,
            valor_igv: 18,
            total_igv: 5.40,
            total: 35.40,
            total_descuento: 0,
            total_gravada: 30.00,
            total_exonerada: 0,
            total_inafecta: 0,
            total_gratuita: 0
          },
          items: [
            {
              codigo_producto: "PROD015",
              descripcion: "Producto general",
              cantidad: 3,
              unidad: "NIU",
              precio: 10.00,
              subtotal: 30.00,
              valor_igv: 5.40,
              total: 35.40,
              descuento: 0,
              tipo_afectacion_igv: "10"
            }
          ]
        }
      },
      boletaCE: {
        summary: 'Boleta - Carné de Extranjería',
        description: 'Boleta para cliente extranjero con Carné de Extranjería',
        value: {
          companyId: "company-uuid-123",
          branchId: "branch-uuid-456",
          receiptTypeId: "receipt-type-uuid-789",
          paymentTerm: "CONTADO",
          operationType: "0101",
          customer: {
            documentType: "4",
            documentNumber: "001234567",
            name: "John Smith Anderson",
            address: "Av. Internacional 100",
            email: "john.smith@email.com"
          },
          sale: {
            currency: "PEN",
            subtotal: 150.00,
            valor_igv: 18,
            total_igv: 27.00,
            total: 177.00,
            total_descuento: 0,
            total_gravada: 150.00,
            total_exonerada: 0,
            total_inafecta: 0,
            total_gratuita: 0
          },
          items: [
            {
              codigo_producto: "TOUR001",
              descripcion: "Tour turístico - City Tour Lima",
              cantidad: 1,
              unidad: "ZZ",
              precio: 150.00,
              subtotal: 150.00,
              valor_igv: 27.00,
              total: 177.00,
              descuento: 0,
              tipo_afectacion_igv: "10"
            }
          ]
        }
      }
    }
  })
  async createBill(@Body() dto: BillCreateRequestDto) {
    const result = await this.billCreateUseCase.execute(dto);
    return result;
  }

  @Post('credit-note')
  @ApiOperation({ summary: 'Crear nota de crédito electrónica' })
  @ApiSuccessResponse(HttpStatus.CREATED, 'Nota de crédito creada exitosamente', InvoiceCreateResponseDto)
  @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.CONFLICT, HttpStatus.INTERNAL_SERVER_ERROR)
  @ApiBody({
    type: CreditNoteCreateRequestDto,
    description: 'Creación de nota de crédito',
  })
  async createCreditNote(@Body() dto: CreditNoteCreateRequestDto) {
    const result = await this.creditNoteCreateUseCase.execute(dto);
    return result;
  }

  @Post('debit-note')
  @ApiOperation({ summary: 'Crear nota de débito electrónica' })
  @ApiSuccessResponse(HttpStatus.CREATED, 'Nota de débito creada exitosamente', InvoiceCreateResponseDto)
  @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.CONFLICT, HttpStatus.INTERNAL_SERVER_ERROR)
  @ApiBody({
    type: DebitNoteCreateRequestDto,
    description: 'Creación de nota de débito',
    examples: {
      notaDebitoBasica: {
        summary: 'Nota de Débito - Intereses por mora',
        description: 'Nota de débito por cobro de intereses',
        value: {
          companyId: "company-uuid-123",
          branchId: "branch-uuid-456",
          receiptTypeId: "receipt-type-uuid-789",
          paymentTerm: "CONTADO",
          operationType: "0101",
          tipo_doc_afectado: "01",
          num_doc_afectado: "F001-00000123",
          cod_motivo: "01",
          des_motivo: "Intereses por mora",
          customer: {
            documentType: "6",
            documentNumber: "20123456789",
            name: "EMPRESA CLIENTE SAC",
            address: "Av. Los Olivos 123",
            email: "cliente@empresa.com"
          },
          sale: {
            currency: "PEN",
            subtotal: 50.00,
            valor_igv: 18,
            total_igv: 9.00,
            total: 59.00,
            total_descuento: 0,
            total_gravada: 50.00,
            total_exonerada: 0,
            total_inafecta: 0,
            total_gratuita: 0
          },
          items: [
            {
              codigo_producto: "INT001",
              producto: "Intereses por mora",
              cantidad: "1",
              unidad: "ZZ",
              mtoPrecioUnitario: "59.00",
              mtoValorUnitario: "50.00",
              mtoIgv: "9.00",
              tipo_afectacion_igv: "10"
            }
          ]
        }
      },
      notaDebitoPenalidad: {
        summary: 'Nota de Débito - Penalidad',
        description: 'Nota de débito por penalidad contractual',
        value: {
          companyId: "company-uuid-123",
          branchId: "branch-uuid-456",
          receiptTypeId: "receipt-type-uuid-789",
          paymentTerm: "CONTADO",
          operationType: "0101",
          relatedDocument: {
            documentType: "01",
            documentNumber: "F001-00000456"
          },
          discrepancyResponse: {
            referenceID: "F001-00000456",
            responseCode: "02",
            description: "Penalidad por incumplimiento de contrato"
          },
          customer: {
            documentType: "6",
            documentNumber: "20987654321",
            name: "CORPORACION ABC SAC",
            address: "Jr. Comercio 456",
            email: "ventas@corporacionabc.com"
          },
          sale: {
            currency: "PEN",
            subtotal: 100.00,
            valor_igv: 18,
            total_igv: 18.00,
            total: 118.00,
            total_descuento: 0,
            total_gravada: 100.00,
            total_exonerada: 0,
            total_inafecta: 0,
            total_gratuita: 0
          },
          items: [
            {
              codigo_producto: "PEN001",
              producto: "Penalidad por incumplimiento",
              cantidad: "1",
              unidad: "ZZ",
              mtoPrecioUnitario: "118.00",
              mtoValorUnitario: "100.00",
              mtoIgv: "18.00",
              tipo_afectacion_igv: "10"
            }
          ]
        }
      }
    }
  })
  async createDebitNote(@Body() dto: DebitNoteCreateRequestDto) {
    const result = await this.debitNoteCreateUseCase.execute(dto);
    return result;
  }

  @Post('/send-sunat/:id')
  @ApiOperation({ summary: 'Enviar factura electrónica a SUNAT usando solo el ID del documento' })
  @ApiSuccessResponse(HttpStatus.OK, 'XML Enviado a SUNAT exitosamente', SendSunatResponseDto)
  @ApiErrorResponses(HttpStatus.NOT_FOUND, HttpStatus.INTERNAL_SERVER_ERROR)
  async sendToSunat(@Param('id') documentId: string) {
    console.log('📨 Document ID received:', documentId);

    // Fetch all necessary data from database
    const invoiceData = await this.repository.getInvoiceDataForSunat(documentId);

    if (!invoiceData) {
      throw new NotFoundException(`Documento de factura no encontrado con ID: ${documentId}`);
    }

    console.log('📦 Data fetched from DB successfully');

    // Reconstruct DocumentNumber instance from stored data
    const documentNumber = DocumentNumber.create(
      invoiceData.documentNumber.serie,
      invoiceData.documentNumber.correlativo
    );

    // Replace plain object with DocumentNumber instance
    const requestData = {
      ...invoiceData,
      documentNumber: documentNumber
    };

    const xmlresult = await this.sendUseCase.execute(requestData);
    return xmlresult;
  }

  @Post('bill/send-sunat/:id')
  @ApiOperation({ summary: 'Enviar boleta de venta a SUNAT usando solo el ID del documento' })
  @ApiSuccessResponse(HttpStatus.OK, 'Boleta enviada a SUNAT exitosamente', SendSunatResponseDto)
  @ApiErrorResponses(HttpStatus.NOT_FOUND, HttpStatus.INTERNAL_SERVER_ERROR)
  async sendBillToSunat(@Param('id') documentId: string) {
    console.log('📨 Bill Document ID received:', documentId);

    // Fetch all necessary data from database (same method works for bills)
    const billData = await this.repository.getInvoiceDataForSunat(documentId);

    if (!billData) {
      throw new NotFoundException(`Documento de boleta no encontrado con ID: ${documentId}`);
    }

    console.log('📦 Bill data fetched from DB successfully');

    // Reconstruct DocumentNumber instance from stored data
    const documentNumber = DocumentNumber.create(
      billData.documentNumber.serie,
      billData.documentNumber.correlativo
    );

    // Replace plain object with DocumentNumber instance
    const requestData = {
      ...billData,
      documentNumber: documentNumber
    };

    const xmlresult = await this.sendUseCase.execute(requestData);
    return xmlresult;
  }

  @Post('/query-cdr')
  @ApiOperation({ summary: 'Consultar CDR de boleta de venta' })
  @ApiSuccessResponse(HttpStatus.OK, 'CDR consultado exitosamente')
  @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.INTERNAL_SERVER_ERROR)
  async queryInvoiceCdr(
    @Body() body: {
      ruc: string;
      username: string;
      password: string;
      rucComprobante: string;
      tipoComprobante: string;
      serieComprobante: string;
      numeroComprobante: string;
    },
  ) {
    return this.soapQueryCdrUseCase.execute(body);
  }

  @Post('/download-pdf')
  @ApiOperation({ summary: 'Descargar PDF de factura' })
  @ApiSuccessResponse(HttpStatus.OK, 'PDF generado exitosamente', StreamableFile)
  @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.INTERNAL_SERVER_ERROR)
  async downloadPdf(
    @Body() request: PdfGeneratorRequestDto
  ): Promise<StreamableFile> {
    try {
      const pdfBuffer = await this.pdfGeneratorUseCase.execute(request);

      const streamableFile = new StreamableFile(pdfBuffer, {
        type: 'application/pdf',
        disposition: `attachment; filename="invoice-${request.invoiceId}.pdf"`,
      });

      console.log('✅ StreamableFile created successfully');
      return streamableFile;
    } catch (error) {
      console.error('❌ Error generating PDF:', error);
      throw error;
    }
  }

  @Post('/download-xml')
  @ApiOperation({ summary: 'Descargar XML firmado de factura' })
  @ApiSuccessResponse(HttpStatus.OK, 'XML descargado exitosamente', StreamableFile)
  @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.INTERNAL_SERVER_ERROR)
  async downloadXml(
    @Body() request: XmlGeneratorRequestDto,
  ): Promise<StreamableFile> {
    const xmlData = await this.xmlDownloadUseCase.execute(request);

    return new StreamableFile(Buffer.from(xmlData.content), {
      type: xmlData.mimeType,
      disposition: `attachment; filename="${xmlData.filename}"`,
    });
  }

  @Post('/download-cdr')
  @ApiOperation({ summary: 'Descargar CDR (Constancia de Recepción) de SUNAT' })
  @ApiSuccessResponse(HttpStatus.OK, 'CDR descargado exitosamente', StreamableFile)
  @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.INTERNAL_SERVER_ERROR)
  async downloadCdr(
    @Body() request: XmlGeneratorRequestDto,
  ): Promise<StreamableFile> {

    const cdrData = await this.cdrDownloadUseCase.execute(request);
    return new StreamableFile(Buffer.from(cdrData.content), {
      type: cdrData.mimeType,
      disposition: `attachment; filename="${cdrData.filename}"`,
    });
  }
}
