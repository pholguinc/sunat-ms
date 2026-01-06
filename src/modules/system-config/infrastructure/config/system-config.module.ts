import { Module } from '@nestjs/common';
import { PrismaModule } from 'prisma/prisma.module';
import { SystemConfigController } from '../controllers/system-config.controller';
import { SystemConfigRepositoryPort } from '../adapters/ports/system-config-repository.port';
import { SystemConfigRepositoryImpl } from '../adapters/implements/system-config-repository.impl';
import { SystemConfigFindByBranchService } from '../../domain/services/queries/system-config-find-by-branch.service';
import { SystemConfigFindByBranchUseCase } from '../../application/use-cases/queries/system-config-find-by-branch.use-case';

@Module({
  imports: [PrismaModule],
  controllers: [SystemConfigController],
  providers: [
    {
      provide: SystemConfigRepositoryPort,
      useClass: SystemConfigRepositoryImpl,
    },
    SystemConfigFindByBranchService,
    SystemConfigFindByBranchUseCase,
  ],
  exports: [SystemConfigRepositoryPort],
})
export class SystemConfigModule { }