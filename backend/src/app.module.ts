import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AttendanceController } from './modules/attendances/attendance.controller.js';
import { AttendanceService } from './modules/attendances/attendance.service.js';
import { AuthController } from './modules/auth/auth.controller.js';
import { AuthService } from './modules/auth/auth.service.js';
import { UserController } from './modules/users/user.controller.js';
import { UserService } from './modules/users/user.service.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT ?? '3306', 10),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: true,
      synchronize: false, // Use migrations for schema changes
    }),
    ServeStaticModule.forRoot({
      rootPath: join(import.meta.dirname, '..', 'storage'),
      serveRoot: '/storage',
    }),
  ],
  controllers: [
    AppController,
    UserController,
    AttendanceController,
    AuthController,
  ],
  providers: [AppService, UserService, AttendanceService, AuthService],
})
export class AppModule {}
