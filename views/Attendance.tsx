
import React, { useState } from 'react';
import { mockStudents, mockAttendance } from '../services/mockData';
import { Check, X, Clock, Search } from 'lucide-react';
import { AttendanceRecord } from '../types';

const Attendance: React.FC = () => {
  const [records, setRecords] = useState<AttendanceRecord[]>(mockAttendance);
  const [search, setSearch] = useState('');

  const toggleStatus = (studentId: string) => {
    setRecords(prev => {
      const existing = prev.find(r => r.studentId === studentId);
      if (existing) {
        return prev.map(r => r.studentId === studentId 
          ? { ...r, status: r.status === 'PRESENT' ? 'ABSENT' : 'PRESENT', checkIn: r.status === 'ABSENT' ? '08:30' : undefined } 
          : r
        );
      }
      return [...prev, { 
        id: Math.random().toString(), 
        studentId, 
        date: new Date().toISOString().split('T')[0], 
        status: 'PRESENT',
        checkIn: '08:30'
      }];
    });
  };

  const filteredStudents = mockStudents.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-gray-800">Daily Attendance</h2>
          <p className="text-sm text-gray-500">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        </div>
        <div className="relative w-full md:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text"
            placeholder="Search student..."
            className="pl-10 pr-4 py-2 bg-white border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-200 w-full md:w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead className="bg-gray-50 text-gray-500 text-[10px] lg:text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 lg:px-8 py-5 font-semibold">Student</th>
                <th className="px-6 lg:px-8 py-5 font-semibold text-center">Status</th>
                <th className="px-6 lg:px-8 py-5 font-semibold">Check-In</th>
                <th className="px-6 lg:px-8 py-5 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredStudents.map(student => {
                const record = records.find(r => r.studentId === student.id);
                const isPresent = record?.status === 'PRESENT';
                
                return (
                  <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 lg:px-8 py-5">
                      <div className="flex items-center gap-4">
                        <img src={student.avatar} alt={student.name} className="w-10 h-10 lg:w-12 lg:h-12 rounded-2xl object-cover shadow-sm" />
                        <div>
                          <p className="font-bold text-gray-800 text-sm lg:text-base">{student.name}</p>
                          <p className="text-[10px] text-gray-400">ID: {student.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 lg:px-8 py-5 text-center">
                      <span className={`inline-flex px-3 py-1.5 rounded-full text-[10px] font-bold items-center gap-1.5 ${
                        isPresent 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {isPresent ? <Check size={12} /> : <X size={12} />}
                        {isPresent ? 'PRESENT' : 'ABSENT'}
                      </span>
                    </td>
                    <td className="px-6 lg:px-8 py-5">
                      <div className="flex items-center gap-2 text-xs lg:text-sm text-gray-500 font-medium">
                        <Clock size={14} className="text-gray-400" />
                        {isPresent ? (record.checkIn || '--:--') : '--:--'}
                      </div>
                    </td>
                    <td className="px-6 lg:px-8 py-5 text-right">
                      <button 
                        onClick={() => toggleStatus(student.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                          isPresent
                            ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            : 'bg-orange-500 text-white shadow-lg shadow-orange-100 hover:bg-orange-600'
                        }`}
                      >
                        {isPresent ? 'Mark Absent' : 'Mark Present'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
