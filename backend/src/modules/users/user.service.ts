import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { CreateUserDto } from './dto/create-user.dto.js';
import { User } from './entities/user.entity.js';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  async findByUsername(username: string): Promise<User | null> {
    const user = await this.userRepository.findOne({ where: { username } });
    this.logger.log(
      `Finding user with username: ${username}, Found: ${user ? 'Yes' : 'No'}`,
    );
    return user;
  }

  async create(user: CreateUserDto, file: Express.Multer.File): Promise<User> {
    const savedUser = await this.userRepository.save({
      ...user,
      pictureFile: file?.filename,
    });
    return savedUser;
  }
}
