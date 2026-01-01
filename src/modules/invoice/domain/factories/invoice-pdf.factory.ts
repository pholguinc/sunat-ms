import { InvoiceDataForPdfDto, CompanyDataDto, BranchDataDto, CustomerDataDto, InvoiceDocumentDataDto, InvoiceFeeDataDto } from "../../application/dtos/responses/invoice-pdf-data.response.dto";

export class InvoicePdfFactory {
    /**
     * Convierte los datos de Prisma a InvoiceDataForPdf
     * @param prismaData - Datos crudos de Prisma
     * @returns Datos formateados para PDF
     */
    static toPdfData(prismaData: any): InvoiceDataForPdfDto {
        if (!prismaData) {
            throw new Error('Los datos de la factura son requeridos');
        }

        return {
            id: prismaData.id,
            company: this.formatCompany(prismaData.company),
            branch: this.formatBranch(prismaData.branch),
            customer: this.formatCustomer(prismaData.customer),
            invoiceDocuments: this.formatInvoiceDocuments(prismaData.invoiceDocuments || []),
            invoiceFees: this.formatInvoiceFees(prismaData.invoiceFees || []),
            fechaEmision: new Date(prismaData.fechaEmision),
            fechaVencimiento: prismaData.fechaVencimiento ? new Date(prismaData.fechaVencimiento) : undefined,
            moneda: prismaData.moneda,
            formaPagoTipo: prismaData.formaPagoTipo,
            formaPagoCuotas: prismaData.formaPagoCuotas
                ? (typeof prismaData.formaPagoCuotas === 'string'
                    ? JSON.parse(prismaData.formaPagoCuotas)
                    : prismaData.formaPagoCuotas)
                : undefined,
            mtoOperGravadas: Number(prismaData.mtoOperGravadas),
            mtoOperExoneradas: Number(prismaData.mtoOperExoneradas),
            mtoOperInafectas: Number(prismaData.mtoOperInafectas),
            mtoOperGratuitas: Number(prismaData.mtoOperGratuitas),
            mtoIgv: Number(prismaData.mtoIgv),
            mtoImpVenta: Number(prismaData.mtoImpVenta),
            valorVenta: Number(prismaData.valorVenta),
            detalles: prismaData.detalles,
            leyendas: prismaData.leyendas,
            codigoHash: prismaData.codigoHash,
            serie: prismaData.serie,
            correlative: prismaData.correlative,
        };
    }

    private static formatCompany(company: any): CompanyDataDto {
        if (!company) {
            throw new Error('Los datos de la empresa son requeridos');
        }

        return {
            razonSocial: company.razonSocial,
            nombreComercial: company.nombreComercial,
            numeroDocumento: company.numeroDocumento,
            domicilioFiscal: company.domicilioFiscal,
            distrito: company.distrito,
            provincia: company.provincia,
            departamento: company.departamento,
            telefono: company.telefono,
            correo: company.correo,
        };
    }

    private static formatBranch(branch: any): BranchDataDto {
        if (!branch) {
            throw new Error('Los datos de la sucursal son requeridos');
        }

        return {
            id: branch.id,
            name: branch.name,
            address: branch.address,
            phone: branch.phone,
            email: branch.email,
        };
    }

    private static formatCustomer(customer: any): CustomerDataDto {
        if (!customer) {
            throw new Error('Los datos del cliente son requeridos');
        }

        return {
            id: customer.id,
            documentType: customer.documentType,
            documentNumber: customer.documentNumber,
            name: customer.name,
            address: customer.address || undefined,
            email: customer.email || undefined,
            ubigeo: customer.ubigeo || undefined,
        };
    }

    private static formatInvoiceDocuments(documents: any[]): InvoiceDocumentDataDto[] {
        return documents.map(doc => ({
            id: doc.id,
            documentSeries: doc.documentSeries ? {
                id: doc.documentSeries.id,
                serie: doc.documentSeries.serie,
                correlative: doc.documentSeries.correlative,
            } : undefined,
            receiptType: {
                id: doc.receiptType.id,
                name: doc.receiptType.name,
                code: doc.receiptType.code,
            },
        }));
    }

    private static formatInvoiceFees(fees: any[]): InvoiceFeeDataDto[] {
        return fees.map(fee => ({
            id: fee.id,
            number: fee.number,
            amount: Number(fee.amount),
            expirationDate: new Date(fee.expirationDate),
            status: fee.status,
        }));
    }
}
