
import { Injectable } from "@nestjs/common";
import { DocumentNumber } from "../../value-objects/document-number.vo";
import { InvoiceLineEntity } from "../../entities/invoice-line.entity";
import { UBLXMLSerializer } from "src/utils/serializers/ublxml.serializer";
import { Leyenda } from "../../interfaces/leyenda.interface";
import { UBLCreditNoteFactory } from "../../factories/ubl-credit-note.factory";
import { Note } from "src/schemas/xsd/2.1/common/UBL_CommonBasicComponents_2.1";
import { DiscrepancyResponseDto, RelatedDocumentDto } from "src/modules/invoice/application/dtos/requests/credit-note-request.dto";

@Injectable()
export class CreditNoteXmlGeneratorService {
    generate(
        documentNumber: DocumentNumber,
        branch: any,
        customer: any,
        items: InvoiceLineEntity[],
        taxRate: number,
        discrepancyResponse: DiscrepancyResponseDto,
        relatedDocument: RelatedDocumentDto,
        leyendas?: Leyenda[],
    ): string {
        const ublCreditNote = UBLCreditNoteFactory.create(
            documentNumber,
            branch,
            customer,
            items,
            taxRate,
            discrepancyResponse,
            relatedDocument
        );

        if (leyendas) {
            ublCreditNote.note = leyendas.map(leyenda => ({
                value: leyenda.value,
                languageLocaleID: leyenda.code
            } as any));
        }

        const xml = UBLXMLSerializer.toCreditNoteXML(ublCreditNote);

        return xml;
    }
}
