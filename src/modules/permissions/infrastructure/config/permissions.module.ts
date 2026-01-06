import { Module } from '@nestjs/common';
import { PermissionsController } from '../controllers/permissions.controller';
import { PermissionsRepositoryImpl } from '../adapters/implements/permissions-repository.impl';
import { PermissionsCreateUseCase } from '../../application/use-cases/commands/permissions-create.use-case';
import { PermissionsUpdateUseCase } from '../../application/use-cases/commands/permissions-update.use-case';
import { PermissionsFindAllUseCase } from '../../application/use-cases/queries/permissions-find-all.use-case';
import { PermissionsFindOneUseCase } from '../../application/use-cases/queries/permissions-find-one.use-case';
import { PermissionsCreateService } from '../../domain/services/commands/permissions-create.service';
import { PermissionsUpdateService } from '../../domain/services/commands/permissions-update.service';
import { PermissionsFindAllService } from '../../domain/services/queries/permissions-find-all.service';
import { PermissionsFindOneService } from '../../domain/services/queries/permissions-find-one.service';
import { PermissionsRepositoryPort } from '../adapters/ports/permissions-repository.port';
import { PermissionsUpdateStatusService } from '../../domain/services/commands/permission-update-status.service';
import { PermissionsUpdateStatusUseCase } from '../../application/use-cases/commands/permission-update-status.use-case';

@Module({
  imports: [],
  controllers: [PermissionsController],
  providers: [
    PermissionsCreateService,
    PermissionsFindOneService,
    PermissionsUpdateService,
    PermissionsUpdateStatusService,
    PermissionsFindAllService,
    PermissionsCreateUseCase,
    PermissionsFindOneUseCase,
    PermissionsUpdateUseCase,
    PermissionsUpdateStatusUseCase,
    PermissionsFindAllUseCase,

    {
      provide: PermissionsRepositoryPort,
      useClass: PermissionsRepositoryImpl,
    },
  ],
  exports: [PermissionsRepositoryPort],
})
export class PermissionsModule { }