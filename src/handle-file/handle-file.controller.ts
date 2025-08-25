import {
  // Body,
  Controller,
  HttpCode,
  HttpException,
  HttpStatus,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { HandleFileService } from './handle-file.service';

@Controller('file')
export class HandleFileController {
  constructor(private readonly handleFileService: HandleFileService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @UseInterceptors(FileInterceptor('file'))
  async handleFile(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new HttpException('Missing file', HttpStatus.BAD_REQUEST);

    const fileBuffer = file.buffer;
    this.handleFileService.readFile(fileBuffer);
  }
}
