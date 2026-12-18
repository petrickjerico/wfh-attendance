import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  @Column({ default: 'password123' })
  password: string;

  @Column({ type: 'enum', enum: ['employee', 'hrd'] })
  role: 'employee' | 'hrd';

  @Column({ name: 'picture_file', nullable: true })
  pictureFile?: string;
}
