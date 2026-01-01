import { Prisma } from "@prisma/client";
import { CustomerRequestDto } from "./customer-request.dto";
import { SaleRequestDto } from "./sale-request.dto";
import { Leyenda } from "../../../domain/interfaces/leyenda.interface";
import { PaymentTypeEnum } from "src/utils/enums/invoice.enums";
import { UBLPaymentInstallment } from "../../../domain/types/ubl.types";


type BranchWithRelations = Prisma.BranchGetPayload<{
    include: { company: true; series: true }
}>;

export class InvoiceSendSunatRequestDto {
    savedDocument: any;
    documentNumber: any;
    operationType?: string;
    branch: BranchWithRelations;
    customer: CustomerRequestDto;
    items: any;
    sale: SaleRequestDto;
    formaPagoTipo?: PaymentTypeEnum;
    formaPagoCuotas?: UBLPaymentInstallment[];
    leyendas?: Leyenda[];
    documentosRelacionados?: any[];
}