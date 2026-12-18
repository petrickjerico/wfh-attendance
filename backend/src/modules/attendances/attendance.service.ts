import { Injectable, Logger } from '@nestjs/common';
import { attendances } from '../../mock/attendance.mock.js';
import { users } from '../../mock/user.mock.js';
import { Attendance } from './entities/attendance.entity.js';

@Injectable()
export class AttendanceService {
  private readonly logger = new Logger(AttendanceService.name);

  findAll(): Attendance[] {
    return attendances;
  }

  findByUsername(username: string): Attendance[] | undefined {
    const user = users.find((u) => u.username === username);
    if (!user) {
      this.logger.warn(`User with username "${username}" not found.`);
      return undefined;
    }
    return attendances.filter((attendance) => attendance.userId === user.id);
  }
}
