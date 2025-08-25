import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateDashboardDTO } from '../dto/create-dashboard.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class CreateDashboardUseCase {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly eventEmmiter: EventEmitter2,
  ) {}

  async execute(file: Express.Multer.File, data: CreateDashboardDTO) {
    try {
      const dashboard = await this.prismaService.dashboard.create({
        data: {
          name: data.name,
          description: data.description,
          allowPublicAccess: data.allowPublicAccess,
        },
      });

      this.eventEmmiter.emit(
        'create.chart',
        dashboard,
        file.buffer,
        data.message,
      );

      return await this.prismaService.dashboard.findUnique({
        where: { id: dashboard.id },
      });
    } catch {
      throw new BadRequestException('Error to create dashboard');
    }
  }
}
