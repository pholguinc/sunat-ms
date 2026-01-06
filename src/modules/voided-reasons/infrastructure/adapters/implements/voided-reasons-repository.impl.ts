import { Injectable } from '@nestjs/common';
import { VoidedReasonsPaginatedResult, VoidedReasonsRepositoryPort } from '../ports/voided-reasons-repository.port';
import { PrismaService } from 'prisma/prisma.service';
import { VoidedReasonsPaginatedRequestDto } from 'src/modules/voided-reasons/application/dtos/requests/voided-reasons-paginated-request.dto';
import { VoidedReasonsFactory } from 'src/modules/voided-reasons/domain/factories/voided-reasons.factory';
import { VoidedReasonsEntity } from 'src/modules/voided-reasons/domain/entities/voided-reasons.entity';

@Injectable()
export class VoidedReasonsRepositoryImpl implements VoidedReasonsRepositoryPort {

    constructor(private readonly prisma: PrismaService) { }



    async findAll(request: VoidedReasonsPaginatedRequestDto): Promise<VoidedReasonsPaginatedResult> {
        const skip = (request.page - 1) * request.limit;

        const where: any = {
            activo: true,
        };

        if (request.search) {
            where.OR = [
                {
                    nombre: {
                        contains: request.search,
                        mode: 'insensitive',
                    },
                },
                {
                    categoria: {
                        contains: request.search,
                        mode: 'insensitive',
                    },
                },
                {
                    codigo: {
                        contains: request.search,
                        mode: 'insensitive',
                    },
                },
            ];
        }

        const [voidedReasons, totalItems] = await Promise.all([
            this.prisma.voidedReasons.findMany({
                where,
                skip,
                take: request.limit,
                orderBy: { orden: 'asc' },
            }),
            this.prisma.voidedReasons.count({ where }),
        ]);

        const totalPages = Math.ceil(totalItems / request.limit);

        return {
            items: voidedReasons.map(c => VoidedReasonsFactory.createFromPrisma(c)),
            currentPage: request.page,
            totalPages,
            totalItems,
        };
    }

    async findByName(name: string): Promise<VoidedReasonsEntity | null> {
        const result = await this.prisma.voidedReasons.findUnique({ where: { nombre: name } });
        return result ? VoidedReasonsFactory.createFromPrisma(result) : null;
    }

}