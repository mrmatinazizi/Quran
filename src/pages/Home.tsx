import { motion } from 'framer-motion';
import { BookOpen, Heart, Moon, Sun, ArrowLeft, Play, Pause } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const randomVerse = {
    text: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ",
    translation: "و قطعاً قرآن را برای پندآموزی آسان کرده‌ایم؛ پس آیا پندگیرنده‌ای هست؟",
    source: "سوره قمر، آیه ۱۷"
  };

  const cards = [
    { title: "آخرین سوره", value: "سوره کهف", sub: "آیه ۴۵", icon: BookOpen, color: "bg-blue-500" },
    { title: "جزء امروز", value: "جزء ۳۰", sub: "صفحه ۵۸۲", icon: BookOpen, color: "bg-emerald-500" },
    { title: "حدیث روز", value: "بخاری", sub: "حدیث ۱", icon: BookOpen, color: "bg-amber-500" },
    { title: "ذکر روز", value: "سبحان الله", sub: "۱۰۰ مرتبه", icon: Heart, color: "bg-rose-500" },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 to-blue-700 text-white shadow-xl">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
        <div className="relative z-10 p-8 md:p-16 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-lg md:text-xl font-medium text-sky-100 mb-4">آیه منتخب روز</h2>
            <p className="text-2xl md:text-4xl font-bold leading-relaxed font-serif mb-6" style={{ fontFamily: 'Amiri, serif' }}>
              {randomVerse.text}
            </p>
            <p className="text-lg md:text-xl text-sky-50 mb-4">{randomVerse.translation}</p>
            <div className="inline-block px-4 py-1 rounded-full bg-white/20 text-sm backdrop-blur-sm">
              {randomVerse.source}
            </div>
          </motion.div>
          
          <div className="pt-8">
            <Link to="/quran" className="inline-flex items-center gap-2 bg-white text-sky-600 px-8 py-3 rounded-full font-bold hover:bg-sky-50 transition-colors shadow-lg">
              شروع قرائت
              <ArrowLeft size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${card.color} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                <card.icon size={24} />
              </div>
            </div>
            <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{card.title}</h3>
            <p className="text-xl font-bold text-gray-900 dark:text-white mb-1">{card.value}</p>
            <p className="text-xs text-gray-400">{card.sub}</p>
          </motion.div>
        ))}
      </section>

      {/* Popular Surahs */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">سوره‌های محبوب</h2>
          <Link to="/quran" className="text-sky-600 hover:text-sky-700 text-sm font-medium flex items-center gap-1">
            مشاهده همه <ArrowLeft size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {['الملک', 'الرحمن', 'یاسین', 'الکهف', 'الواقعة', 'البقرة'].map((surah, idx) => (
            <Link to={`/quran/${idx === 5 ? 2 : idx === 2 ? 36 : idx === 3 ? 18 : 67}`} key={idx} className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-sky-500 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 font-bold group-hover:bg-sky-500 group-hover:text-white transition-colors">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">سوره {surah}</h3>
                  <p className="text-xs text-gray-500">مکی • ۳۰ آیه</p>
                </div>
              </div>
              <Play size={20} className="text-gray-300 group-hover:text-sky-500 transition-colors" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
