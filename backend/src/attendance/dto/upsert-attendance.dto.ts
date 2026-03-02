import { IsEnum, IsOptional, IsString } from 'class-validator';
import { AttendanceStatus } from '../../common/enums/attendance-status.enum';

export class UpsertAttendanceDto {
  @IsEnum(AttendanceStatus)
  status!: AttendanceStatus;

  @IsOptional()
  @IsString()
  checkInAt?: string;

  @IsOptional()
  @IsString()
  checkOutAt?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
