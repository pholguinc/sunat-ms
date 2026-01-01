import { Injectable } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";
import { CreateCompanyRequestDto } from "../../../application/dtos/requests/create-company-request.dto";
import { Company } from "@prisma/client";
import { CompanyPaginatedResult, CompanyRepositoryPort } from "../ports/company-repository.port";
import { UpdateCompanyRequestDto } from "../../../application/dtos/requests/update-compnay-request.dto";
import { CompanyEntity } from "../../../domain/entities/company.entity";
import { encryptPassword } from "src/utils/functions.utils";
import { CompanyFactory } from "../../../domain/factories/company.factory";

@Injectable()
export class CompanyRepositoryImpl implements CompanyRepositoryPort {
  constructor(private readonly prisma: PrismaService) { }

  async create(
    request: CreateCompanyRequestDto,
    certificadoBase64: string,
  ): Promise<CompanyEntity> {
    const encryptedClave = encryptPassword(request.claveCertificado);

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
        certificado: certificadoBase64,
        claveCertificado: encryptedClave,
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

    // Si search es null o vacío, no aplica filtro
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
    const result = await this.prisma.company.update({
      where: { id },
      data: request,
    });
    return CompanyFactory.createFromPrisma(result);
  }
}