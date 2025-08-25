import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class FindDashboardByIdUseCase {
  constructor(private readonly prismaService: PrismaService) {}

  async execute(id: string) {
    try {
      const dashboard = await this.prismaService.dashboard.findUnique({
        where: { id: id },
        include: { charts: true },
      });
      return dashboard;
    } catch (err) {
      throw new BadRequestException('Error to find dashboard.');
    }
  }
}
