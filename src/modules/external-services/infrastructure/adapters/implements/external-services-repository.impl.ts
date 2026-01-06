import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { HttpService } from '@nestjs/axios';
import { catchError, map, Observable, throwError } from "rxjs";
import { ExternalServicesRepositoryPort } from "../../../domain/interfaces/external-services-repository.port";
import { ReniecPersonEntity } from "../../../domain/entities/reniec-person.entity";
import { SunatCompanyEntity } from "../../../domain/entities/sunat-company.entity";
import { ExchangeRateEntity } from "../../../domain/entities/exchange-rate.entity";

@Injectable()
export class ExternalServicesRepositoryImpl implements ExternalServicesRepositoryPort {
    constructor(private readonly httpService: HttpService) { }

    getDataReniec(dni: string): Observable<ReniecPersonEntity> {
        if (!process.env.RENIEC_SUNAT_API_URL) {
            throw new HttpException('RENIEC_SUNAT_API_URL no configurada', HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return this.httpService
            .get(`${process.env.RENIEC_SUNAT_API_URL}/reniec/dni/`, {
                headers: {
                    Authorization: `Bearer ${process.env.RENIEC_SUNAT_API_TOKEN}`,
                    'Content-Type': 'application/json',
                },
                params: {
                    numero: dni,
                },
            })
            .pipe(
                map((response) => {
                    const data = response.data;
                    return {
                        dni: data.document_number,
                        nombres: data.first_name,
                        apellidoPaterno: data.first_last_name,
                        apellidoMaterno: data.second_last_name,
                    } as ReniecPersonEntity;
                }),
                catchError((error) => {
                    return throwError(
                        () =>
                            new HttpException(
                                `Error RENIEC: ${JSON.stringify(error.response?.data) || error.message}`,
                                HttpStatus.BAD_REQUEST,
                            ),
                    );
                }),
            );
    }

    getDataSunat(ruc: string): Observable<SunatCompanyEntity> {
        if (!process.env.RENIEC_SUNAT_API_URL) {
            throw new HttpException('RENIEC_SUNAT_API_URL no configurada', HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return this.httpService
            .get(`${process.env.RENIEC_SUNAT_API_URL}/sunat/ruc/full`, {
                headers: {
                    Authorization: `Bearer ${process.env.RENIEC_SUNAT_API_TOKEN}`,
                    'Content-Type': 'application/json',
                },
                params: {
                    numero: ruc,
                },
            })
            .pipe(
                map((response) => {
                    const data = response.data;
                    return {
                        ruc: data.numero_documento,
                        razonSocial: data.razon_social,
                        estado: data.estado,
                        condicion: data.condicion,
                        direccion: data.direccion,
                        ubigeo: data.ubigeo,
                        departamento: data.departamento,
                        provincia: data.provincia,
                        distrito: data.distrito,
                        esAgenteRetencion: data.es_agente_retencion,
                        esBuenContribuyente: data.es_buen_contribuyente,
                        tipo: data.tipo,
                        actividadEconomica: data.actividad_economica,
                        numeroTrabajadores: data.numero_trabajadores,
                        tipoFacturacion: data.tipo_facturacion,
                        tipoContabilidad: data.tipo_contabilidad,
                        comercioExterior: data.comercio_exterior,
                    } as SunatCompanyEntity;
                }),
                catchError((error) => {
                    return throwError(
                        () =>
                            new HttpException(
                                `Error SUNAT: ${(error.response?.data?.message) || error.message}`,
                                HttpStatus.BAD_REQUEST,
                            ),
                    );
                }),
            );
    }

    getDataExchangeRate(): Observable<ExchangeRateEntity> {
        if (!process.env.RENIEC_SUNAT_API_URL) {
            throw new HttpException('RENIEC_SUNAT_API_URL no configurada', HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return this.httpService
            .get(`${process.env.RENIEC_SUNAT_API_URL}/tipo-cambio/sbs/accounting`, {
                headers: {
                    Authorization: `Bearer ${process.env.RENIEC_SUNAT_API_TOKEN}`,
                    'Content-Type': 'application/json',
                },
                params: {
                    currency: 'USD',
                },
            })
            .pipe(
                map((response) => {
                    return response.data as ExchangeRateEntity;
                }),
                catchError((error) => {
                    return throwError(
                        () =>
                            new HttpException(
                                `Error Cambio: ${JSON.stringify(error.response?.data) || error.message}`,
                                HttpStatus.BAD_REQUEST,
                            ),
                    );
                }),
            );
    }
}
