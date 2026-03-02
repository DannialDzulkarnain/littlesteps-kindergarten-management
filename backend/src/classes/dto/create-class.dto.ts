import { IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateClassDto {
  @IsString()
  @MaxLength(120)
  name!: string;

  @IsOptional()
  @IsString()
  teacherId?: string;

  @IsInt()
  @Min(1)
  capacity!: number;
}
