import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('test')
  test() {
    this.appService.testLogger();
    return 'Test endpoint hit';
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
