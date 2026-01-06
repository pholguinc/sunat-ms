export class CompanyEntity {
    id: string;
    razonSocial: string;
    numeroDocumento: string;
    nombreComercial: string;
    estado: string;
    condicion: string;
    domicilioFiscal: string;
    ubigeo: string;
    provincia: string;
    distrito: string;
    departamento: string;
    tipoVia: string;
    nombreVia: string;
    codigoZona: string;
    tipoZona: string;
    interior: string;
    lote: string;
    esAgenteRetencion: boolean;
    esBuenContribuyente: boolean;
    localesAnexos: string;
    tipoContribuyente: string;
    actividadEconomica: string;
    numeroEmpleados: string;
    tipoFacturacion: string;
    tipoContabilidad: string;
    comercioExterior: string;
    igv: number;
    tipoCambio: number;
    correo: string;
    telefono: string;
    certificado: string; // Base64 content
    claveCertificado: string | null; // Typically encrypted or null if PEM
    usuarioSecundarioProduccion: string;
    claveUsuarioSecundarioProduccion: string;
    esProduccion: boolean;
    createdAt?: Date;
    updatedAt?: Date;

    // Constructor to optionally initialize
    constructor(partial: Partial<CompanyEntity>) {
        Object.assign(this, partial);
    }
}
