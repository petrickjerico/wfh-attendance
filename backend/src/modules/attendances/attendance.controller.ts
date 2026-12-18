import { Controller, Get, Param } from '@nestjs/common';
import { AttendanceService } from './attendance.service.js';
import { Attendance } from './entities/attendance.entity.js';

@Controller('attendances')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Get()
  findAll(): Attendance[] {
    return this.attendanceService.findAll();
  }

  @Get(':username')
  findByUsername(
    @Param('username') username: string,
  ): Attendance[] | undefined {
    return this.attendanceService.findByUsername(username);
  }
}
