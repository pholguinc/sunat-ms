# SUNAT Microservice (Facturación Electrónica)

This microservice handles the generation, signing, and sending of electronic documents (Facturas, Boletas, Notas de Crédito) to SUNAT (Perú) following UBL 2.1 standards.

## Features

- **Electronic Documents**: Support for **Facturas** (01), **Boletas** (03), and **Notas de Crédito** (07).
- **UBL 2.1 Generation**: valid XML generation compliant with SUNAT standards.
- **Digital Signing**:
  - Automatically signs XMLs using the company's X.509 certificate (pfx/p12 key).
  - **Immediate Signing**: XMLs are generated and signed immediately upon document creation in the database.
- **SUNAT Integration**:
  - SOAP connection to send documents.
  - Automatic CDR (Constancia de Recepción) processing and storage.
  - Reuses existing signed XMLs to avoid regeneration.
- **Smart Validation (Boletas)**:
  - Automatically detects and corrects document types for Boletas.
  - If a RUC (11 digits) is provided with Type '1' (DNI), it automatically corrects to Type '6' (RUC) to prevent Validation Error 2801.
  - Defaults to Type '0' (Doc. Trib. No. Dom. Sin. RUC) for non-standard lengths.
- **PDF Generation**: Generates A4 and Ticket format PDFs with QR codes and Hash.

## API Endpoints

### 1. Create Factura
`POST /invoices/create`
Creates a Factura, generates the signed XML, and saves it.

### 2. Create Boleta
`POST /bills/create`
Creates a Boleta, generates the signed XML, and saves it. Supports "Smart Type Detection" for customers.

### 3. Create Credit Note
`POST /credit-note`
Creates a Credit Note linked to a valid Factura or Boleta. Generates and signs XML immediately.

### 4. Send to SUNAT
`POST /send-sunat`
Sends a previously created document to SUNAT.
- Checks if signed XML exists in DB (optimized flow).
- Sends XML to SUNAT.
- Saves the CDR response.

### 5. Generate PDF
`GET /pdf/:id`/ `GET /pdf/:id/ticket`
Generates the visual representation.

## Setup

1. **Environment Variables**: Configure `.env` with database and SUNAT credentials.
2. **Certificates**: Ensure company certificates are loaded in the database (base64).
3. **Run**:
   ```bash
   pnpm install
   pnpm run start:dev
   ```

## Development Notes

- **XML Signing**: Logic is now centralized in the creation Use Cases (`InvoiceCreate`, `BillCreate`, `CreditNoteCreate`) to ensure XML is ready before sending.
- **Correlatives**: Managed via `DocumentSeries` in the database.
