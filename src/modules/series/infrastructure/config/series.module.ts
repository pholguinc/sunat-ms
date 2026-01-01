import { Module } from '@nestjs/common';
import { SeriesCreateService } from '../../domain/services/commands/series-create.service';
import { SeriesCreateUseCase } from '../../application/use-cases/commands/series-create.use-case';
import { SeriesRepositoryPort } from '../adapters/ports/series-repository.port';
import { SeriesRepositoryImpl } from '../adapters/implements/series-repository.impl';
import { SeriesController } from '../controllers/series.controller';
import { BranchesRepositoryPort } from 'src/modules/branches/infrastructure/adapters/ports/branches-repository.port';
import { BranchesRepositoryImpl } from 'src/modules/branches/infrastructure/adapters/implements/branches-repository.impl';

@Module({
  imports: [],
  controllers: [SeriesController],
  providers: [
    SeriesCreateService,
    SeriesCreateUseCase,
    {
      provide: SeriesRepositoryPort,
      useClass: SeriesRepositoryImpl,
    },
    {
      provide: BranchesRepositoryPort,
      useClass: BranchesRepositoryImpl,
    },
  ],
})
export class SeriesModule {}
