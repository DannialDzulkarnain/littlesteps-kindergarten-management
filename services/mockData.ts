
import { User, Student, Class, UserRole, AttendanceRecord, Invoice, CurriculumTheme, ClassActivity } from '../types';

export const mockTeacher: User = {
  id: 'u1',
  name: 'Sarah Teacher',
  email: 'sarah@littlesteps.edu',
  role: UserRole.TEACHER,
  avatar: 'https://picsum.photos/seed/sarah/100/100',
};

export const mockParent: User = {
  id: 'p1',
  name: 'John Johnson',
  email: 'john@example.com',
  role: UserRole.PARENT,
  avatar: 'https://picsum.photos/seed/john/100/100',
};

export const mockAdmin: User = {
  id: 'admin1',
  name: 'Principal Miller',
  email: 'admin@littlesteps.edu',
  role: UserRole.ADMIN,
  avatar: 'https://picsum.photos/seed/admin/100/100',
};

export const currentUser: User = mockTeacher;

export const mockStudents: Student[] = [
  { id: 's1', name: 'Liam Johnson', age: 4, classId: 'c1', parentId: 'p1', medicalInfo: 'Asthma', allergies: ['Peanuts'], emergencyContact: '555-0101', avatar: 'https://picsum.photos/seed/liam/100/100' },
  { id: 's2', name: 'Emma Wilson', age: 3, classId: 'c1', parentId: 'p2', medicalInfo: 'None', allergies: [], emergencyContact: '555-0102', avatar: 'https://picsum.photos/seed/emma/100/100' },
  { id: 's3', name: 'Noah Davis', age: 5, classId: 'c2', parentId: 'p3', medicalInfo: 'Lactose intolerant', allergies: ['Milk'], emergencyContact: '555-0103', avatar: 'https://picsum.photos/seed/noah/100/100' },
  { id: 's4', name: 'Olivia Brown', age: 4, classId: 'c1', parentId: 'p4', medicalInfo: 'None', allergies: [], emergencyContact: '555-0104', avatar: 'https://picsum.photos/seed/olivia/100/100' },
];

export const mockClasses: Class[] = [
  { id: 'c1', name: 'The Butterflies (Age 3-4)', teacherId: 'u1', capacity: 15 },
  { id: 'c2', name: 'The Explorers (Age 5-6)', teacherId: 'u2', capacity: 20 },
];

export const mockClassActivities: ClassActivity[] = [
  { id: 'ca1', classId: 'c1', time: '09:00 AM', title: 'Morning Circle & Songs', type: 'LEARNING', description: 'Greeting each other and singing welcome songs.' },
  { id: 'ca2', classId: 'c1', time: '10:30 AM', title: 'Outdoor Play', type: 'PLAY', description: 'Fresh air and physical activity in the playground.' },
  { id: 'ca3', classId: 'c1', time: '12:00 PM', title: 'Organic Pasta Lunch', type: 'MEAL', description: 'Healthy meal time with friends.' },
  { id: 'ca4', classId: 'c1', time: '01:30 PM', title: 'Afternoon Nap', type: 'NAP', description: 'Quiet resting time for energy recovery.' },
  { id: 'ca5', classId: 'c2', time: '09:30 AM', title: 'Advanced Phonics', type: 'LEARNING', description: 'Letter sounds and simple word formation.' },
  { id: 'ca6', classId: 'c2', time: '11:00 AM', title: 'Robotics for Kids', type: 'LEARNING', description: 'Basic logic and building blocks.' },
];

export const mockAttendance: AttendanceRecord[] = [
  { id: 'a1', studentId: 's1', date: '2023-10-27', status: 'PRESENT', checkIn: '08:30', checkOut: '15:45' },
  { id: 'a2', studentId: 's2', date: '2023-10-27', status: 'PRESENT', checkIn: '08:45', checkOut: '16:00' },
  { id: 'a3', studentId: 's3', date: '2023-10-27', status: 'ABSENT' },
];

export const mockInvoices: Invoice[] = [
  { id: 'i1', studentId: 's1', amount: 450, dueDate: '2023-11-01', status: 'PENDING', description: 'Monthly Tuition - November' },
  { id: 'i2', studentId: 's2', amount: 450, dueDate: '2023-11-01', status: 'PAID', description: 'Monthly Tuition - November' },
];

export const mockCurriculum: CurriculumTheme[] = [
  { 
    id: 'ct1', 
    week: 42, 
    title: 'Autumn Wonders', 
    goals: ['Identify changing colors', 'Collect leaves', 'Understand hibernation'],
    activities: ['Leaf painting', 'Making pinecone owls', 'Autumn nature walk']
  }
];
