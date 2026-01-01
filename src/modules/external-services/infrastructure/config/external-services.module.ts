import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ExternalServicesController } from '../controllers/external-services.controller';
import { SearchReniecUseCase } from '../../application/use-cases/queries/search-reniec.use-case';
import { SearchSunatUseCase } from '../../application/use-cases/queries/search-sunat.use-case';
import { SearchExchangeRateUseCase } from '../../application/use-cases/queries/search-exchange-rate.use-case';
import { ExternalServicesRepositoryImpl } from '../adapters/implements/external-services-repository.impl';
import { ExternalServicesRepositoryPort } from '../../domain/interfaces/external-services-repository.port';
import { SearchReniecService } from '../../domain/services/queries/search-reniec.service';
import { SearchSunatService } from '../../domain/services/queries/search-sunat.service';
import { SearchExchangeRateService } from '../../domain/services/queries/search-exchange-rate.service';


@Module({
  imports: [HttpModule],
  controllers: [ExternalServicesController],
  providers: [
    SearchReniecUseCase,
    SearchSunatUseCase,
    SearchExchangeRateUseCase,
    SearchReniecService,
    SearchSunatService,
    SearchExchangeRateService,
    {
      provide: ExternalServicesRepositoryPort,
      useClass: ExternalServicesRepositoryImpl,
    },
  ],
  exports: [
    SearchReniecUseCase,
    SearchSunatUseCase,
    SearchExchangeRateUseCase,
  ],
})
export class ExternalServicesModule { }
