import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getSurahDetails, type SurahDetail, RECITERS } from '../services/quranApi';
import { ArrowRight, Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SurahView() {
  const { id } = useParams();
  const [surah, setSurah] = useState<{ arabic: SurahDetail; persian: SurahDetail } | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAyahIndex, setCurrentAyahIndex] = useState(0);
  const [selectedReciter, setSelectedReciter] = useState(RECITERS[0].id);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const data = await getSurahDetails(parseInt(id));
        setSurah(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  // Audio handling
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Play error", e);
          setIsPlaying(false);
          alert("خطا در پخش صوت. لطفا قاری دیگری را انتخاب کنید یا اتصال اینترنت خود را بررسی کنید.");
        });
      } else {
        audioRef.current.pause();
      }
    }
    
    // Auto-scroll to current ayah
    if (isPlaying) {
      const element = document.getElementById(`ayah-${currentAyahIndex}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [isPlaying, currentAyahIndex, selectedReciter]);

  const handleAyahEnd = () => {
    if (surah && currentAyahIndex < surah.arabic.ayahs.length - 1) {
      setCurrentAyahIndex(prev => prev + 1);
    } else {
      setIsPlaying(false);
      setCurrentAyahIndex(0);
    }
  };

  const getAudioSrc = (ayahNumber: number) => {
    // Using a reliable CDN for audio. 
    // Format: https://cdn.islamic.network/quran/audio/128/{reciterId}/{ayahNumber}.mp3
    // Note: Ayah number must be global ayah number (1-6236), which is available in the API response as 'number'
    return `https://cdn.islamic.network/quran/audio/128/${selectedReciter}/${ayahNumber}.mp3`;
  };

  if (loading) return <div className="flex justify-center items-center min-h-[50vh]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500"></div></div>;
  if (!surah) return <div>سوره یافت نشد</div>;

  return (
    <div className="space-y-8 pb-32">
      {/* Header */}
      <div className="flex items-center justify-between sticky top-20 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-4">
          <Link to="/quran" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
            <ArrowRight size={20} />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">{surah.arabic.name}</h1>
            <p className="text-xs text-gray-500">{surah.arabic.englishName} • {surah.arabic.numberOfAyahs} آیه</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Previous Surah Button */}
          {surah.arabic.number > 1 && (
            <Link 
              to={`/quran/${surah.arabic.number - 1}`}
              className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 hover:bg-sky-100 dark:hover:bg-sky-900 text-gray-700 dark:text-gray-300 rounded-lg transition-colors"
            >
              سوره قبل
            </Link>
          )}
          
          {/* Next Surah Button */}
          {surah.arabic.number < 114 && (
            <Link 
              to={`/quran/${surah.arabic.number + 1}`}
              className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 hover:bg-sky-100 dark:hover:bg-sky-900 text-gray-700 dark:text-gray-300 rounded-lg transition-colors"
            >
              سوره بعد
            </Link>
          )}

          <select 
            value={selectedReciter}
            onChange={(e) => setSelectedReciter(e.target.value)}
            className="text-sm bg-gray-50 dark:bg-gray-800 border-none rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 hidden sm:block"
          >
            {RECITERS.map(r => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Bismillah */}
      <div className="text-center py-8 font-serif text-3xl text-gray-800 dark:text-gray-200" style={{ fontFamily: 'Amiri, serif' }}>
        بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
      </div>

      {/* Ayahs */}
      <div className="space-y-6">
        {surah.arabic.ayahs.map((ayah, index) => (
          <motion.div 
            key={ayah.number}
            id={`ayah-${index}`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`p-6 rounded-2xl transition-colors ${
              currentAyahIndex === index 
                ? 'bg-sky-50 dark:bg-sky-900/20 border-sky-200 dark:border-sky-800 border' 
                : 'bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <span className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-500">
                {ayah.numberInSurah}
              </span>
              <button 
                onClick={() => {
                  setCurrentAyahIndex(index);
                  setIsPlaying(true);
                }}
                className={`p-2 rounded-full ${currentAyahIndex === index && isPlaying ? 'text-sky-500' : 'text-gray-400 hover:text-sky-500'}`}
              >
                <Play size={16} />
              </button>
            </div>
            
            <p className="text-right text-2xl md:text-4xl leading-[2.5] font-serif mb-6 text-gray-900 dark:text-gray-100" style={{ fontFamily: 'Amiri, serif' }}>
              {ayah.text}
            </p>
            
            <p className="text-right text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
              {surah.persian.ayahs[index].text}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Audio Player Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-4 shadow-lg z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setCurrentAyahIndex(prev => Math.max(0, prev - 1))}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
            >
              <SkipForward size={24} className="rotate-180" />
            </button>
            
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-12 h-12 bg-sky-500 hover:bg-sky-600 text-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105"
            >
              {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
            </button>
            
            <button 
              onClick={() => setCurrentAyahIndex(prev => Math.min(surah.arabic.ayahs.length - 1, prev + 1))}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
            >
              <SkipBack size={24} className="rotate-180" />
            </button>
          </div>

          <div className="hidden md:block text-center">
            <p className="text-sm font-bold text-gray-900 dark:text-white">آیه {surah.arabic.ayahs[currentAyahIndex].numberInSurah}</p>
            <p className="text-xs text-gray-500">{surah.arabic.name}</p>
          </div>

          <audio 
            ref={audioRef}
            src={getAudioSrc(surah.arabic.ayahs[currentAyahIndex].number)}
            onEnded={handleAyahEnd}
          />
        </div>
      </div>
    </div>
  );
}
