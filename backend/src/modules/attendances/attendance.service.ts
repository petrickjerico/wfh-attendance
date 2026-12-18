import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity.js';
import { Attendance } from './entities/attendance.entity.js';

@Injectable()
export class AttendanceService {
  private readonly logger = new Logger(AttendanceService.name);

  constructor(
    @InjectRepository(Attendance)
    private readonly attendanceRepository: Repository<Attendance>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findAll(): Promise<Attendance[]> {
    return this.attendanceRepository.find();
  }

  async findByUsername(username: string): Promise<Attendance[] | undefined> {
    const user = await this.userRepository.findOne({ where: { username } });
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
    const user = await this.userRepository.findOne({ where: { username } });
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
