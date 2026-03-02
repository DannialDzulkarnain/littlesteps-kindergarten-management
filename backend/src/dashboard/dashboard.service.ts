import { Injectable } from '@nestjs/common';

@Injectable()
export class DashboardService {
  getSummary() {
    return {
      stats: {
        totalStudents: 42,
        attendanceToday: 94,
        pendingInvoices: 8,
        activeClasses: 4,
      },
      upcomingActivities: [
        {
          time: '10:00',
          title: 'Story Time',
        },
      ],
      alerts: [
        {
          type: 'INFO',
          message: 'Safety check completed.',
        },
      ],
    };
  }
}
