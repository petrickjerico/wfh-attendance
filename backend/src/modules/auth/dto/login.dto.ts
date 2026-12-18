import { IsString } from 'class-validator';

export class LoginDtoRequest {
  @IsString()
  username: string;

  @IsString()
  email: string;

  @IsString()
  password: string;
}

export class LoginDtoResponse {
  @IsString()
  name: string;

  @IsString()
  email: string;

  @IsString()
  username: string;

  @IsString()
  role: string;

  constructor(user?: {
    name: string;
    email: string;
    username: string;
    role: string;
  }) {
    if (user) {
      this.name = user.name;
      this.email = user.email;
      this.username = user.username;
      this.role = user.role;
    }
  }
}
