import { Injectable } from '@nestjs/common';
import { AttendanceStatus } from '../common/enums/attendance-status.enum';
import { CheckInDto } from './dto/check-in.dto';
import { CheckOutDto } from './dto/check-out.dto';
import { UpsertAttendanceDto } from './dto/upsert-attendance.dto';

@Injectable()
export class AttendanceService {
  findByDate(date: string, classId?: string) {
    return {
      date,
      classId: classId ?? null,
      records: [
        {
          studentId: 's1',
          status: AttendanceStatus.PRESENT,
          checkInAt: '08:30',
        },
      ],
    };
  }

  upsert(studentId: string, date: string, dto: UpsertAttendanceDto) {
    return {
      studentId,
      date,
      ...dto,
    };
  }

  checkIn(dto: CheckInDto) {
    return {
      ...dto,
      status: AttendanceStatus.PRESENT,
    };
  }

  checkOut(dto: CheckOutDto) {
    return dto;
  }
}
