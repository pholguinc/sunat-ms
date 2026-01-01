import { Module } from '@nestjs/common';
import { BranchesController } from '../controllers/branches.controller';
import { BranchesRepositoryPort } from '../adapters/ports/branches-repository.port';
import { BranchesRepositoryImpl } from '../adapters/implements/branches-repository.impl';
import { BranchesCreateService } from '../../domain/services/commands/branches-create.service';
import { BranchesCreateUseCase } from '../../application/use-cases/commands/branches-create.use-case';

@Module({
  imports: [],
  controllers: [BranchesController],
  providers: [
    BranchesCreateService,
    BranchesCreateUseCase,
    {
      provide: BranchesRepositoryPort,
      useClass: BranchesRepositoryImpl,
    },
  ],
})
export class BranchesModule {}