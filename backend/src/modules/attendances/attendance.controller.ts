import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AttendanceService } from './attendance.service.js';

@Controller('attendances')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Get()
  findAll() {
    return this.attendanceService.findAll();
  }

  @Get(':username')
  findByUsername(@Param('username') username: string) {
    return this.attendanceService.findByUsername(username);
  }

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  create(
    @Body('username') username: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.attendanceService.create(username, file.filename);
  }
}
