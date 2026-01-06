import { Module } from '@nestjs/common';
import { CompanyController } from '../controllers/company.controller';
import { AuthModule } from 'src/modules/auth/infrastructure/config/auth.module';
import { HttpModule } from '@nestjs/axios';
import { CompanyCreateUseCase } from '../../application/use-cases/commands/company-create.use-case';
import { CompanyFindAllUseCase } from '../../application/use-cases/queries/company-find-all.use-case';
import { CompanyFindByIdUseCase } from '../../application/use-cases/queries/company-find-by-id.use-case';
import { CompanyUpdateUseCase } from '../../application/use-cases/commands/company-update.use-case';
import { CompanyCreateService } from '../../domain/services/commands/company-create.service';
import { CompanyFindAllService } from '../../domain/services/queries/company-find-all.service';
import { CompanyFindByIdService } from '../../domain/services/queries/company-find-by-id.service';
import { CompanyUpdateService } from '../../domain/services/commands/company-update.service';
import { CompanyRepositoryPort } from '../adapters/ports/company-repository.port';
import { CompanyRepositoryImpl } from '../adapters/implements/company-repository.impl';
import { ExternalServicesModule } from 'src/modules/external-services/infrastructure/config/external-services.module';

@Module({
  imports: [AuthModule, HttpModule, ExternalServicesModule],
  controllers: [CompanyController],
  providers: [
    CompanyCreateUseCase,
    CompanyFindAllUseCase,
    CompanyFindByIdUseCase,
    CompanyUpdateUseCase,
    CompanyCreateService,
    CompanyFindAllService,
    CompanyFindByIdService,
    CompanyUpdateService,
    {
      provide: CompanyRepositoryPort,
      useClass: CompanyRepositoryImpl,
    },
  ],
  exports: [
    CompanyCreateUseCase,
    CompanyFindAllUseCase,
    CompanyFindByIdUseCase,
    CompanyUpdateUseCase,
  ],
})
export class CompanyModule { }

