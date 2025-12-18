
import React, { useState } from 'react';
import { mockStudents, mockTeacher, mockClassActivities } from '../services/mockData';
import { AlertCircle, Phone, UserPlus, X, Save, Edit3, User as UserIcon, Calendar, Clock, BookOpen, Coffee, Moon, Gamepad2 } from 'lucide-react';
import { Student, UserRole, User, ClassActivity } from '../types';

interface StudentFormProps {
  student?: Student;
  onClose: () => void;
  onSave: (student: Partial<Student>) => void;
  isParent?: boolean;
}

const StudentForm: React.FC<StudentFormProps> = ({ student, onClose, onSave, isParent }) => {
  const [formData, setFormData] = useState({
    name: student?.name || '',
    age: student?.age || 4,
    medicalInfo: student?.medicalInfo || '',
    allergies: student?.allergies.join(', ') || '',
    emergencyContact: student?.emergencyContact || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      allergies: formData.allergies.split(',').map(s => s.trim()).filter(Boolean),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-orange-50/30">
          <div>
            <h3 className="text-xl font-black text-gray-800">
              {student ? (isParent ? 'Update Profile' : 'Edit Student') : 'Enroll New Student'}
            </h3>
            <p className="text-xs text-orange-600 font-bold uppercase tracking-wider mt-1">LittleSteps Academy</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition-colors text-gray-400">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 gap-6">
            {!isParent && (
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                <input required type="text" className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-orange-200 outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
            )}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Medical Info</label>
              <textarea className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none min-h-[80px]" value={formData.medicalInfo} onChange={e => setFormData({...formData, medicalInfo: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Emergency Contact</label>
              <input required type="tel" className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none" value={formData.emergencyContact} onChange={e => setFormData({...formData, emergencyContact: e.target.value})} />
            </div>
          </div>
          <div className="pt-4 flex gap-4">
            <button type="button" onClick={onClose} className="flex-1 py-4 px-6 border border-gray-100 rounded-2xl font-bold text-gray-500">Cancel</button>
            <button type="submit" className="flex-1 py-4 px-6 bg-orange-500 text-white rounded-2xl font-bold shadow-xl shadow-orange-100 hover:bg-orange-600 transition-all">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Students: React.FC<{ user?: User }> = ({ user = mockTeacher }) => {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | undefined>(undefined);

  const isParent = user.role === UserRole.PARENT;
  const isAdmin = user.role === UserRole.ADMIN;
  const filteredStudents = isParent ? students.filter(s => s.parentId === user.id) : students;

  const handleSave = (data: Partial<Student>) => {
    if (editingStudent) {
      setStudents(prev => prev.map(s => s.id === editingStudent.id ? { ...s, ...data } : s));
    } else {
      const newStudent: Student = {
        id: `s${students.length + 1}`,
        name: data.name || 'New Student',
        age: data.age || 4,
        classId: 'c1',
        parentId: user.id,
        medicalInfo: data.medicalInfo || '',
        allergies: data.allergies || [],
        emergencyContact: data.emergencyContact || '',
        avatar: `https://picsum.photos/seed/${data.name}/100/100`,
      };
      setStudents(prev => [...prev, newStudent]);
    }
    setIsFormOpen(false);
    setEditingStudent(undefined);
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'MEAL': return <Coffee size={14} className="text-orange-500" />;
      case 'NAP': return <Moon size={14} className="text-blue-500" />;
      case 'LEARNING': return <BookOpen size={14} className="text-purple-500" />;
      case 'PLAY': return <Gamepad2 size={14} className="text-green-500" />;
      default: return <Clock size={14} className="text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-gray-800 tracking-tight">{isParent ? "My Children" : "Student Directory"}</h2>
          <p className="text-gray-500 font-medium">Tracking development and daily schedules.</p>
        </div>
        {!isParent && (
          <button onClick={() => { setEditingStudent(undefined); setIsFormOpen(true); }} className="flex items-center gap-2 px-6 py-4 bg-orange-500 text-white rounded-2xl font-bold shadow-xl shadow-orange-100 hover:bg-orange-600 transition-all">
            <UserPlus size={22} /> Enroll Student
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredStudents.map(student => {
          const classActivities = mockClassActivities.filter(a => a.classId === student.classId);
          return (
            <div key={student.id} className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="flex items-center gap-5 mb-8">
                <img src={student.avatar} className="w-16 h-16 rounded-[1.25rem] object-cover ring-4 ring-orange-50" />
                <div>
                  <h3 className="font-black text-xl text-gray-800 leading-tight">{student.name}</h3>
                  <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest">Class: {student.classId === 'c1' ? 'Butterflies' : 'Explorers'}</p>
                </div>
                { (isAdmin || isParent) && (
                   <button onClick={() => { setEditingStudent(student); setIsFormOpen(true); }} className="ml-auto p-2 hover:bg-gray-50 rounded-xl text-gray-400">
                     <Edit3 size={18} />
                   </button>
                )}
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-2xl">
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar size={16} className="text-orange-500" />
                    <span className="text-xs font-black uppercase tracking-widest text-gray-800">Today's Schedule</span>
                  </div>
                  <div className="space-y-3">
                    {classActivities.slice(0, 3).map(act => (
                      <div key={act.id} className="flex items-center gap-3">
                        <div className="p-1.5 bg-white rounded-lg shadow-sm">
                          {getTypeIcon(act.type)}
                        </div>
                        <div className="flex-1">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-tight leading-none">{act.time}</p>
                          <p className="text-sm font-bold text-gray-700 leading-tight">{act.title}</p>
                        </div>
                      </div>
                    ))}
                    {classActivities.length > 3 && (
                      <button className="text-[10px] font-black text-orange-500 uppercase tracking-widest hover:underline mt-2">
                        + {classActivities.length - 3} more activities
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-red-50/50 rounded-2xl border border-red-100/30">
                  <AlertCircle size={20} className="text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-1">Medical Alert</p>
                    <p className="text-sm text-red-800 font-medium">{student.medicalInfo || 'No major concerns'}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {isFormOpen && (
        <StudentForm 
          student={editingStudent}
          onClose={() => { setIsFormOpen(false); setEditingStudent(undefined); }}
          onSave={handleSave}
          isParent={isParent}
        />
      )}
    </div>
  );
};

export default Students;
