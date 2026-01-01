import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InvoiceRepositoryPort } from "../../../infrastructure/adapters/ports/invoice-hex-repository.port";
import { XmlGeneratorRequestDto } from "../../../application/dtos/requests/xml-generator.request.dto";

export interface XmlDownloadResponse {
    filename: string;
    content: string;
    mimeType: string;
}

export interface CdrDownloadResponse {
    filename: string;
    content: string;
    mimeType: string;
}

@Injectable()
export class XmlGeneratorService {
    constructor(
        private readonly invoiceRepository: InvoiceRepositoryPort,
    ) { }

    /**
     * Obtiene el XML firmado de una factura para descarga
     * @param request - DTO con el invoiceId (puede ser ID de Invoice o ID de InvoiceDocument)
     * @returns Objeto con nombre de archivo y contenido del XML
     * @throws NotFoundException si no se encuentra el documento o el XML
     */
    async getXmlForDownload(request: XmlGeneratorRequestDto): Promise<XmlDownloadResponse> {
        this.validateInvoiceId(request.invoiceId);

        console.log('🔍 Fetching XML for invoice ID:', request.invoiceId);

        // Primero intentar buscar como Invoice ID (más común)
        let invoiceDocument = await this.invoiceRepository.findInvoiceDocumentByInvoiceId(request.invoiceId);

        // Si no se encuentra, intentar como InvoiceDocument ID directo (backwards compatibility)
        if (!invoiceDocument) {
            console.log('🔍 Not found by Invoice ID, trying as InvoiceDocument ID...');
            invoiceDocument = await this.invoiceRepository.findInvoiceDocumentById(request.invoiceId);
        }

        if (!invoiceDocument) {
            throw new NotFoundException(`No se encontró el documento de factura con ID: ${request.invoiceId}`);
        }

        if (!invoiceDocument.xml) {
            throw new NotFoundException(`El documento ${request.invoiceId} no tiene XML generado`);
        }

        // Obtener datos para generar el nombre del archivo
        const invoiceData = await this.invoiceRepository.getInvoiceDataForSunat(request.invoiceId);

        const filename = `${invoiceDocument.xml ? this.extractFilenameFromXml(invoiceDocument.xml) : request.invoiceId}.xml`;

        return {
            filename,
            content: invoiceDocument.xml,
            mimeType: 'application/xml',
        };
    }

    /**
     * Obtiene el CDR (Constancia de Recepción) de SUNAT para descarga
     * @param request - DTO con el invoiceId (puede ser ID de Invoice o ID de InvoiceDocument)
     * @returns Objeto con nombre de archivo y contenido del CDR
     * @throws NotFoundException si no se encuentra el documento o el CDR
     */
    async getCdrForDownload(request: XmlGeneratorRequestDto): Promise<CdrDownloadResponse> {
        this.validateInvoiceId(request.invoiceId);

        console.log('🔍 Fetching CDR for invoice ID:', request.invoiceId);

        // Primero intentar buscar como Invoice ID (más común)
        let invoiceDocument = await this.invoiceRepository.findInvoiceDocumentByInvoiceId(request.invoiceId);

        // Si no se encuentra, intentar como InvoiceDocument ID directo (backwards compatibility)
        if (!invoiceDocument) {
            console.log('🔍 Not found by Invoice ID, trying as InvoiceDocument ID...');
            invoiceDocument = await this.invoiceRepository.findInvoiceDocumentById(request.invoiceId);
        }

        if (!invoiceDocument) {
            throw new NotFoundException(`No se encontró el documento de factura con ID: ${request.invoiceId}`);
        }

        if (!invoiceDocument.cdr) {
            throw new NotFoundException(`El documento ${request.invoiceId} no tiene CDR generado. Debe enviarse a SUNAT primero.`);
        }

        // Generar nombre del archivo CDR
        const filename = `R-${invoiceDocument.cdr ? this.extractFilenameFromXml(invoiceDocument.xml || '') : request.invoiceId}.xml`;

        return {
            filename,
            content: invoiceDocument.cdr,
            mimeType: 'application/xml',
        };
    }

    /**
     * Extrae el nombre base del archivo desde el XML (RUC-TipoDoc-Serie-Numero)
     */
    private extractFilenameFromXml(xml: string): string {
        try {
            // Buscar el tag cbc:ID que contiene Serie-Numero
            const idMatch = xml.match(/<cbc:ID[^>]*>([^<]+)<\/cbc:ID>/);
            if (!idMatch) return 'documento';

            const serieNumero = idMatch[1];

            // Buscar RUC del supplier
            const supplierMatch = xml.match(/<cac:AccountingSupplierParty>[\s\S]*?<cbc:ID[^>]*>(\d+)<\/cbc:ID>/);
            const ruc = supplierMatch ? supplierMatch[1] : '00000000000';

            // Buscar tipo de documento
            const typeMatch = xml.match(/<cbc:InvoiceTypeCode[^>]*>(\d+)<\/cbc:InvoiceTypeCode>/);
            const tipoDoc = typeMatch ? typeMatch[1] : '01';

            return `${ruc}-${tipoDoc}-${serieNumero}`;
        } catch (error) {
            console.error('Error extracting filename from XML:', error);
            return 'documento';
        }
    }

    /**
     * Valida que el invoiceId sea válido
     * @param invoiceId - ID de la factura a validar
     * @throws BadRequestException si el invoiceId no es válido
     */
    private validateInvoiceId(invoiceId: string): void {
        if (!invoiceId) {
            throw new BadRequestException('El invoiceId es requerido');
        }

        if (typeof invoiceId !== 'string') {
            throw new BadRequestException('El invoiceId debe ser una cadena de texto');
        }

        if (invoiceId.trim().length === 0) {
            throw new BadRequestException('El invoiceId no puede estar vacío');
        }
    }
}