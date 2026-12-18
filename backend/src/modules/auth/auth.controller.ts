import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { type Response } from 'express';
import { AuthService } from './auth.service.js';
import { LoginDtoRequest, LoginDtoResponse } from './dto/login.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: LoginDtoRequest, @Res() res: Response) {
    const { username, email, password } = body;
    const user = await this.authService.login(username, email, password);

    if (!user) {
      res
        .status(HttpStatus.NOT_FOUND)
        .json({ message: 'Incorrect username or password' })
        .send();
    } else {
      const response = new LoginDtoResponse({
        username: user.username,
        email: user.email,
        name: user.name,
        role: user.role,
      });
      res.status(HttpStatus.OK).json(response).send();
    }
  }
}
