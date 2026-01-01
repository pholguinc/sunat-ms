import { Injectable } from "@nestjs/common/decorators";
import { SunatSoapQueryCdrService } from "src/modules/invoice/domain/services/commands/sunat-soap-query-cdr.service";

@Injectable()
export class SoapQueryCdrUseCase {
    constructor(
        private readonly soapService: SunatSoapQueryCdrService,
    ) { }

    async execute(request: {
        ruc: string;
        username: string;
        password: string;
        rucComprobante: string;
        tipoComprobante: string;
        serieComprobante: string;
        numeroComprobante: string;
    }) {
        console.log('requestcdr', request);

        const response = await this.soapService.send(
            request.ruc,
            request.username,
            request.password,
            request.rucComprobante,
            request.tipoComprobante,
            request.serieComprobante,
            request.numeroComprobante,
            process.cwd() + '/src/utils/soap/query_cdr.xml',
            process.env.SUNAT_WEBSERVICE_QUERY_CDR!,
        );

        console.log('responsecdr', response);

        return response;
    }

}
