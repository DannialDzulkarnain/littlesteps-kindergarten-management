
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import Sidebar from './components/Sidebar';
import DashboardStats from './components/DashboardStats';
import Attendance from './views/Attendance';
import Students from './views/Students';
import Curriculum from './views/Curriculum';
import Billing from './views/Billing';
import Classes from './views/Classes';
import Landing from './views/Landing';
import { currentUser, mockTeacher, mockParent } from './services/mockData';
import { UserRole, User } from './types';
import { Bell, ShieldCheck, User as UserIcon, Menu } from 'lucide-react';

const App = () => {
  const [isStarted, setIsStarted] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState<User>(currentUser);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleEnterSystem = (selectedUser: User) => {
    setUser(selectedUser);
    setIsStarted(true);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setIsStarted(false);
    setIsSidebarOpen(false);
  };

  if (!isStarted) {
    return <Landing onEnterSystem={handleEnterSystem} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6 lg:space-y-8">
            <header>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 tracking-tight">Welcome back, {user.name.split(' ')[0]}! 👋</h1>
              <p className="text-sm lg:text-base text-gray-500 mt-2 font-medium">Here is what's happening at LittleSteps today.</p>
            </header>
            
            <DashboardStats role={user.role} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Upcoming Activities</h3>
                <div className="space-y-3">
                  {[
                    { time: '10:00 AM', task: 'Story Time: The Very Hungry Caterpillar', type: 'LEARNING' },
                    { time: '12:00 PM', task: 'Lunch: Organic Pasta & Peas', type: 'MEAL' },
                    { time: '01:30 PM', task: 'Afternoon Nap', type: 'NAP' },
                  ].map((act, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 hover:bg-orange-50 rounded-2xl transition-all cursor-pointer group">
                      <div className="text-[10px] lg:text-xs font-black text-orange-500 w-16 uppercase tracking-wider">{act.time}</div>
                      <div className="flex-1 text-sm font-bold text-gray-700 group-hover:text-orange-700">{act.task}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  {user.role === UserRole.PARENT ? "My Child's Recent Activity" : "Administrative Alerts"}
                </h3>
                <div className="space-y-4">
                  {user.role === UserRole.PARENT ? (
                    <div className="flex items-center gap-4 p-4 bg-green-50 rounded-2xl">
                      <div className="bg-green-500 p-2 rounded-xl text-white">
                        <UserIcon size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-green-800">Liam checked in at 8:30 AM</p>
                        <p className="text-xs text-green-600">Arrived happy and ready to play!</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-2xl">
                        <div className="bg-blue-500 p-2 rounded-xl text-white">
                          <ShieldCheck size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-blue-800">Safety Check Completed</p>
                          <p className="text-xs text-blue-600">Morning perimeter check was successful.</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-2xl">
                        <div className="bg-orange-500 p-2 rounded-xl text-white">
                          <Bell size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-orange-800">Staff Meeting</p>
                          <p className="text-xs text-orange-600">Briefing at 4:30 PM in the staff lounge.</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      case 'classes':
        return <Classes user={user} />;
      case 'students':
        return <Students user={user} />;
      case 'attendance':
        return <Attendance />;
      case 'curriculum':
        return <Curriculum />;
      case 'billing':
        return <Billing />;
      default:
        return <div className="p-8 text-center text-gray-500">Feature coming soon!</div>;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#fdfaf5]">
      {/* Mobile Top Bar */}
      <header className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-white font-black text-sm">LS</div>
          <span className="font-bold text-gray-800">LittleSteps</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 text-gray-500 hover:bg-gray-50 rounded-lg"
        >
          <Menu size={24} />
        </button>
      </header>

      <Sidebar 
        user={user} 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full">
        {renderContent()}
      </main>
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
