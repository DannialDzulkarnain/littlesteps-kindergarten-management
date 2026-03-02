import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { InvoiceStatus } from '../../common/enums/invoice-status.enum';

export class CreateInvoiceDto {
  @IsString()
  studentId!: string;

  @IsString()
  description!: string;

  @IsNumber()
  @Min(0)
  amount!: number;

  @IsString()
  dueDate!: string;

  @IsOptional()
  @IsEnum(InvoiceStatus)
  status?: InvoiceStatus;
}
