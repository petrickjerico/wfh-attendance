export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  password: string;
  role: 'employee' | 'hrd';
  pictureFile?: string;
}
