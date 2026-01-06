import { Module } from '@nestjs/common';
import { RolesController } from '../controllers/roles.controller';
import { RolesRepositoryImpl } from '../adapters/implements/roles-repository.impl';
import { RolesCreateUseCase } from '../../application/use-cases/commands/roles-create.use-case';
import { RolesUpdateUseCase } from '../../application/use-cases/commands/roles-update.use-case';
import { RolesUpdateStatusUseCase } from '../../application/use-cases/commands/roles-update-status.use-case';
import { RolesFindAllUseCase } from '../../application/use-cases/queries/roles-find-all.use-case';
import { RolesFindOneUseCase } from '../../application/use-cases/queries/roles-find-one.use-case';
import { RolesCreateService } from '../../domain/services/commands/roles-create.service';
import { RolesUpdateService } from '../../domain/services/commands/roles-update.service';
import { RolesUpdateStatusService } from '../../domain/services/commands/roles-update-status.service';
import { RolesFindAllService } from '../../domain/services/queries/roles-find-all.service';
import { RolesFindOneService } from '../../domain/services/queries/roles-find-one.service';
import { RolesRepositoryPort } from '../adapters/ports/roles-repository.port';
import { AuthModule } from 'src/modules/auth/infrastructure/config/auth.module';
import { PermissionsModule } from 'src/modules/permissions/infrastructure/config/permissions.module';

@Module({
  imports: [AuthModule, PermissionsModule],
  controllers: [RolesController],
  providers: [
    RolesCreateService,
    RolesFindOneService,
    RolesUpdateService,
    RolesUpdateStatusService,
    RolesFindAllService,
    RolesCreateUseCase,
    RolesFindOneUseCase,
    RolesUpdateUseCase,
    RolesUpdateStatusUseCase,
    RolesFindAllUseCase,


    {
      provide: RolesRepositoryPort,
      useClass: RolesRepositoryImpl,
    },
  ],
  exports: [],
})
export class RolesModule { }