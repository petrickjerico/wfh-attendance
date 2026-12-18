import {
  Body,
  Controller,
  Get,
  Logger,
  Param,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UserService } from './user.service.js';

@Controller('users')
export class UserController {
  private readonly logger = new Logger(UserController.name);
  constructor(private readonly userService: UserService) {}

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':username')
  findByUsername(@Param('username') username: string) {
    return this.userService.findByUsername(username);
  }

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  create(
    @Body('user') rawUser: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const user = JSON.parse(rawUser);
    return this.userService.create(user, file);
  }
}
