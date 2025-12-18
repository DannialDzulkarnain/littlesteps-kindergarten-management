
export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  PARENT = 'PARENT'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface Student {
  id: string;
  name: string;
  age: number;
  classId: string;
  parentId: string;
  medicalInfo: string;
  allergies: string[];
  emergencyContact: string;
  avatar: string;
}

export interface Class {
  id: string;
  name: string;
  teacherId: string;
  capacity: number;
}

export interface ClassActivity {
  id: string;
  classId: string;
  time: string;
  title: string;
  type: 'MEAL' | 'NAP' | 'LEARNING' | 'PLAY' | 'OTHER';
  description?: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE';
  checkIn?: string;
  checkOut?: string;
}

export interface DailyActivity {
  id: string;
  studentId: string;
  type: 'MEAL' | 'NAP' | 'LEARNING' | 'MOOD';
  content: string;
  timestamp: string;
}

export interface CurriculumTheme {
  id: string;
  week: number;
  title: string;
  goals: string[];
  activities: string[];
}

export interface Invoice {
  id: string;
  studentId: string;
  amount: number;
  dueDate: string;
  status: 'PAID' | 'PENDING' | 'OVERDUE';
  description: string;
}
