import { Injectable } from '@nestjs/common';
import { lastValueFrom } from 'rxjs';
import * as fs from 'fs';
import { HttpService } from '@nestjs/axios';

@Injectable()
export class SunatSoapService {
  constructor(
    private httpService: HttpService,
  ) { }

  async send(
    ruc: string,
    username: string,
    password: string,
    fileName: string,
    zipBase64: string,
    templatePath: string,
    sunatUrl: string,
  ): Promise<string> {
    const fileTemplate = fs.readFileSync(templatePath, 'utf8');

    const soapContent = fileTemplate
      .replace(
        '<wsse:Username></wsse:Username>',
        `<wsse:Username>${ruc}${username}</wsse:Username>`,
      )
      .replace(
        '<wsse:Password></wsse:Password>',
        `<wsse:Password>${password}</wsse:Password>`,
      )
      .replace('<fileName></fileName>', `<fileName>${fileName}.zip</fileName>`)
      .replace(
        '<contentFile></contentFile>',
        `<contentFile>${zipBase64}</contentFile>`,
      );

    const response$ = this.httpService.post(sunatUrl, soapContent, {
      headers: { 'Content-Type': 'text/xml; charset=utf-8' },
    });

    const response = await lastValueFrom(response$);

    console.log('📄 Respuesta SUNAT (status):', response.status);

    if (response.status !== 200) {
      throw new Error(`Error SUNAT: ${response.statusText}`);
    }

    return response.data;
  }
}
