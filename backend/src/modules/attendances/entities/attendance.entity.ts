import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'attendances' })
export class Attendance {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column()
  date: Date;

  @Column()
  fileName: string;
}
