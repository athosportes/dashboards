import { forwardRef, Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { CreateChartUseCase } from './app/use-cases/create-chart.use-case';
import { DashboardModule } from '../dashboard/dashboard.module';

@Module({
  controllers: [],
  exports: [ChartModule, CreateChartUseCase],
  imports: [forwardRef(() => PrismaModule), forwardRef(() => DashboardModule)],
  providers: [CreateChartUseCase],
})
export class ChartModule {}
