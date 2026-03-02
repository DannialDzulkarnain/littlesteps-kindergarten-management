import { IsOptional, IsString } from 'class-validator';

export class CheckOutDto {
  @IsString()
  studentId!: string;

  @IsString()
  date!: string;

  @IsOptional()
  @IsString()
  checkOutAt?: string;
}
