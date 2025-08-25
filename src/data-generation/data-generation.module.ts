import { forwardRef, Module } from '@nestjs/common';
import { DataGenerationService } from './data-generation.service';
import { HandleFileModule } from '../handle-file/handle-file.module';
import { ChartModule } from '../chart/chart.module';
import { DashboardModule } from '../dashboard/dashboard.module';

@Module({
  controllers: [],
  exports: [],
  imports: [
    forwardRef(() => HandleFileModule),
    forwardRef(() => ChartModule),
    forwardRef(() => DashboardModule),
  ],
  providers: [DataGenerationService],
})
export class DataGenerationModule {}
