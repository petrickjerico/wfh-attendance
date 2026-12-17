import { Injectable, Logger } from '@nestjs/common';
import { attendances } from '../../mock/attendance.mock.js';
import { Attendance } from './entities/attendance.entity.js';

@Injectable()
export class AttendanceService {
  private readonly logger = new Logger(AttendanceService.name);

  findAll(): Attendance[] {
    return attendances;
  }
}
