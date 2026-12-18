import { Controller, Get, Param } from '@nestjs/common';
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
}
