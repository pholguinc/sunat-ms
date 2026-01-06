import { Module } from '@nestjs/common';
import { ModulesPermissionsController } from '../controllers/modules-permissions.controller';
import { ModulesPermissionsCreateService } from '../../domain/services/commands/modules-permissions-create.service';
import { ModulesPermissionsRepositoryImpl } from '../adapters/implements/modules-permissions-repository.impl';
import { ModulesPermissionsRepositoryPort } from '../adapters/ports/modules-permissions-repository.port';
import { ModulesPermissionsCreateUseCase } from '../../application/use-cases/commands/modules-permissions-create.use-case';
import { ModulesPermissionsUpdateService } from '../../domain/services/commands/modules-permissions-update.service';
import { ModulesPermissionsUpdateUseCase } from '../../application/use-cases/commands/modules-permissions-update.use-case';
import { ModulesPermissionsUpdateStatusService } from '../../domain/services/commands/modules-permissions-update-status.service';
import { ModulesPermissionsUpdateStatusUseCase } from '../../application/use-cases/commands/modules-permissions-update-status.use-case';
import { ModulesPermissionsFindAllService } from '../../domain/services/queries/modules-permissions-find-all.service';
import { ModulesPermissionsFindAllUseCase } from '../../application/use-cases/queries/modules-permissions-find-all.use-case';
import { ModulesPermissionsFindOneService } from '../../domain/services/queries/modules-permissions-find-one.service';
import { ModulesPermissionsFindOneUseCase } from '../../application/use-cases/queries/modules-permissions-find-one.use-case';

@Module({
  imports: [],
  controllers: [ModulesPermissionsController],
  providers: [
    ModulesPermissionsCreateService,
    ModulesPermissionsUpdateService,
    ModulesPermissionsUpdateStatusService,
    ModulesPermissionsFindAllService,
    ModulesPermissionsFindOneService,
    ModulesPermissionsCreateUseCase,
    ModulesPermissionsUpdateUseCase,
    ModulesPermissionsUpdateStatusUseCase,
    ModulesPermissionsFindAllUseCase,
    ModulesPermissionsFindOneUseCase,

    {
      provide: ModulesPermissionsRepositoryPort,
      useClass: ModulesPermissionsRepositoryImpl,
    },
  ],
})
export class ModulesPermissionsModule {}
