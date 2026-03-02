import { Injectable } from '@nestjs/common';
import { InvoiceStatus } from '../common/enums/invoice-status.enum';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';

@Injectable()
export class BillingService {
  getSummary() {
    return {
      collected: 18450,
      pending: 3200,
      overdue: 450,
      currency: 'USD',
    };
  }

  findInvoices() {
    return [
      {
        id: 'i1',
        studentId: 's1',
        description: 'Monthly Tuition - November',
        amount: 450,
        dueDate: '2026-11-01',
        status: InvoiceStatus.PENDING,
      },
    ];
  }

  findInvoice(id: string) {
    return {
      id,
      studentId: 's1',
      description: 'Monthly Tuition - November',
      amount: 450,
      dueDate: '2026-11-01',
      status: InvoiceStatus.PENDING,
    };
  }

  createInvoice(dto: CreateInvoiceDto) {
    return {
      id: 'new-invoice',
      status: dto.status ?? InvoiceStatus.PENDING,
      ...dto,
    };
  }

  updateInvoice(id: string, dto: UpdateInvoiceDto) {
    return {
      id,
      ...dto,
    };
  }

  markPaid(id: string) {
    return {
      id,
      status: InvoiceStatus.PAID,
      paidAt: new Date().toISOString(),
    };
  }

  getReceipt(id: string) {
    return {
      invoiceId: id,
      receiptUrl: `/api/billing/invoices/${id}/receipt.pdf`,
    };
  }
}
