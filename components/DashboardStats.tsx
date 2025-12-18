
import React from 'react';
import { UserRole } from '../types';
import { Users, CheckCircle, CreditCard, BookOpen, Star } from 'lucide-react';

interface StatsProps {
  role: UserRole;
}

const DashboardStats: React.FC<StatsProps> = ({ role }) => {
  const adminStats = [
    { label: 'Total Students', value: '42', icon: <Users />, color: 'bg-blue-500' },
    { label: 'Attendance Today', value: '94%', icon: <CheckCircle />, color: 'bg-green-500' },
    { label: 'Fees Collected', value: '$12,450', icon: <CreditCard />, color: 'bg-orange-500' },
    { label: 'Active Classes', value: '4', icon: <BookOpen />, color: 'bg-purple-500' },
  ];

  const teacherStats = [
    { label: 'My Students', value: '12', icon: <Users />, color: 'bg-blue-500' },
    { label: 'Present Today', value: '10', icon: <CheckCircle />, color: 'bg-green-500' },
    { label: 'Activities Logged', value: '24', icon: <BookOpen />, color: 'bg-orange-500' },
    { label: 'Open Tasks', value: '5', icon: <Star />, color: 'bg-purple-500' },
  ];

  const parentStats = [
    { label: 'Attendance Rank', value: 'Perfect', icon: <CheckCircle />, color: 'bg-green-500' },
    { label: 'Learning Goals', value: '12 Met', icon: <BookOpen />, color: 'bg-blue-500' },
    { label: 'Next Payment', value: 'Nov 1st', icon: <CreditCard />, color: 'bg-orange-500' },
    { label: 'School Days', value: '18', icon: <Star />, color: 'bg-purple-500' },
  ];

  const stats = role === UserRole.ADMIN 
    ? adminStats 
    : role === UserRole.TEACHER 
      ? teacherStats 
      : parentStats;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className={`${stat.color} p-3 rounded-xl text-white shadow-lg shadow-gray-100`}>
            {React.cloneElement(stat.icon as React.ReactElement, { size: 24 })}
          </div>
          <div>
            <p className="text-xs text-gray-400 font-black uppercase tracking-widest">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;
