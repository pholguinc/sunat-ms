import { Injectable } from '@nestjs/common';
import { lastValueFrom } from 'rxjs';
import * as fs from 'fs';
import { HttpService } from '@nestjs/axios';

@Injectable()
export class SunatSoapQueryCdrService {
    constructor(
        private httpService: HttpService,
    ) { }

    async send(
        ruc: string,
        username: string,
        password: string,
        rucComprobante: string,
        tipoComprobante: string,
        serieComprobante: string,
        numeroComprobante: string,
        templatePath: string,
        sunatUrl: string,
    ): Promise<string> {
        try {
            const fileTemplate = fs.readFileSync(templatePath, 'utf8');

            const soapContent = fileTemplate
                .replace(
                    '<wsse:Username></wsse:Username>',
                    `<wsse:Username>${ruc}${username}</wsse:Username>`,
                )
                .replace(
                    '<wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText"></wsse:Password>',
                    `<wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">${password}</wsse:Password>`,
                )
                .replace(
                    '<rucComprobante></rucComprobante>',
                    `<rucComprobante>${rucComprobante}</rucComprobante>`,
                )
                .replace(
                    '<tipoComprobante></tipoComprobante>',
                    `<tipoComprobante>${tipoComprobante}</tipoComprobante>`,
                )
                .replace(
                    '<serieComprobante></serieComprobante>',
                    `<serieComprobante>${serieComprobante}</serieComprobante>`,
                )
                .replace(
                    '<numeroComprobante></numeroComprobante>',
                    `<numeroComprobante>${numeroComprobante}</numeroComprobante>`,
                );

            const response$ = this.httpService.post(sunatUrl, soapContent, {
                headers: {
                    'Content-Type': 'text/xml; charset=utf-8',
                    'SOAPAction': 'urn:getStatus'
                },
            });

            console.log('📄 SOAP Content:', soapContent);

            console.log('📄 Sunat URL:', sunatUrl);

            const response = await lastValueFrom(response$);

            console.log('📄 Respuesta SUNAT (getStatus):', response);

            if (response.status !== 200) {
                throw new Error(`Error SUNAT: ${response.statusText}`);
            }

            return response.data;
        } catch (error) {
            console.error('❌ Error en SunatSoapQueryCdrService:', error);
            if (error.response) {
                console.error('📛 Response status:', error.response.status);
                console.error('📛 Response data:', error.response.data);
            }
            throw error;
        }
    }
}
