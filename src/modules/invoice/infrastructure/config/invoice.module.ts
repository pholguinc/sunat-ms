import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { InvoiceHexController } from '../controllers/invoice-hex.controller';
import { SunatSoapService } from '../../domain/services/commands/sunat-soap.service';
import { SendToSunatUseCase } from '../../application/use-cases/commands/soap-sunat.use-case';
import { SunatHttpAdapter } from '../adapters/implements/sunat-http.adapter';
import { SunatClientPort } from '../adapters/ports/sunat-client.port';
import { InvoiceRepositoryPort } from '../adapters/ports/invoice-hex-repository.port';
import { InvoiceRepositoryImpl } from '../adapters/implements/invoice-repository.impl';
import { XmlSignerService } from '../../domain/services/commands/xml-signer.service';
import { InvoiceXmlGeneratorService } from '../../domain/services/commands/invoice-xml-generator.service';
import { SunatValidationService } from '../../domain/services/commands/sunat-validator.service';
import { InvoiceValidationService } from '../../domain/services/commands/invoice-validation.service';
import { AuthModule } from 'src/modules/auth/infrastructure/config/auth.module';
import { InvoiceCreateUseCase } from '../../application/use-cases/commands/invoices/invoice-create.use-case';
import { SunatSoapQueryCdrService } from '../../domain/services/commands/sunat-soap-query-cdr.service';
import { SoapQueryCdrUseCase } from '../../application/use-cases/commands/soap-query-cdr.use-case';
import { InvoicePdfTemplateService } from '../../domain/services/commands/invoice-pdf-template.service';
import { PdfGeneratorUseCase } from '../../application/use-cases/commands/pdf-generator.use-case';
import { PdfGeneratorService } from '../../domain/services/commands/pdf-generator.service';
import { XmlGeneratorService } from '../../domain/services/commands/xml-generator.service';
import { XmlDownloadUseCase } from '../../application/use-cases/commands/xml-download.use-case';
import { CdrDownloadUseCase } from '../../application/use-cases/commands/cdr-download.use-case';
import { BillCreateUseCase } from '../../application/use-cases/commands/bills/bill-create.use-case';
import { CreditNoteCreateUseCase } from '../../application/use-cases/commands/credit-note/credit-note-create.use-case';
import { CreditNoteXmlGeneratorService } from '../../domain/services/commands/credit-note-xml-generator.service';
import { DebitNoteCreateUseCase } from '../../application/use-cases/commands/debit-note/debit-note-create.use-case';
import { DebitNoteXmlGeneratorService } from '../../domain/services/commands/debit-note-xml-generator.service';
@Module({
  imports: [HttpModule, AuthModule],
  controllers: [InvoiceHexController],
  providers: [
    // Use Cases
    InvoiceCreateUseCase,
    CreditNoteCreateUseCase,
    DebitNoteCreateUseCase,
    SendToSunatUseCase,
    BillCreateUseCase,
    SoapQueryCdrUseCase,
    PdfGeneratorUseCase,
    XmlDownloadUseCase,
    CdrDownloadUseCase,
    // Domain Services
    InvoiceXmlGeneratorService,
    CreditNoteXmlGeneratorService,
    DebitNoteXmlGeneratorService,
    XmlSignerService,
    SunatSoapService,
    SunatSoapQueryCdrService,
    SunatValidationService,
    InvoiceValidationService,
    PdfGeneratorService,
    InvoicePdfTemplateService,
    XmlGeneratorService,
    // Repositories
    {
      provide: InvoiceRepositoryPort,
      useClass: InvoiceRepositoryImpl,
    },
    // Adapters
    {
      provide: SunatClientPort,
      useClass: SunatHttpAdapter,
    },
  ],
  exports: [InvoiceCreateUseCase, SendToSunatUseCase],
})
export class InvoiceModule { }