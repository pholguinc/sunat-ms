
import { Injectable } from "@nestjs/common";
import { DocumentNumber } from "../../value-objects/document-number.vo";
import { InvoiceLineEntity } from "../../entities/invoice-line.entity";
import { UBLXMLSerializer } from "src/utils/serializers/ublxml.serializer";
import { Leyenda } from "../../interfaces/leyenda.interface";
import { UBLDebitNoteFactory } from "../../factories/ubl-debit-note.factory";
import { DebitNoteDiscrepancyResponseDto, DebitNoteRelatedDocumentDto } from "src/modules/invoice/application/dtos/requests/debit-note-request.dto";

@Injectable()
export class DebitNoteXmlGeneratorService {
    generate(
        documentNumber: DocumentNumber,
        branch: any,
        customer: any,
        items: InvoiceLineEntity[],
        taxRate: number,
        discrepancyResponse: DebitNoteDiscrepancyResponseDto,
        relatedDocument: DebitNoteRelatedDocumentDto,
        leyendas?: Leyenda[],
    ): string {
        const ublDebitNote = UBLDebitNoteFactory.create(
            documentNumber,
            branch,
            customer,
            items,
            taxRate,
            discrepancyResponse,
            relatedDocument
        );

        if (leyendas) {
            ublDebitNote.note = leyendas.map(leyenda => ({
                value: leyenda.value,
                languageLocaleID: leyenda.code
            } as any));
        }

        const xml = UBLXMLSerializer.toDebitNoteXML(ublDebitNote);

        return xml;
    }
}

