import { Injectable, Logger } from '@nestjs/common';
import { users } from '../../mock/user.mock.js';
import { User } from '../users/entities/user.entity.js';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  login(username: string, email: string, password: string): User | undefined {
    const user = users.find(
      (user) =>
        (user.username === username || user.email === email) &&
        user.password === password,
    );
    this.logger.log(
      `Logging in with username: ${username}, email: ${email}, Success: ${user ? 'Yes' : 'No'}`,
    );
    return user;
  }
}
