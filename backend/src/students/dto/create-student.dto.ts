import { IsArray, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  @MaxLength(120)
  fullName!: string;

  @IsString()
  dateOfBirth!: string;

  @IsOptional()
  @IsString()
  classId?: string;

  @IsOptional()
  @IsString()
  primaryParentId?: string;

  @IsOptional()
  @IsString()
  medicalInfo?: string;

  @IsArray()
  @IsString({ each: true })
  allergies!: string[];

  @IsOptional()
  @IsString()
  emergencyContactName?: string;

  @IsOptional()
  @IsString()
  emergencyContactPhone?: string;
}
