import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { CreateDashboardUseCase } from './app/use-cases/create-dashboard.use-case';
import { FileInterceptor } from '@nestjs/platform-express';
import { ZodValidationPipe } from '../common/pipes/zod-validation/zod-validation.pipe';
import {
  CreateDashboardDTO,
  createDashboardSchema,
} from './app/dto/create-dashboard.dto';
import { FindDashboardByIdUseCase } from './app/use-cases/find-dashboard-by-id.use-case';
import {
  UpdateDashboardDTO,
  updateDashboardSchema,
} from './app/dto/update-dashboard.dto.ts';
import { UpdateDashboardUseCase } from './app/use-cases/update-dashboard.use-case';
import { FindAllDashboardsUseCase } from './app/use-cases/find-all-dashboards.use-case';

@Controller('dashboard')
export class DashboardController {
  constructor(
    private readonly createDashboardUseCase: CreateDashboardUseCase,
    private readonly findDashboardByIdUseCase: FindDashboardByIdUseCase,
    private readonly updateDashboardUseCase: UpdateDashboardUseCase,
    private readonly findAllDashboardsUseCase: FindAllDashboardsUseCase,
  ) {}

  @Post('/')
  @HttpCode(HttpStatus.ACCEPTED)
  @UseInterceptors(FileInterceptor('file'))
  async create(
    @UploadedFile() file: Express.Multer.File,
    @Body(new ZodValidationPipe(createDashboardSchema))
    body: CreateDashboardDTO,
  ) {
    if (!file) throw new HttpException('Missing file', HttpStatus.BAD_REQUEST);

    return await this.createDashboardUseCase.execute(file, body);
  }

  @Get('/:id')
  async findById(@Param('id') id: string) {
    return await this.findDashboardByIdUseCase.execute(id);
  }

  @Get()
  async findAll(@Query() params: Record<string, unknown>) {
    return await this.findAllDashboardsUseCase.execute(params);
  }

  @Patch('/:id')
  async update(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateDashboardSchema))
    body: UpdateDashboardDTO,
  ) {
    return await this.updateDashboardUseCase.execute(id, body);
  }
}
