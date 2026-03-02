import { IsOptional, IsString } from 'class-validator';

export class CheckInDto {
  @IsString()
  studentId!: string;

  @IsString()
  date!: string;

  @IsOptional()
  @IsString()
  checkInAt?: string;
}
