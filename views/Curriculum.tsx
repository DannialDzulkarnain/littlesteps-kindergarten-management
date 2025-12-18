
import React, { useState } from 'react';
import { generateCurriculumTheme } from '../services/geminiService';
import { mockCurriculum } from '../services/mockData';
import { Wand2, Book, Target, ListChecks, Loader2 } from 'lucide-react';

const Curriculum: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(mockCurriculum[0]);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    const result = await generateCurriculumTheme(topic);
    if (result) {
      setCurrentTheme({
        id: Math.random().toString(),
        week: 43,
        ...result
      });
      setTopic('');
    }
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <header className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-gray-800">Learning & Curriculum</h2>
        <p className="text-gray-500 max-w-lg mx-auto">Explore this week's theme or use Gemini AI to generate a new creative curriculum based on any topic.</p>
        
        <div className="flex gap-2 max-w-md mx-auto mt-6 bg-white p-2 rounded-2xl border border-orange-100 shadow-sm">
          <input 
            type="text"
            placeholder="e.g., Space Exploration, Jungle Animals..."
            className="flex-1 px-4 py-2 rounded-xl focus:outline-none text-sm"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={isLoading}
          />
          <button 
            onClick={handleGenerate}
            disabled={isLoading || !topic.trim()}
            className="flex items-center gap-2 px-6 py-2 bg-orange-500 text-white rounded-xl font-bold disabled:opacity-50 transition-all hover:bg-orange-600 shadow-md shadow-orange-100"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Wand2 size={20} />}
            AI Magic
          </button>
        </div>
      </header>

      {currentTheme && (
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-orange-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-orange-100">
              <Book size={120} />
            </div>
            
            <div className="relative z-10">
              <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-bold uppercase tracking-wider">Week {currentTheme.week} Theme</span>
              <h3 className="text-4xl font-black text-gray-800 mt-4 mb-8">{currentTheme.title}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-orange-500 font-bold">
                    <Target size={24} />
                    <h4>Learning Goals</h4>
                  </div>
                  <ul className="space-y-3">
                    {currentTheme.goals.map((goal, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-300 mt-2 shrink-0" />
                        <span className="text-sm font-medium leading-relaxed">{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-blue-500 font-bold">
                    <ListChecks size={24} />
                    <h4>Recommended Activities</h4>
                  </div>
                  <div className="space-y-3">
                    {currentTheme.activities.map((activity, i) => (
                      <div key={i} className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100/50 text-sm font-bold text-blue-700 hover:bg-blue-50 transition-colors cursor-default">
                        {activity}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Curriculum;
