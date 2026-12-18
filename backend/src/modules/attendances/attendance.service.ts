import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { users } from '../../mock/user.mock.js';
import { Attendance } from './entities/attendance.entity.js';

@Injectable()
export class AttendanceService {
  private readonly logger = new Logger(AttendanceService.name);

  constructor(
    @InjectRepository(Attendance)
    private readonly attendanceRepository: Repository<Attendance>,
  ) {}

  async findAll(): Promise<Attendance[]> {
    return this.attendanceRepository.find();
  }

  async findByUsername(username: string): Promise<Attendance[] | undefined> {
    const user = users.find((u) => u.username === username);
    if (!user) {
      this.logger.warn(`User with username "${username}" not found.`);
      return undefined;
    }
    return this.attendanceRepository.find({ where: { userId: user.id } });
  }

  async create(
    username: string,
    filename: string,
  ): Promise<Attendance | undefined> {
    const user = users.find((u) => u.username === username);
    if (!user) {
      this.logger.warn(`User with username "${username}" not found.`);
      return undefined;
    }
    const attendance = this.attendanceRepository.create({
      userId: user.id,
      date: new Date(),
      fileName: filename,
    });
    return this.attendanceRepository.save(attendance);
  }
}
