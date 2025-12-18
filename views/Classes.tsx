
import React, { useState } from 'react';
import { mockClasses, mockStudents, mockClassActivities } from '../services/mockData';
import { Class, User, UserRole, ClassActivity, Student } from '../types';
import { 
  Plus, Edit2, Trash2, Users, User as UserIcon, X, Save, Star, 
  ArrowLeft, Calendar, LayoutList, Clock, Coffee, Moon, BookOpen, 
  Gamepad2, CheckCircle2
} from 'lucide-react';

interface ClassFormProps {
  initialData?: Class;
  onClose: () => void;
  onSave: (data: Partial<Class>) => void;
}

const ClassForm: React.FC<ClassFormProps> = ({ initialData, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    teacherId: initialData?.teacherId || 'u1',
    capacity: initialData?.capacity || 15,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-[2rem] shadow-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-orange-50/30">
          <h3 className="text-xl font-bold text-gray-800">
            {initialData ? 'Edit Class' : 'Create New Class'}
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition-colors text-gray-400">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Class Name</label>
              <input 
                required
                type="text"
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. The Blue Jays"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Assigned Teacher</label>
              <select 
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-orange-200 outline-none transition-all appearance-none"
                value={formData.teacherId}
                onChange={e => setFormData({ ...formData, teacherId: e.target.value })}
              >
                <option value="u1">Sarah Teacher</option>
                <option value="u2">Michael Smith (Mock)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Capacity</label>
              <input 
                required
                type="number"
                min="1"
                max="50"
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                value={formData.capacity}
                onChange={e => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-4 px-6 border border-gray-100 rounded-2xl font-bold text-gray-500 hover:bg-gray-50 transition-all">
              Cancel
            </button>
            <button type="submit" className="flex-1 py-4 px-6 bg-orange-500 text-white rounded-2xl font-bold shadow-xl shadow-orange-100 hover:bg-orange-600 transition-all flex items-center justify-center gap-2">
              <Save size={20} />
              {initialData ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ActivityForm: React.FC<{ onClose: () => void; onSave: (data: Partial<ClassActivity>) => void }> = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState<Partial<ClassActivity>>({
    time: '09:00 AM',
    title: '',
    type: 'LEARNING',
    description: ''
  });

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-[2rem] shadow-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-blue-50/30">
          <h3 className="text-xl font-bold text-gray-800">Add Planned Activity</h3>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition-colors text-gray-400">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="p-8 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-black text-gray-400 tracking-widest uppercase">Time</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 outline-none" 
                value={formData.time}
                onChange={e => setFormData({...formData, time: e.target.value})}
                placeholder="09:00 AM"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black text-gray-400 tracking-widest uppercase">Type</label>
              <select 
                className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 outline-none"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value as any})}
              >
                <option value="LEARNING">Learning</option>
                <option value="MEAL">Meal</option>
                <option value="NAP">Nap</option>
                <option value="PLAY">Play</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-black text-gray-400 tracking-widest uppercase">Title</label>
            <input 
              required
              type="text" 
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 outline-none" 
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              placeholder="e.g. Finger Painting"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-black text-gray-400 tracking-widest uppercase">Description</label>
            <textarea 
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 outline-none min-h-[80px]" 
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              placeholder="What will the kids be doing?"
            />
          </div>
          <button type="submit" className="w-full py-4 bg-blue-500 text-white rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-600 transition-all mt-4">
            Add to Schedule
          </button>
        </form>
      </div>
    </div>
  );
};

const ClassDetailView: React.FC<{ 
  cls: Class; 
  onBack: () => void; 
  user: User;
  onActivityChange: (acts: ClassActivity[]) => void;
  activities: ClassActivity[];
}> = ({ cls, onBack, user, onActivityChange, activities }) => {
  const [tab, setTab] = useState<'roster' | 'planner'>('roster');
  const [isActivityFormOpen, setIsActivityFormOpen] = useState(false);
  const classStudents = mockStudents.filter(s => s.classId === cls.id);
  const isAdmin = user.role === UserRole.ADMIN;
  const isTeacher = user.role === UserRole.TEACHER;
  const canEditPlanner = isAdmin || (isTeacher && cls.teacherId === user.id);

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'MEAL': return <Coffee size={18} className="text-orange-500" />;
      case 'NAP': return <Moon size={18} className="text-blue-500" />;
      case 'LEARNING': return <BookOpen size={18} className="text-purple-500" />;
      case 'PLAY': return <Gamepad2 size={18} className="text-green-500" />;
      default: return <Clock size={18} className="text-gray-500" />;
    }
  };

  const handleAddActivity = (data: Partial<ClassActivity>) => {
    const newAct: ClassActivity = {
      id: Math.random().toString(),
      classId: cls.id,
      time: data.time || '09:00 AM',
      title: data.title || 'Untitled',
      type: data.type || 'OTHER',
      description: data.description
    };
    onActivityChange([...activities, newAct]);
    setIsActivityFormOpen(false);
  };

  const removeActivity = (id: string) => {
    onActivityChange(activities.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-300">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2.5 bg-white border border-gray-100 rounded-xl hover:bg-gray-50 text-gray-500 transition-all">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-2xl font-black text-gray-800">{cls.name}</h2>
          <p className="text-sm text-gray-400 font-medium">Class ID: {cls.id} • Room 102</p>
        </div>
      </div>

      <div className="flex gap-2 p-1.5 bg-gray-100/50 rounded-2xl w-fit">
        <button 
          onClick={() => setTab('roster')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${tab === 'roster' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
        >
          <LayoutList size={18} />
          Student Roster
        </button>
        <button 
          onClick={() => setTab('planner')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${tab === 'planner' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
        >
          <Calendar size={18} />
          Daily Planner
        </button>
      </div>

      {tab === 'roster' ? (
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50 text-[10px] uppercase font-black tracking-widest text-gray-400">
                <tr>
                  <th className="px-8 py-5">Student</th>
                  <th className="px-8 py-5">Age</th>
                  <th className="px-8 py-5">Medical/Allergies</th>
                  <th className="px-8 py-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {classStudents.map(student => (
                  <tr key={student.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <img src={student.avatar} className="w-10 h-10 rounded-xl object-cover" alt="" />
                        <span className="font-bold text-gray-700">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 font-bold text-gray-500">{student.age} yrs</td>
                    <td className="px-8 py-5">
                      <div className="flex flex-wrap gap-1">
                        {student.allergies.length > 0 ? (
                          student.allergies.map(a => <span key={a} className="px-2 py-0.5 bg-red-50 text-red-600 rounded-md text-[10px] font-black uppercase tracking-wider border border-red-100">{a}</span>)
                        ) : (
                          <span className="text-gray-300 text-xs">None recorded</span>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button className="text-orange-500 font-bold text-sm hover:underline">View File</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-black text-gray-800">Today's Schedule</h3>
                {canEditPlanner && (
                  <button 
                    onClick={() => setIsActivityFormOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-xl text-sm font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-100"
                  >
                    <Plus size={16} />
                    Add Task
                  </button>
                )}
              </div>
              
              <div className="space-y-0 relative before:absolute before:left-6 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                {activities.length > 0 ? activities.sort((a,b) => a.time.localeCompare(b.time)).map((act, i) => (
                  <div key={act.id} className="relative pl-16 pb-10 last:pb-0 group">
                    <div className="absolute left-[20px] top-1.5 w-2.5 h-2.5 rounded-full bg-blue-500 border-4 border-white ring-4 ring-blue-50 z-10" />
                    <div className="bg-gray-50/50 p-6 rounded-[2rem] border border-gray-100 group-hover:bg-white group-hover:shadow-xl transition-all relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-all">
                        {canEditPlanner && (
                          <button 
                            onClick={() => removeActivity(act.id)}
                            className="p-2 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-white rounded-2xl shadow-sm">
                          {getTypeIcon(act.type)}
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-black text-blue-500 uppercase tracking-widest">{act.time}</p>
                          <h4 className="font-black text-gray-800 text-lg mt-1">{act.title}</h4>
                          <p className="text-sm text-gray-500 mt-2 leading-relaxed">{act.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )) : (
                  <div className="py-12 text-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-3xl flex items-center justify-center text-gray-300 mx-auto mb-4">
                      <Clock size={32} />
                    </div>
                    <p className="text-gray-400 font-bold">No activities planned yet.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-orange-500 p-8 rounded-[2.5rem] text-white shadow-xl shadow-orange-100">
              <h4 className="text-lg font-black mb-4">Class Overview</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-white/20">
                  <span className="text-sm font-medium opacity-80">Students</span>
                  <span className="font-black">{classStudents.length} / {cls.capacity}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/20">
                  <span className="text-sm font-medium opacity-80">Present Today</span>
                  <span className="font-black">12</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm font-medium opacity-80">Assigned Teacher</span>
                  <span className="font-black">{cls.teacherId === 'u1' ? 'Sarah' : 'Michael'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isActivityFormOpen && (
        <ActivityForm 
          onClose={() => setIsActivityFormOpen(false)}
          onSave={handleAddActivity}
        />
      )}
    </div>
  );
};

const Classes: React.FC<{ user: User }> = ({ user }) => {
  const [classes, setClasses] = useState<Class[]>(mockClasses);
  const [activities, setActivities] = useState<ClassActivity[]>(mockClassActivities);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<Class | undefined>(undefined);
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);

  const isAdmin = user.role === UserRole.ADMIN;
  const isTeacher = user.role === UserRole.TEACHER;

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this class? This action cannot be undone.')) {
      setClasses(prev => prev.filter(c => c.id !== id));
    }
  };

  const handleSave = (data: Partial<Class>) => {
    if (editingClass) {
      setClasses(prev => prev.map(c => c.id === editingClass.id ? { ...c, ...data } : c));
    } else {
      const newClass: Class = {
        id: `c${classes.length + 1}`,
        name: data.name || 'New Class',
        teacherId: data.teacherId || 'u1',
        capacity: data.capacity || 15,
      };
      setClasses(prev => [...prev, newClass]);
    }
    setIsFormOpen(false);
    setEditingClass(undefined);
  };

  const selectedClass = classes.find(c => c.id === selectedClassId);

  if (selectedClass) {
    return (
      <ClassDetailView 
        cls={selectedClass} 
        onBack={() => setSelectedClassId(null)} 
        user={user}
        activities={activities.filter(a => a.classId === selectedClassId)}
        onActivityChange={(newActs) => {
          const others = activities.filter(a => a.classId !== selectedClassId);
          setActivities([...others, ...newActs]);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl lg:text-3xl font-black text-gray-800 tracking-tight">
            {isAdmin ? "Class Management" : "Kindergarten Classes"}
          </h2>
          <p className="text-sm lg:text-base text-gray-500 font-medium mt-1">
            {isAdmin ? "Organize your groups and teaching staff." : "Overview of all active learning groups."}
          </p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => { setEditingClass(undefined); setIsFormOpen(true); }}
            className="flex items-center gap-2 px-6 py-4 bg-orange-500 text-white rounded-2xl font-bold shadow-xl shadow-orange-100 hover:bg-orange-600 transition-all transform hover:-translate-y-1 active:scale-95 w-full sm:w-auto justify-center"
          >
            <Plus size={22} />
            Create New Class
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {classes.map(cls => {
          const studentCount = mockStudents.filter(s => s.classId === cls.id).length;
          const occupancy = Math.round((studentCount / cls.capacity) * 100);
          const isAssignedToMe = isTeacher && cls.teacherId === user.id;
          
          return (
            <div key={cls.id} className={`bg-white rounded-[2rem] p-8 border transition-all group relative overflow-hidden ${
              isAssignedToMe ? 'border-orange-200 shadow-xl shadow-orange-50 ring-2 ring-orange-100 ring-offset-2' : 'border-gray-100 shadow-sm hover:shadow-xl hover:border-orange-100'
            }`}>
              {isAssignedToMe && (
                <div className="absolute -top-1 right-8">
                  <div className="bg-orange-500 text-white px-4 py-2 rounded-b-xl text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1.5">
                    <Star size={10} fill="currentColor" />
                    Your Class
                  </div>
                </div>
              )}

              <div className="absolute top-0 right-0 p-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {isAdmin && (
                  <>
                    <button onClick={() => { setEditingClass(cls); setIsFormOpen(true); }} className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => handleDelete(cls.id)} className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </>
                )}
              </div>

              <div className="mb-6">
                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                  isAssignedToMe ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-600'
                }`}>
                  Class Room
                </span>
                <h3 className="text-xl font-black text-gray-800 mt-2">{cls.name}</h3>
              </div>

              <div className="space-y-4">
                <div className={`flex items-center gap-4 p-4 rounded-2xl ${isAssignedToMe ? 'bg-orange-50/50 border border-orange-100' : 'bg-gray-50'}`}>
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-400 shadow-sm">
                    <UserIcon size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Teacher</p>
                    <p className="text-sm font-bold text-gray-700">{isAssignedToMe ? "You" : (cls.teacherId === 'u1' ? 'Sarah' : 'Michael')}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Users size={16} />
                      <span className="text-xs font-bold uppercase tracking-widest">Occupancy</span>
                    </div>
                    <span className="text-sm font-black text-gray-800">{studentCount} / {cls.capacity}</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-500 ${occupancy > 90 ? 'bg-red-500' : occupancy > 70 ? 'bg-orange-400' : 'bg-green-400'}`} style={{ width: `${Math.min(occupancy, 100)}%` }} />
                  </div>
                </div>
              </div>

              <div className={`mt-8 pt-8 border-t flex justify-between items-center ${isAssignedToMe ? 'border-orange-100' : 'border-gray-50'}`}>
                <button 
                  onClick={() => setSelectedClassId(cls.id)}
                  className={`text-sm font-bold transition-colors ${isAssignedToMe ? 'text-orange-600 hover:text-orange-700' : 'text-orange-500 hover:text-orange-600'}`}
                >
                  View Details & Plan
                </button>
                <div className="flex -space-x-2">
                  {mockStudents.filter(s => s.classId === cls.id).slice(0, 3).map((s, i) => (
                    <img key={i} src={s.avatar} alt="" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {isFormOpen && (
        <ClassForm 
          initialData={editingClass}
          onClose={() => { setIsFormOpen(false); setEditingClass(undefined); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default Classes;
