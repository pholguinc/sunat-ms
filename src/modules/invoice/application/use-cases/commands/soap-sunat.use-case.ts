import { BadRequestException, Injectable } from '@nestjs/common';
import * as AdmZip from 'adm-zip';
import { Console } from 'console';
import { InvoiceXmlGeneratorService } from 'src/modules/invoice/domain/services/commands/invoice-xml-generator.service';
import { CreditNoteXmlGeneratorService } from 'src/modules/invoice/domain/services/commands/credit-note-xml-generator.service';
import { SunatSoapService } from 'src/modules/invoice/domain/services/commands/sunat-soap.service';
import { InvoiceRepositoryPort } from 'src/modules/invoice/infrastructure/adapters/ports/invoice-hex-repository.port';
import { parseStringPromise } from 'xml2js';
import { InvoiceSendSunatRequestDto } from '../../dtos/requests/invoice-send-sunat-request.dto';
import { decryptPassword } from 'src/utils/functions.utils';
import { XmlSignerService } from 'src/modules/invoice/domain/services/commands/xml-signer.service';
import { createSignedXMLZip, zipToBase64 } from 'src/utils/invoices.utils';
import { SunatValidationService } from 'src/modules/invoice/domain/services/commands/sunat-validator.service';
import { InvoiceValidationService } from 'src/modules/invoice/domain/services/commands/invoice-validation.service';

@Injectable()
export class SendToSunatUseCase {
  constructor(
    private readonly soapService: SunatSoapService,
    private readonly xmlSigner: XmlSignerService,
    private readonly repository: InvoiceRepositoryPort,
    private readonly xmlGenerator: InvoiceXmlGeneratorService,
    private readonly creditNoteXmlGenerator: CreditNoteXmlGeneratorService,
    private readonly validator: SunatValidationService,
    private readonly invoiceValidator: InvoiceValidationService,
  ) { }

  async execute(request: InvoiceSendSunatRequestDto) {
    console.log('requestxmlgenerator', request);

    // Nota: La validación de IGV se hace al crear la factura, no al enviarla
    // Los datos aquí vienen de la BD y pueden tener nombres de campo diferentes
    // Solo validamos IGV estricto (18%) para FACTURAS (01). Boletas (03) pueden tener IGV 0.
    this.invoiceValidator.validateAndThrowIgvErrors(request.items);

    const documentType = await this.repository.findReceiptTypeById(request.savedDocument.receiptTypeId);

    if (!documentType) {
      throw new BadRequestException(`Tipo de documento no encontrado para el ID: ${request.savedDocument.receiptTypeId}`);
    }

    let xml = '';
    let signedXML = request.savedDocument.xml && request.savedDocument.xml.includes('ds:Signature') ? request.savedDocument.xml : '';

    if (signedXML) {
      console.log('📦 Using existing SIGNED XML from storage.');
    } else {
      if (documentType.code === '07') {
        const relatedDocs = request.documentosRelacionados;
        if (!relatedDocs || relatedDocs.length === 0) {
          throw new BadRequestException('Nota de crédito requiere documento relacionado');
        }
        const docRel = relatedDocs[0];

        xml = this.creditNoteXmlGenerator.generate(
          request.documentNumber,
          request.branch,
          request.customer,
          request.items,
          18,
          {
            referenceID: docRel.documentNumber,
            responseCode: docRel.discrepancyResponseCode,
            description: docRel.discrepancyDescription
          },
          {
            documentType: docRel.documentType,
            documentNumber: docRel.documentNumber
          },
          request.leyendas
        );
      } else {
        xml = this.xmlGenerator.generate(
          request.documentNumber,
          request.branch,
          request.customer,
          request.items,
          18,
          documentType.code,
          request.operationType || '',
          request.formaPagoTipo,
          request.formaPagoCuotas,
          request.leyendas,
        );
      }

      console.log('XML Generado:', xml);

      // Validation (Logic preserved)
      if (documentType.code !== '07') {
        const validation = await this.validator.validateInvoice(xml);
        console.log('validation', validation);
        if (!validation.isValid) {
          console.error('❌ Errores de validación:', validation.errors);
          throw new BadRequestException({
            errors: validation.errors,
          });
        }
      }

      console.log('certificadoREQUEST', request.branch?.company?.certificado);
      const certContent = request.branch.company.certificado;
      const isPem = certContent.includes('-----BEGIN');
      const certificateBuffer = Buffer.from(certContent, isPem ? 'utf8' : 'base64');
      const password = request.branch.company.claveCertificado;

      signedXML = await this.xmlSigner.sign(
        xml,
        certificateBuffer,
        password,
      );
    }

    console.log('XML Firmado generado:', signedXML);


    await this.repository.updateInvoiceDocument(request.savedDocument.id, '', signedXML);

    // Construir fileName manualmente para asegurar formato correcto
    // Formato requerido por SUNAT: {RUC}-{TIPO}-{SERIE}-{CORRELATIVO}
    const serie = request.documentNumber.serie;
    const correlativo = String(request.documentNumber.correlativo).padStart(8, '0');
    const fileName = `${request.branch.company.numeroDocumento}-${documentType.code}-${serie}-${correlativo}`;

    console.log('filename:', fileName);
    const zipResult = await createSignedXMLZip(signedXML, fileName);
    console.log('ZIP generado:', zipResult);

    const zipBase64 = zipToBase64(await zipResult);

    console.log('ZIP Base64 generado:', zipBase64);



    // 5. Enviar a SUNAT (SOAP)
    // --------------------------------------------------
    try {
      // Primero actualizamos a ENVIADO
      await this.repository.updateInvoiceStatus(
        request.savedDocument.invoiceId,
        'ENVIADO',
      );

      const response = await this.soapService.send(
        request.branch.company.numeroDocumento,
        request.branch.company.usuarioSecundarioProduccion,
        request.branch.company.claveUsuarioSecundarioProduccion,
        fileName,
        zipBase64,
        process.cwd() + '/src/utils/soap/template_invoice_basic.xml',
        process.env.SUNAT_WEBSERVICE_URL!,
      );

      console.log('response', response);

      const responseSunat = await this.handleSunatResponse(
        response,
        request.savedDocument.id,
      );

      console.log('responseSunat', responseSunat);

      const responseCode = responseSunat?.['cbc:ResponseCode'];
      const responseInvoice = responseSunat?.['cbc:ReferenceID'];
      const responseDescription = responseSunat?.['cbc:Description'];

      console.log('Código de respuesta SUNAT:', responseCode);

      if (responseCode === '0') {
        const fs = await import('fs');
        if (fs.existsSync(zipResult)) {
          fs.unlinkSync(zipResult);
          console.log(`🗑️ Archivo ZIP eliminado: ${zipResult}`);
        }

        // El correlativo ya fue actualizado al crear la factura

        // Actualizar a ACEPTADO
        await this.repository.updateInvoiceStatus(
          request.savedDocument.invoiceId,
          'ACEPTADO',
          responseDescription || `Factura ${responseInvoice} aceptada correctamente por SUNAT`,
        );

        return {
          status: true,
          response_sunat_code: responseCode,
          response_sunat_description: responseDescription || `Factura ${responseInvoice} aceptada correctamente por SUNAT`,
          reference_id: responseInvoice,
        };
      } else {

        await this.repository.updateInvoiceStatus(
          request.savedDocument.invoiceId,
          'RECHAZADO',
          responseDescription || `Error al procesar factura ${responseInvoice} en SUNAT (Código ${responseCode})`,
        );

        return {
          status: false,
          response_sunat_code: responseCode || 'unknown',
          response_sunat_description: responseDescription || `Error al procesar factura ${responseInvoice} en SUNAT`,
          reference_id: responseInvoice,
        };
      }
    } catch (error) {
      console.error('Error al enviar a SUNAT:', error);
      await this.repository.updateInvoiceStatus(
        request.savedDocument.invoiceId,
        'ERROR',
        error instanceof Error ? error.message : 'Error desconocido al conectar con SUNAT',
      );
      throw error;
    }
  }



  private async handleSunatResponse(
    xmlResponse: string,
    invoiceDocumentId: string,
  ): Promise<any> {
    // Primero verificar si hay un error SOAP (Fault)
    const faultMatch = xmlResponse.match(/<faultcode>([^<]+)<\/faultcode>/);
    const faultStringMatch = xmlResponse.match(/<faultstring>([^<]+)<\/faultstring>/);

    if (faultMatch && faultStringMatch) {
      // Decodificar entidades HTML (como &#250; -> ú)
      const faultCode = faultMatch[1];
      const faultString = faultStringMatch[1]
        .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(parseInt(num)))
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&');

      // Extraer código numérico del error (ej: "soap-env:Client.3319" -> "3319")
      const errorCodeMatch = faultCode.match(/\.(\d+)$/);
      const errorCode = errorCodeMatch ? errorCodeMatch[1] : faultCode;

      // Separar mensaje principal del detalle
      const [mainMessage, detailPart] = faultString.split(' - Detalle: ');

      // Parsear el detalle para extraer información útil
      let parsedDetail: any = null;
      if (detailPart) {
        const ticketMatch = detailPart.match(/ticket:\s*(\d+)/);
        const nodeMatch = detailPart.match(/nodo:\s*"([^"]+)"/);
        const valueMatch = detailPart.match(/valor:\s*"([^"]+)"/);

        parsedDetail = {
          ticket: ticketMatch ? ticketMatch[1] : null,
          node: nodeMatch ? nodeMatch[1] : null,
          value: valueMatch ? valueMatch[1] : null,
        };
      }

      // Crear objeto de error estructurado
      const sunatError = {
        code: errorCode,
        message: mainMessage || faultString,
        detail: parsedDetail,
      };

      throw new BadRequestException(sunatError);
    }

    // Buscar applicationResponse para respuestas exitosas
    const match = xmlResponse.match(
      /<applicationResponse>([\s\S]*?)<\/applicationResponse>/,
    );

    if (!match) {
      throw new Error('No se encontró applicationResponse en respuesta SUNAT');
    }

    const base64Zip = match[1];
    const zipBuffer = Buffer.from(base64Zip, 'base64');
    const zip = new AdmZip(zipBuffer);

    const cdrEntry = zip
      .getEntries()
      .find((entry) => entry.entryName.endsWith('.xml'));
    if (!cdrEntry) {
      throw new Error('No se encontró XML dentro del CDR ZIP');
    }

    const cdrContent = cdrEntry.getData().toString('utf8');

    console.log('📄 CDR XML:', cdrContent);

    const cdrObj = await parseStringPromise(cdrContent, {
      explicitArray: false,
    });

    await this.repository.updateInvoiceDocument(invoiceDocumentId, cdrContent);

    const response =
      cdrObj['ar:ApplicationResponse']?.['cac:DocumentResponse']?.[
      'cac:Response'
      ];


    return response;



  }
}
