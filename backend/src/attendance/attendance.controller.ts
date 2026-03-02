import { Body, Controller, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { AttendanceService } from './attendance.service';
import { CheckInDto } from './dto/check-in.dto';
import { CheckOutDto } from './dto/check-out.dto';
import { UpsertAttendanceDto } from './dto/upsert-attendance.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Roles(Role.ADMIN, Role.TEACHER)
  @Get()
  findByDate(@Query('date') date: string, @Query('classId') classId?: string) {
    return this.attendanceService.findByDate(date, classId);
  }

  @Roles(Role.ADMIN, Role.TEACHER)
  @Put(':studentId/:date')
  upsert(
    @Param('studentId') studentId: string,
    @Param('date') date: string,
    @Body() dto: UpsertAttendanceDto,
  ) {
    return this.attendanceService.upsert(studentId, date, dto);
  }

  @Roles(Role.ADMIN, Role.TEACHER)
  @Post('check-in')
  checkIn(@Body() dto: CheckInDto) {
    return this.attendanceService.checkIn(dto);
  }

  @Roles(Role.ADMIN, Role.TEACHER)
  @Post('check-out')
  checkOut(@Body() dto: CheckOutDto) {
    return this.attendanceService.checkOut(dto);
  }
}
