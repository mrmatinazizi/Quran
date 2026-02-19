import { useState } from 'react';
import { DHIKRS, DUAS } from '../data/dhikrData';
import { motion } from 'framer-motion';
import { Heart, Star, Volume2 } from 'lucide-react';

export default function DhikrList() {
  const [activeTab, setActiveTab] = useState<'dhikr' | 'dua'>('dhikr');

  const data = activeTab === 'dhikr' ? DHIKRS : DUAS;

  const playAudio = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA'; // Arabic Saudi Arabia
      window.speechSynthesis.speak(utterance);
    } else {
      alert('مرورگر شما از پخش صوتی پشتیبانی نمی‌کند.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">ذکرها و دعاها</h1>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setActiveTab('dhikr')}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              activeTab === 'dhikr' 
                ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' 
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300'
            }`}
          >
            ذکرها
          </button>
          <button
            onClick={() => setActiveTab('dua')}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              activeTab === 'dua' 
                ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' 
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300'
            }`}
          >
            دعاها
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {data.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-sky-500"></div>
            
            <div className="flex justify-between items-start mb-4">
              <span className="px-3 py-1 bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400 text-xs rounded-full font-medium">
                {item.category}
              </span>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => playAudio(item.arabic)}
                  className="p-1.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 hover:text-sky-500 hover:bg-sky-50 transition-colors"
                  title="پخش صوتی"
                >
                  <Volume2 size={16} />
                </button>
                <div className="flex items-center gap-1 text-gray-400 text-xs">
                  <Star size={14} />
                  <span>{item.count} بار</span>
                </div>
              </div>
            </div>

            <p className="text-center text-2xl leading-loose font-serif mb-6 text-gray-900 dark:text-gray-100 py-4" style={{ fontFamily: 'Amiri, serif' }}>
              {item.arabic}
            </p>

            <div className="space-y-3">
              <p className="text-gray-700 dark:text-gray-300 font-medium">
                {item.persian}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/50 p-3 rounded-lg">
                <span className="font-bold ml-1">توضیح:</span>
                {item.note}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
