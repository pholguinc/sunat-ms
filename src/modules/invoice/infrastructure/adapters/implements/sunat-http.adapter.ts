import { Injectable } from "@nestjs/common";
import { SunatClientPort } from "../ports/sunat-client.port";
import { HttpService } from "@nestjs/axios";
import { lastValueFrom } from "rxjs";

@Injectable()
export class SunatHttpAdapter implements SunatClientPort {
  constructor(private readonly httpService: HttpService) {}

  async sendInvoice(soapContent: string, url: string): Promise<string> {
    const response$ = this.httpService.post(url, soapContent, {
      headers: { 'Content-Type': 'text/xml; charset=utf-8' },
    });

    const response = await lastValueFrom(response$);
    return response.data;
  }
}
