import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class FindAllDashboardsUseCase {
  constructor(private readonly prismaService: PrismaService) {}
  async execute(params: Record<string, unknown>) {
    try {
      return await this.prismaService.dashboard.findMany({
        where: {
          ...params,
        },
        include: { charts: true },
      });
    } catch {
      throw new BadRequestException('Error to find all dashboards.');
    }
  }
}
