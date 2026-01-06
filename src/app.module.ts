
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CompanyModule } from './modules/company/infrastructure/config/company.module';
import { PrismaModule } from 'prisma/prisma.module';
import { AuthModule } from './modules/auth/infrastructure/config/auth.module';
import { ExternalServicesModule } from './modules/external-services/infrastructure/config/external-services.module';
import { AppService } from './app.service';
import { ConfigService } from '@nestjs/config';
import { BranchesModule } from './modules/branches/infrastructure/config/branches.module';
import { SeriesModule } from './modules/series/infrastructure/config/series.module';
import { InvoiceModule } from './modules/invoice/infrastructure/config/invoice.module';
import { VoidedReasonsModule } from './modules/voided-reasons/infrastructure/config/voided-reasons.module';
import { RolesModule } from './modules/roles/infrastructure/config/roles.module';
import { ModulesPermissionsModule } from './modules/modules-permissions/infrastructure/config/modules-permissions.module';
import { PermissionsModule } from './modules/permissions/infrastructure/config/permissions.module';
import { SystemConfigModule } from './modules/system-config/infrastructure/config/system-config.module';
@Module({
  imports: [SystemConfigModule, RolesModule, ModulesPermissionsModule, VoidedReasonsModule, PermissionsModule,
    InvoiceModule,
    SeriesModule,
    BranchesModule,
    CompanyModule,
    PrismaModule,
    AuthModule,
    ExternalServicesModule,
  ],
  controllers: [AppController],
  providers: [AppService, ConfigService],
})
export class AppModule { }
