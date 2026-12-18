import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity.js';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async login(
    username: string,
    email: string,
    password: string,
  ): Promise<User | null> {
    const user = await this.userRepository.findOne({
      where: [
        { username, password },
        { email, password },
      ],
    });
    this.logger.log(
      `Logging in with username: ${username}, email: ${email}, Success: ${user ? 'Yes' : 'No'}`,
    );
    return user;
  }
}
