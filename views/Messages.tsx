
import React, { useState } from 'react';
import { mockStudents } from '../services/mockData';
import { Send, Image, MoreVertical, Search } from 'lucide-react';

const Messages: React.FC = () => {
  const [activeChat, setActiveChat] = useState(mockStudents[0].id);
  const [msgInput, setMsgInput] = useState('');

  const activeStudent = mockStudents.find(s => s.id === activeChat);

  return (
    <div className="h-[calc(100vh-8rem)] flex bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
      {/* Sidebar - Contacts */}
      <div className="w-80 border-r border-gray-50 flex flex-col">
        <div className="p-6 border-b border-gray-50">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Messages</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search parents..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-xl text-sm focus:outline-none"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {mockStudents.map(student => (
            <button
              key={student.id}
              onClick={() => setActiveChat(student.id)}
              className={`w-full p-4 flex items-center gap-4 transition-colors ${
                activeChat === student.id ? 'bg-orange-50' : 'hover:bg-gray-50'
              }`}
            >
              <div className="relative">
                <img src={student.avatar} className="w-12 h-12 rounded-2xl object-cover" alt="" />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className={`font-bold truncate ${activeChat === student.id ? 'text-orange-700' : 'text-gray-700'}`}>
                  {student.name}'s Parents
                </p>
                <p className="text-xs text-gray-400 truncate font-medium">Sure, we'll pack an extra jacket!</p>
              </div>
              <div className="text-[10px] text-gray-400 font-bold whitespace-nowrap">2m ago</div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-gray-50/30">
        <header className="p-4 bg-white border-b border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={activeStudent?.avatar} className="w-10 h-10 rounded-xl" alt="" />
            <div>
              <p className="font-bold text-gray-800 text-sm">Conversation: {activeStudent?.name}'s Parents</p>
              <p className="text-[10px] text-green-500 font-bold uppercase tracking-wider">Online</p>
            </div>
          </div>
          <button className="p-2 text-gray-400 hover:bg-gray-50 rounded-xl">
            <MoreVertical size={20} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 flex flex-col">
          <div className="self-end max-w-[70%] bg-orange-500 text-white p-4 rounded-t-2xl rounded-bl-2xl text-sm font-medium shadow-lg shadow-orange-100">
            Hi! Just a reminder that we have a nature walk tomorrow. Please ensure Liam has comfortable shoes.
          </div>
          <div className="self-start max-w-[70%] bg-white border border-gray-100 p-4 rounded-t-2xl rounded-br-2xl text-sm font-medium text-gray-700">
            Thanks for the update, Sarah! We will make sure he's prepared.
          </div>
          <div className="self-start max-w-[70%] bg-white border border-gray-100 p-4 rounded-t-2xl rounded-br-2xl text-sm font-medium text-gray-700">
            Will they need to bring a snack?
          </div>
        </div>

        <footer className="p-4 bg-white border-t border-gray-50">
          <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-2 px-4">
            <button className="p-2 text-gray-400 hover:text-orange-500 transition-colors">
              <Image size={20} />
            </button>
            <input 
              type="text" 
              placeholder="Type your message..." 
              className="flex-1 bg-transparent py-2 text-sm focus:outline-none"
              value={msgInput}
              onChange={(e) => setMsgInput(e.target.value)}
            />
            <button className="p-2 bg-orange-500 text-white rounded-xl shadow-md hover:bg-orange-600 transition-all">
              <Send size={18} />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Messages;
