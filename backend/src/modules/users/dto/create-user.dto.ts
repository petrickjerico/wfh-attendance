export class CreateUserDto {
  name: string;
  username: string;
  email: string;
  role: 'employee' | 'hrd';
}
