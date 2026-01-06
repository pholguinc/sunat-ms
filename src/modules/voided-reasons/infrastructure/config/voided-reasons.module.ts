import { Module } from '@nestjs/common';
import { VoidedReasonsFindAllUseCase } from '../../application/use-cases/queries/voided-reasons-find-all.use-case';
import { VoidedReasonsFindAllService } from '../../domain/services/queries/voided-reasons-find-all.service';
import { VoidedReasonsRepositoryPort } from '../adapters/ports/voided-reasons-repository.port';
import { VoidedReasonsRepositoryImpl } from '../adapters/implements/voided-reasons-repository.impl';
import { VoidedReasonsController } from '../controllers/voided-reasons.controller';

@Module({
  imports: [],
  controllers: [VoidedReasonsController],
  providers: [
    VoidedReasonsFindAllService,
    VoidedReasonsFindAllUseCase,
    {
      provide: VoidedReasonsRepositoryPort,
      useClass: VoidedReasonsRepositoryImpl,
    },
  ],
})
export class VoidedReasonsModule { }