import { Module } from '@nestjs/common';
import { HandleFileController } from './handle-file.controller';
import { HandleFileService } from './handle-file.service';

@Module({
  controllers: [HandleFileController],
  exports: [HandleFileModule, HandleFileService],
  imports: [],
  providers: [HandleFileService],
})
export class HandleFileModule {}
