import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AttendanceModule } from './attendance/attendance.module';
import { AuthModule } from './auth/auth.module';
import { BillingModule } from './billing/billing.module';
import { ClassesModule } from './classes/classes.module';
import { validateEnv } from './config/env.validation';
import { CurriculumModule } from './curriculum/curriculum.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { MessagesModule } from './messages/messages.module';
import { PrismaModule } from './prisma/prisma.module';
import { StudentsModule } from './students/students.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
    }),
    PrismaModule,
    AuthModule,
    DashboardModule,
    UsersModule,
    StudentsModule,
    ClassesModule,
    AttendanceModule,
    BillingModule,
    CurriculumModule,
    MessagesModule,
  ],
})
export class AppModule {}
