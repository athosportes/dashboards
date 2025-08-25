import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreatChartDTO } from '../dto/create-chart.dto';
import { InputJsonValue } from '../../../../generated/prisma/runtime/library';

@Injectable()
export class CreateChartUseCase {
  private readonly logger = new Logger(CreateChartUseCase.name);
  constructor(private readonly prismaService: PrismaService) {}

  async execute(data: CreatChartDTO) {
    try {
      await this.prismaService.chart.create({
        data: {
          chartType: data.chartType,
          title: data.title,
          dashboardId: data.dashboardId,
          data: data.data as InputJsonValue,
        },
      });
    } catch (err) {
      this.logger.error('ERROR_TO_CREATE_CHART', data, err);
      throw new BadRequestException('Error to create chart');
    }
  }
}
