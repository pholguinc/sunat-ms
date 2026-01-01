import { Injectable, NotFoundException } from "@nestjs/common";
import { InvoiceDataForPdfDto, InvoiceItemDto } from "../../../application/dtos/responses/invoice-pdf-data.response.dto";
import { pdfFormatEnum } from "src/utils/enums/pdf-format.enums";
import * as fs from 'fs';
import * as path from 'path';
import * as Handlebars from 'handlebars';
import * as layouts from 'handlebars-layouts';
import { NumberLetters } from 'src/utils/functions.utils';

// Configuración de partials organizados por categoría
const PARTIALS_CONFIG = {
    // Layouts base
    layouts: [
        { name: 'base', path: 'layouts/base.hbs' },
    ],
    // Componentes compartidos
    components: [
        { name: 'total-letters', path: 'components/total-letters.hbs' },
        { name: 'type-payment', path: 'components/type-payment.hbs' },
        { name: 'cond-sale', path: 'components/cond-sale.hbs' },
        { name: 'client-info', path: 'components/client-info.hbs' },
        { name: 'items-table', path: 'components/items-table.hbs' },
        { name: 'header', path: 'components/header.hbs' },
        { name: 'footer', path: 'components/footer.hbs' },
        { name: 'totals-qr', path: 'components/totals-qr.hbs' },
        { name: 'payment-methods', path: 'components/payment-methods.hbs' },
        { name: 'additional-contacts', path: 'components/additional-contacts.hbs' },
        { name: 'thanks-message', path: 'components/thanks-message.hbs' },
    ],
    // Componentes específicos para ticket
    ticketComponents: [
        { name: 'header-ticket', path: 'components/header-ticket.hbs' },
        { name: 'client-info-ticket', path: 'components/client-info-ticket.hbs' },
        { name: 'footer-ticket', path: 'components/footer-ticket.hbs' },
        { name: 'items-table-ticket', path: 'components/items-table-ticket.hbs' },
        { name: 'totals-table-ticket', path: 'components/totals-table-ticket.hbs' },
        { name: 'payment-methods-ticket', path: 'components/payment-methods-ticket.hbs' },
        { name: 'additional-contacts-ticket', path: 'components/additional-contacts-ticket.hbs' },
        { name: 'thanks-message-ticket', path: 'components/thanks-message-ticket.hbs' },
    ],
    // Content templates
    content: [
        { name: 'a4-invoice-content', path: 'content/a4/invoice.hbs' },
        { name: 'ticket-invoice-content', path: 'content/ticket/invoice.hbs' },
    ],
};

@Injectable()
export class InvoicePdfTemplateService {
    private templates: Map<string, Handlebars.TemplateDelegate> = new Map();
    private readonly templatesBasePath: string;

    constructor() {
        this.templatesBasePath = path.join(process.cwd(), 'src', 'utils', 'templates');

        // Registrar helpers de handlebars-layouts para herencia
        Handlebars.registerHelper(layouts(Handlebars));

        // Registrar todos los partials
        this.registerAllPartials();

        // Cargar todos los templates de facturas
        this.loadInvoiceTemplates();
    }

    /**
     * Registra todos los partials definidos en PARTIALS_CONFIG
     */
    private registerAllPartials(): void {
        const allPartials = [
            ...PARTIALS_CONFIG.layouts,
            ...PARTIALS_CONFIG.components,
            ...PARTIALS_CONFIG.ticketComponents,
            ...PARTIALS_CONFIG.content,
        ];

        for (const partial of allPartials) {
            this.registerPartial(partial.name, partial.path);
        }
    }

    /**
     * Registra un partial individual
     */
    private registerPartial(name: string, relativePath: string): void {
        const fullPath = path.join(this.templatesBasePath, relativePath);

        if (fs.existsSync(fullPath)) {
            const html = fs.readFileSync(fullPath, 'utf-8');
            Handlebars.registerPartial(name, html);
        } else {
            console.warn(`⚠️ Partial no encontrado: ${name} en ${fullPath}`);
        }
    }

    /**
     * Carga todos los templates de facturas disponibles
     */
    private loadInvoiceTemplates(): void {
        const templatesDir = path.join(process.cwd(), 'src', 'utils', 'templates', 'layouts');

        // Template de ticket
        const ticketPath = path.join(templatesDir, 'ticket', 'invoice.hbs');
        if (fs.existsSync(ticketPath)) {
            const ticketHtml = fs.readFileSync(ticketPath, 'utf-8');
            this.templates.set('ticket', Handlebars.compile(ticketHtml));
        }
        // Template A4
        const a4Path = path.join(templatesDir, 'a4', 'invoice.hbs');
        if (fs.existsSync(a4Path)) {
            const a4Html = fs.readFileSync(a4Path, 'utf-8');
            this.templates.set('A4', Handlebars.compile(a4Html));
        }
    }

    /**
     * Obtiene el template según el formato
     */
    private getTemplateByFormat(format: string): Handlebars.TemplateDelegate {
        switch (format) {
            case 'ticket':
            case '80mm':
            case '50mm':
                return this.templates.get('ticket')!;
            case 'A4':
                return this.templates.get('A4')!;
            default:
                throw new NotFoundException(`Formato ${format} no soportado`);
        }
    }

    /**
     * Genera el HTML completo para el PDF de la factura
     * @param invoiceData - Datos completos de la factura
     * @param format - Formato del PDF
     * @returns HTML string
     */
    async generateHtml(invoiceData: InvoiceDataForPdfDto, format: string): Promise<string> {
        if (!invoiceData) {
            throw new NotFoundException('No se encontraron datos de la factura');
        }

        console.log('🎫 Format received:', format);

        // Obtener el template según el formato
        const template = this.getTemplateByFormat(format);

        if (!template) {
            throw new NotFoundException(`Formato ${format} no soportado`);
        }

        // Generar HTML con los datos de la factura
        return await this.generateTemplateHtml(invoiceData, template);
    }

    /**
     * Genera HTML usando un template específico
     */
    private async generateTemplateHtml(invoiceData: InvoiceDataForPdfDto, template: Handlebars.TemplateDelegate): Promise<string> {
        // Preparar datos para el template
        const documentNumber = invoiceData.serie || '';
        const correlativo = invoiceData.correlative || 0;
        const fullNumber = `${documentNumber}-${correlativo.toString().padStart(8, '0')}`;

        // Procesar items
        let items: InvoiceItemDto[] = [];
        if (invoiceData.detalles) {
            if (typeof invoiceData.detalles === 'string') {
                items = JSON.parse(invoiceData.detalles);
            } else {
                items = invoiceData.detalles as any;
            }
        }
        console.log('invoiceData.detalles', invoiceData.detalles)

        // Formatear items para el template
        const formattedItems = items.map(item => ({
            descripcion: item.descripcion || item.nombre || item.producto || '',
            cantidad: Math.round(Number(item.cantidad || 0)).toString(),
            unidad: item.unidad || 'NIU',
            precioUnitario: Number(item.mtoPrecioUnitario || 0).toFixed(2),
            total: (Number(item.mtoPrecioUnitario || 0) * Number(item.cantidad || 0)).toFixed(2),
            totalIgv: Number(item.valor_igv || 0).toFixed(2),
        }));

        // Generar QR Code
        const qrCodeDataUrl = await this.generateQRCode(invoiceData);

        // Determinar tipo de documento
        const serie = documentNumber.substring(0, 1); // Primer carácter de la serie
        const documentType = (serie === 'F') ? 'FACTURA ELECTRÓNICA' : 'BOLETA ELECTRÓNICA';
        const tipoDocCodigo = (serie === 'F') ? '01' : '03'; // Para el QR

        // Convertir total a letras con moneda correcta
        const totalNumero = Number(invoiceData.mtoImpVenta);
        const currency = invoiceData.moneda || 'PEN'; // Default: PEN (Soles)

        // Determinar nombre de moneda
        let currencyName = 'SOLES';
        let currencySymbol = 'S/';
        if (currency === 'USD') {
            currencyName = 'DÓLARES';
            currencySymbol = '$';
        }

        // Generar texto en letras usando función personalizada O usar valor guardado
        // La función NumberLetters ya incluye "con XX/100" y el nombre de la moneda correcto
        let totalEnLetras = '';

        // Buscar si existe leyenda con código 1000 (usa valorVenta para las letras)
        const leyendaMonto = Array.isArray(invoiceData.leyendas)
            ? invoiceData.leyendas.find((l: any) => l.code === '1000')
            : null;

        // Usar valorVenta para convertir a letras
        const valorVentaNumero = Number(invoiceData.valorVenta);

        if (leyendaMonto && leyendaMonto.value) {
            console.log('📝 Using stored legend for amount:', leyendaMonto.value);
            totalEnLetras = leyendaMonto.value;
        } else {
            console.log('⚠️ No stored legend found, calculating with valorVenta');
            totalEnLetras = NumberLetters(valorVentaNumero, currency).toUpperCase();
        }

        // Cargar logo en base64
        const logoPath = path.join(process.cwd(), 'src', 'assets', 'logo.webp');
        let logoBase64 = '';
        if (fs.existsSync(logoPath)) {
            const logoBuffer = fs.readFileSync(logoPath);
            logoBase64 = `data:image/webp;base64,${logoBuffer.toString('base64')}`;
        }

        // Crear objeto de datos para Handlebars
        const templateData = {
            logo: logoBase64,
            company: {
                razonSocial: invoiceData.company.razonSocial,
                numeroDocumento: invoiceData.company.numeroDocumento,
                domicilioFiscal: invoiceData.company.domicilioFiscal,
                distrito: invoiceData.company.distrito,
                provincia: invoiceData.company.provincia,
                telefono: invoiceData.company.telefono,
                email: invoiceData.company.correo,
            },
            customer: {
                name: invoiceData.customer.name,
                documentNumber: invoiceData.customer.documentNumber,
                address: invoiceData.customer.address || '',
            },
            documentNumber: fullNumber,
            documentType: documentType, // FACTURA o BOLETA
            documentTypeLabel: invoiceData.customer.documentType === '6' ? 'RUC' : 'DNI',
            fechaEmision: new Date(invoiceData.fechaEmision).toLocaleDateString('es-PE'),
            items: formattedItems,
            currencySymbol: currencySymbol, // S/ o $
            mtoOperGravadas: Number(invoiceData.mtoOperGravadas).toFixed(2),
            mtoOperInafectas: Number(invoiceData.mtoOperInafectas).toFixed(2),
            mtoOperExoneradas: Number(invoiceData.mtoOperExoneradas).toFixed(2),
            mtoIgv: Number(invoiceData.mtoIgv).toFixed(2),
            totalImpuestos: Number(invoiceData.mtoIgv).toFixed(2), // Alias para mtoIgv
            mtoImpVenta: Number(invoiceData.mtoImpVenta).toFixed(2),
            valorVenta: Number(invoiceData.valorVenta).toFixed(2), // Total CON IGV
            totalEnLetras: totalEnLetras, // Total convertido a letras con moneda
            paymentTerm: invoiceData.formaPagoTipo || '', // Forma de pago: CONTADO o CREDITO
            codigoHash: invoiceData.codigoHash || null,
            qrCode: qrCodeDataUrl, // QR como data URL
            currentYear: new Date().getFullYear(), // Año actual
        };

        // Generar HTML usando el template
        return template(templateData);
    }

    /**
     * Genera código QR según formato SUNAT
     * Formato: RUC|TipoDoc|Serie|Numero|IGV|Total|Fecha|TipoDocCliente|NumDocCliente
     */
    private async generateQRCode(invoiceData: InvoiceDataForPdfDto): Promise<string> {
        const QRCode = require('qrcode');

        // Extraer datos necesarios
        const ruc = invoiceData.company.numeroDocumento;
        const serie = invoiceData.serie || '';

        // Determinar tipo de documento: F=Factura(01), B=Boleta(03)
        const primerCaracter = serie.substring(0, 1).toUpperCase();
        const tipoDoc = (primerCaracter === 'F') ? '01' : '03';

        const numero = (invoiceData.correlative || 0).toString();
        const igv = Number(invoiceData.mtoIgv).toFixed(2);
        const total = Number(invoiceData.mtoImpVenta).toFixed(2);
        const fecha = new Date(invoiceData.fechaEmision).toISOString().split('T')[0]; // YYYY-MM-DD
        const tipoDocCliente = invoiceData.customer.documentType === '6' ? '6' : '1'; // 6=RUC, 1=DNI
        const numDocCliente = invoiceData.customer.documentNumber;

        // Formato SUNAT
        const qrText = `${ruc}|${tipoDoc}|${serie}|${numero}|${igv}|${total}|${fecha}|${tipoDocCliente}|${numDocCliente}`;

        console.log('📱 Generating QR with data:', qrText);
        console.log('📋 Document type detected:', primerCaracter === 'F' ? 'FACTURA (01)' : 'BOLETA (03)');

        // Generar QR como Data URL (base64)
        const qrDataUrl = await QRCode.toDataURL(qrText, {
            errorCorrectionLevel: 'M',
            type: 'image/png',
            width: 150,
            margin: 1,
        });

        return qrDataUrl;
    }
}
