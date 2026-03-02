import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { BillingService } from './billing.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('billing')
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Roles(Role.ADMIN, Role.PARENT)
  @Get('summary')
  getSummary() {
    return this.billingService.getSummary();
  }

  @Roles(Role.ADMIN, Role.PARENT)
  @Get('invoices')
  findInvoices() {
    return this.billingService.findInvoices();
  }

  @Roles(Role.ADMIN, Role.PARENT)
  @Get('invoices/:id')
  findInvoice(@Param('id') id: string) {
    return this.billingService.findInvoice(id);
  }

  @Roles(Role.ADMIN)
  @Post('invoices')
  createInvoice(@Body() dto: CreateInvoiceDto) {
    return this.billingService.createInvoice(dto);
  }

  @Roles(Role.ADMIN)
  @Patch('invoices/:id')
  updateInvoice(@Param('id') id: string, @Body() dto: UpdateInvoiceDto) {
    return this.billingService.updateInvoice(id, dto);
  }

  @Roles(Role.ADMIN)
  @Post('invoices/:id/mark-paid')
  markPaid(@Param('id') id: string) {
    return this.billingService.markPaid(id);
  }

  @Roles(Role.ADMIN, Role.PARENT)
  @Get('invoices/:id/receipt')
  getReceipt(@Param('id') id: string) {
    return this.billingService.getReceipt(id);
  }
}
