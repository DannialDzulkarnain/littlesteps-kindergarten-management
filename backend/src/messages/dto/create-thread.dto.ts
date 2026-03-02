import { IsString } from 'class-validator';

export class CreateThreadDto {
  @IsString()
  studentId!: string;

  @IsString()
  teacherId!: string;

  @IsString()
  parentId!: string;
}
