/**
 * Tipos personalizados para elementos UBL de SUNAT
 * Estos tipos evitan el uso de `as any` en el código
 */

// Tipo para Amount con currencyID
export interface UBLAmount {
    value: number;
    currencyID: string;
}

// Tipo para ID simple
export interface UBLID {
    value: string;
    schemeID?: string;
    schemeName?: string;
    schemeAgencyName?: string;
    schemeURI?: string;
}

// Tipo para PaymentMeansID
export interface UBLPaymentMeansID {
    value: string;
}

// Tipo para PaymentDueDate
export interface UBLPaymentDueDate {
    value: string; // Formato YYYY-MM-DD
}

// Tipo para cuota de pago (PaymentTerms para crédito)
export interface UBLPaymentInstallment {
    cuota: string;      // Cuota001, Cuota002, etc.
    monto: number;
    moneda: string;     // PEN, USD
    fechaPago: Date | string;
}

// Tipo para PaymentTerms completo
export interface UBLPaymentTerms {
    ID: UBLID;
    PaymentMeansID?: UBLPaymentMeansID[];
    amount?: UBLAmount;
    paymentduedate?: UBLPaymentDueDate;
}

// Tipo para la respuesta de SUNAT
export interface SUNATResponse {
    success: boolean;
    code?: string;
    message?: string;
    hash?: string;
    cdrBase64?: string;
}
