import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { IPdfGenerator } from "../../interfaces/pdf-generator.interface";
import { PdfGeneratorRequestDto } from "../../../application/dtos/requests/pdf-generator.request.dto";
import { pdfFormatEnum } from "src/utils/enums/pdf-format.enums";
import { InvoiceRepositoryPort } from "../../../infrastructure/adapters/ports/invoice-hex-repository.port";
import { InvoicePdfTemplateService } from "./invoice-pdf-template.service";
import { InvoiceDataForPdfDto } from "../../../application/dtos/responses/invoice-pdf-data.response.dto";
import { PdfPageConfig } from "../../interfaces/invoice-pdf.interface";
import * as puppeteer from 'puppeteer';

@Injectable()
export class PdfGeneratorService implements IPdfGenerator {
    constructor(
        private readonly invoiceRepository: InvoiceRepositoryPort,
        private readonly templateService: InvoicePdfTemplateService,
    ) { }

    /**
     * Genera un PDF en el formato especificado
     * @param request - DTO con el formato del PDF
     * @returns Buffer del PDF generado
     * @throws BadRequestException si el formato no es válido
     */
    async execute(request: PdfGeneratorRequestDto): Promise<Buffer> {
        // Validación: verificar que el request no sea nulo o indefinido
        if (!request) {
            throw new BadRequestException('El request no puede ser nulo o indefinido');
        }

        // Validación: verificar que el invoiceId sea válido
        this.validateInvoiceId(request.invoiceId);

        // Validación: verificar que el formato sea válido
        this.validateFormat(request.format);

        // Obtener datos de la factura
        console.log('🔍 Fetching invoice data for ID:', request.invoiceId);
        const invoiceData: InvoiceDataForPdfDto | null = await this.invoiceRepository.getInvoiceById(request.invoiceId);
        console.log('📦 Invoice data fetched:', invoiceData ? 'Found' : 'Not found');

        if (!invoiceData) {
            throw new NotFoundException(`No se encontró la factura con ID: ${request.invoiceId}`);
        }

        // Generar HTML
        console.log('📋 Generating HTML with format:', request.format);
        const html = await this.templateService.generateHtml(invoiceData, request.format);
        console.log('✅ HTML generated, length:', html.length);

        // Configurar el tamaño de página según el formato
        const pageConfig = this.getPageConfig(request.format);

        // Generar PDF usando Puppeteer
        const pdfBuffer = await this.generatePdfFromHtml(html, pageConfig);

        return pdfBuffer;
    }

    /**
     * Valida que el formato del PDF sea válido según el enum
     * @param format - Formato a validar
     * @throws BadRequestException si el formato no es válido
     */
    private validateFormat(format: String): void {
        if (!format) {
            throw new BadRequestException('El formato del PDF es requerido');
        }

        const validFormats = Object.keys(pdfFormatEnum);
        if (!validFormats.includes(format.toString())) {
            throw new BadRequestException(
                `Formato de PDF inválido. Los formatos válidos son: ${validFormats.join(', ')}`
            );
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

    /**
     * Obtiene la configuración de página según el formato
     */
    private getPageConfig(format: string): PdfPageConfig {
        console.log('📐 Getting page config for format:', format);

        // Para formatos de ticket, usar ancho reducido
        if (format === 'ticket' || format === '50mm') {
            const config = {
                format: undefined,
                width: '8.01cm',
                height: '20cm', // Largo variable, se ajusta al contenido
                margin: {
                    top: '0',
                    right: '0',
                    bottom: '0',
                    left: '0'
                }
            };
            console.log('📄 Ticket config:', config);
            return config;
        }

        if (format === '80mm') {
            const config = {
                format: undefined,
                width: '8.01cm',
                height: '20cm',
                margin: {
                    top: '0',
                    right: '0',
                    bottom: '0',
                    left: '0'
                }
            };
            console.log('📄 80mm ticket config:', config);
            return config;
        }

        // Para A4, A5, etc.
        if (format === 'A4') {
            return {
                format: 'A4',
                width: undefined,
                height: undefined,
                margin: {
                    top: '6mm',
                    right: '6mm',
                    bottom: '6mm',
                    left: '6mm'
                }
            };
        }

        if (format === 'A5') {
            return {
                format: 'A5',
                width: undefined,
                height: undefined,
                margin: {
                    top: '8mm',
                    right: '8mm',
                    bottom: '8mm',
                    left: '8mm'
                }
            };
        }

        // Default: A4
        console.log('⚠️ Unknown format, using A4 default');
        return {
            format: 'A4',
            width: undefined,
            height: undefined,
            margin: {
                top: '6mm',
                right: '6mm',
                bottom: '6mm',
                left: '6mm'
            }
        };
    }

    /**
     * Genera un PDF desde HTML usando Puppeteer
     * @param html - HTML content
     * @param pageConfig - Configuración de página
     * @returns PDF Buffer
     */
    private async generatePdfFromHtml(html: string, pageConfig: PdfPageConfig): Promise<Buffer> {
        let browser;

        try {
            // Lanzar navegador headless
            browser = await puppeteer.launch({
                headless: true,
                args: [
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-gpu',
                ],
            });

            const page = await browser.newPage();

            // Establecer contenido HTML
            await page.setContent(html, {
                waitUntil: 'networkidle0',
            });

            // Generar PDF
            const pdfBuffer = await page.pdf({
                ...pageConfig,
                printBackground: true,
            });

            return Buffer.from(pdfBuffer);
        } catch (error) {
            console.error('Error generando PDF:', error);
            throw new BadRequestException(`Error al generar el PDF: ${error.message}`);
        } finally {
            if (browser) {
                await browser.close();
            }
        }
    }
}