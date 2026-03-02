import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ActivityType } from '../../common/enums/activity-type.enum';

export class CreateClassActivityDto {
  @IsString()
  title!: string;

  @IsEnum(ActivityType)
  type!: ActivityType;

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  scheduledAt!: string;
}
