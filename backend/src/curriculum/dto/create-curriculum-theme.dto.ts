import { IsArray, IsOptional, IsString } from 'class-validator';

export class CreateCurriculumThemeDto {
  @IsString()
  title!: string;

  @IsString()
  weekNumber!: string;

  @IsArray()
  @IsString({ each: true })
  goals!: string[];

  @IsArray()
  @IsString({ each: true })
  activities!: string[];

  @IsOptional()
  @IsString()
  source?: string;
}
