import { IsString, MinLength } from 'class-validator';

export class GenerateCurriculumDto {
  @IsString()
  @MinLength(2)
  topic!: string;
}
