import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { UpdateDashboardDTO } from '../dto/update-dashboard.dto.ts';

@Injectable()
export class UpdateDashboardUseCase {
  constructor(private readonly prismaService: PrismaService) {}

  async execute(id: string, data: UpdateDashboardDTO) {
    await this.prismaService.dashboard.update({
      data: {
        allowPublicAccess: data?.allowPublicAccess,
        description: data?.description,
        name: data?.name,
        status: data?.status,
      },
      where: { id: id },
    });

    const dashboard = await this.prismaService.dashboard.findUnique({
      where: { id: id },
      include: { charts: true },
    });

    return dashboard;
  }
}
