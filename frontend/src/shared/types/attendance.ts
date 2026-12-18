export interface Attendance {
  id: number;
  userId: number;
  date: Date;
  fileName: string;
  createdAt?: Date;
  updatedAt?: Date;
}
