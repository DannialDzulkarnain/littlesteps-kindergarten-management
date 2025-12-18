
import React from 'react';
import { Heart, ShieldCheck, Sparkles, BookOpen, ArrowRight, UserCircle2, GraduationCap, Settings } from 'lucide-react';
import { mockTeacher, mockParent, mockAdmin } from '../services/mockData';
import { User } from '../types';

interface LandingProps {
  onEnterSystem: (user: User) => void;
}

const Landing: React.FC<LandingProps> = ({ onEnterSystem }) => {
  return (
    <div className="min-h-screen bg-[#fdfaf5]">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-white font-black text-xl shadow-lg">LS</div>
          <span className="text-2xl font-black text-gray-800 tracking-tight">LittleSteps</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-500">
          <a href="#" className="hover:text-orange-500 transition-colors">Our Approach</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Programs</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Safety</a>
          <button 
            onClick={() => onEnterSystem(mockAdmin)}
            className="px-6 py-3 bg-white border-2 border-orange-100 rounded-2xl text-orange-600 hover:bg-orange-50 transition-all shadow-sm"
          >
            Admin Portal
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full text-orange-600 text-xs font-black uppercase tracking-widest">
            <Sparkles size={14} />
            Nurturing Future Leaders
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-800 leading-[1.1]">
            Where Every <span className="text-orange-500">Step</span> is a New Discovery.
          </h1>
          <p className="text-lg text-gray-500 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
            A safe, loving, and technologically advanced learning environment designed to spark curiosity and build a foundation for lifelong learning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button 
              onClick={() => onEnterSystem(mockParent)}
              className="px-8 py-4 bg-orange-500 text-white rounded-[2rem] font-bold text-lg shadow-xl shadow-orange-100 hover:bg-orange-600 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              Enter as Parent <ArrowRight size={20} />
            </button>
            <div className="flex gap-2">
              <button 
                onClick={() => onEnterSystem(mockTeacher)}
                className="flex-1 px-6 py-4 bg-white border-2 border-gray-100 text-gray-700 rounded-[2rem] font-bold text-lg hover:border-orange-200 transition-all flex items-center justify-center gap-2"
              >
                <GraduationCap size={20} /> Staff
              </button>
              <button 
                onClick={() => onEnterSystem(mockAdmin)}
                className="px-6 py-4 bg-gray-800 text-white rounded-[2rem] font-bold text-lg hover:bg-gray-900 transition-all flex items-center justify-center gap-2 shadow-xl shadow-gray-200"
              >
                <Settings size={20} /> Admin
              </button>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-[3rem] bg-orange-200 overflow-hidden shadow-2xl rotate-3 scale-95 relative z-10">
            <img src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=800" alt="Kids playing" className="w-full h-full object-cover -rotate-3 scale-110" />
          </div>
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-700"></div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="bg-white py-24 px-6 border-y border-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-black text-gray-800">Our Core Pillars</h2>
            <p className="text-gray-500 font-medium">Built on trust, safety, and modern pedagogy.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <ShieldCheck className="text-blue-500" />, title: "Safety First", desc: "Digital check-ins, medical tracking, and secure premises at all times." },
              { icon: <Sparkles className="text-orange-500" />, title: "AI-Powered Learning", desc: "Dynamic curriculum tailored to your child's interests using Gemini AI." },
              { icon: <Heart className="text-red-500" />, title: "Holistic Growth", desc: "Focusing on social, emotional, and cognitive development milestones." }
            ].map((f, i) => (
              <div key={i} className="p-10 bg-[#fdfaf5] rounded-[2.5rem] border border-gray-50 hover:border-orange-100 transition-all group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  {React.cloneElement(f.icon as React.ReactElement, { size: 32 })}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 text-center text-gray-400 text-sm font-medium">
        <p>&copy; 2024 LittleSteps Kindergarten Management. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Landing;
