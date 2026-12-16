import { Injectable, Logger } from '@nestjs/common';
import { User } from './entities/user.entity.js';
import { users } from './user.mock.js';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  findAll(): User[] {
    return users;
  }
}
