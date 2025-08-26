import { forwardRef, Module } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { CreateDashboardUseCase } from './app/use-cases/create-dashboard.use-case';
import { PrismaModule } from '../prisma/prisma.module';
import { ChartModule } from '../chart/chart.module';
import { FindDashboardByIdUseCase } from './app/use-cases/find-dashboard-by-id.use-case';
import { UpdateDashboardUseCase } from './app/use-cases/update-dashboard.use-case';
import { FindAllDashboardsUseCase } from './app/use-cases/find-all-dashboards.use-case';

@Module({
  controllers: [DashboardController],
  exports: [DashboardModule, UpdateDashboardUseCase],
  imports: [forwardRef(() => PrismaModule), forwardRef(() => ChartModule)],
  providers: [
    CreateDashboardUseCase,
    FindDashboardByIdUseCase,
    UpdateDashboardUseCase,
    FindAllDashboardsUseCase,
  ],
})
export class DashboardModule {}
