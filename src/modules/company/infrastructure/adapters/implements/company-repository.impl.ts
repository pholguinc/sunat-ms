import { Injectable } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";
import { CreateCompanyRequestDto } from "../../../application/dtos/requests/create-company-request.dto";
import { Company } from "@prisma/client";
import { CompanyPaginatedResult, CompanyRepositoryPort } from "../ports/company-repository.port";
import { UpdateCompanyRequestDto } from "../../../application/dtos/requests/update-compnay-request.dto";
import { CompanyEntity } from "../../../domain/entities/company.entity";
import { CompanyFactory } from "../../../domain/factories/company.factory";

import { convertPfxToPem } from "src/utils/certificate.utils";
import { encryptPassword } from "src/utils/functions.utils";

@Injectable()
export class CompanyRepositoryImpl implements CompanyRepositoryPort {
  constructor(private readonly prisma: PrismaService) { }

  async create(
    request: CreateCompanyRequestDto,
    certificadoBase64: string,
  ): Promise<CompanyEntity> {


    let certPem = '';
    try {
      certPem = convertPfxToPem(certificadoBase64, request.claveCertificado);
    } catch (e) {
      throw new Error('Error al procesar el certificado digital. Verifique la contraseña y el archivo.');
    }

    // Convertir campos booleanos a booleanos reales
    const esAgenteRetencion = request.esAgenteRetencion === true;
    const esBuenContribuyente = request.esBuenContribuyente === true;
    const esProduccion = request.esProduccion === true;

    const result = await this.prisma.company.create({
      data: {
        ...request,
        esAgenteRetencion,
        esBuenContribuyente,
        esProduccion,
        certificado: certPem,
        claveCertificado: encryptPassword(request.claveCertificado)
      },
    });

    return CompanyFactory.createFromPrisma(result);
  }

  async findAll(
    page: number,
    limit: number,
    search: string | null,
  ): Promise<CompanyPaginatedResult> {
    const skip = (page - 1) * limit;

    const where = search
      ? {
        numeroDocumento: {
          contains: search,
          mode: 'insensitive' as const,
        },
      }
      : {};

    const [companies, totalItems] = await Promise.all([
      this.prisma.company.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.company.count({ where }),
    ]);

    const totalPages = Math.ceil(totalItems / limit);

    return {
      items: companies.map(c => CompanyFactory.createFromPrisma(c)),
      currentPage: page,
      totalPages,
      totalItems,
    };
  }

  async findById(id: string): Promise<CompanyEntity | null> {
    const result = await this.prisma.company.findUnique({ where: { id } });
    return result ? CompanyFactory.createFromPrisma(result) : null;
  }

  async update(id: string, request: UpdateCompanyRequestDto): Promise<CompanyEntity> {
    const data: any = { ...request };

    if (request.certificado && request.claveCertificado) {
      try {
        const certPem = convertPfxToPem(request.certificado, request.claveCertificado);
        data.certificado = certPem;
        // claveCertificado is already in data (plain text)
      } catch (e) {
        throw new Error('Error al procesar el certificado digital en actualización.');
      }
    }

    const result = await this.prisma.company.update({
      where: { id },
      data: data,
    });
    return CompanyFactory.createFromPrisma(result);
  }
}