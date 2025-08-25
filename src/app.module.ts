import { forwardRef, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { HandleFileModule } from './handle-file/handle-file.module';

import { DashboardModule } from './dashboard/dashboard.module';
import { ChartModule } from './chart/chart.module';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { DataGenerationModule } from './data-generation/data-generation.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    EventEmitterModule.forRoot(),
    forwardRef(() => PrismaModule),
    forwardRef(() => DashboardModule),
    forwardRef(() => ChartModule),
    forwardRef(() => HandleFileModule),
    forwardRef(() => DataGenerationModule),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
