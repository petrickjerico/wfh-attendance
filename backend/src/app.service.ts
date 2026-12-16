import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  testLogger() {
    this.logger.log('This is a test log message');
  }

  getHello(): string {
    return 'Hello World!';
  }
}
