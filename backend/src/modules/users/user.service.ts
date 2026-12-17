import { Injectable, Logger } from '@nestjs/common';
import { users } from '../../mock/user.mock.js';
import { User } from './entities/user.entity.js';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  findAll(): User[] {
    return users;
  }

  findOne(id: number): User | undefined {
    const user = users.find((user) => user.id === id);
    this.logger.log(
      `Finding user with id: ${id}, Found: ${user ? 'Yes' : 'No'}`,
    );
    return user;
  }
}
