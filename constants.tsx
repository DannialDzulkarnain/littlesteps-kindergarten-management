
import React from 'react';
import { 
  Users, 
  Calendar, 
  BookOpen, 
  CreditCard, 
  Settings, 
  LayoutDashboard,
  CheckCircle2,
  Coffee,
  Moon,
  Smile,
  School
} from 'lucide-react';

export const COLORS = {
  primary: '#FF9F43',    // Warm Orange
  secondary: '#54A0FF',  // Soft Blue
  accent: '#1DD1A1',     // Fresh Green
  danger: '#EE5253',     // Soft Red
  warning: '#FECA57',    // Light Yellow
  background: '#FDFAF5', // Off-white/Cream
};

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, roles: ['ADMIN', 'TEACHER', 'PARENT'] },
  { id: 'classes', label: 'Classes', icon: <School size={20} />, roles: ['ADMIN', 'TEACHER'] },
  { id: 'students', label: 'Students', icon: <Users size={20} />, roles: ['ADMIN', 'TEACHER', 'PARENT'] },
  { id: 'attendance', label: 'Attendance', icon: <Calendar size={20} />, roles: ['TEACHER'] },
  { id: 'curriculum', label: 'Learning', icon: <BookOpen size={20} />, roles: ['ADMIN', 'TEACHER', 'PARENT'] },
  { id: 'billing', label: 'Fees & Billing', icon: <CreditCard size={20} />, roles: ['ADMIN', 'PARENT'] },
  { id: 'settings', label: 'Settings', icon: <Settings size={20} />, roles: ['ADMIN'] },
];

export const ACTIVITY_ICONS = {
  MEAL: <Coffee size={16} />,
  NAP: <Moon size={16} />,
  LEARNING: <BookOpen size={16} />,
  MOOD: <Smile size={16} />,
  ATTENDANCE: <CheckCircle2 size={16} />,
};
