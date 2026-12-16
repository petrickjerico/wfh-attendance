export interface Attendance {
  id: number;
  userId: number;
  date: Date;
  filePath: string;
  createdAt?: Date;
  updatedAt?: Date;
}
