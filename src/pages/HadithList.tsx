import { useState, useEffect } from 'react';
import { Search, Book } from 'lucide-react';
import { HADITH_BOOKS } from '../data/hadithData';
import { getHadithsByBook, type MergedHadith } from '../services/hadithApi';
import { motion } from 'framer-motion';

export default function HadithList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBook, setSelectedBook] = useState<number>(1); // Default to Book 1
  const [hadiths, setHadiths] = useState<MergedHadith[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchHadiths = async () => {
      setLoading(true);
      const data = await getHadithsByBook(selectedBook);
      setHadiths(data);
      setLoading(false);
    };
    fetchHadiths();
  }, [selectedBook]);

  const filteredHadiths = hadiths.filter(hadith => {
    return hadith.persian.includes(searchTerm) || hadith.arabic.includes(searchTerm);
  });

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">صحیح بخاری</h1>
        <p className="text-gray-500">مجموعه احادیث صحیح پیامبر اکرم (ص)</p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="جستجو در احادیث این کتاب..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-4 pr-12 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-sky-500 outline-none"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        </div>
        <select
          value={selectedBook}
          onChange={(e) => setSelectedBook(Number(e.target.value))}
          className="p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-sky-500 outline-none max-w-xs"
        >
          {HADITH_BOOKS.map(book => (
            <option key={book.id} value={book.id}>{book.id}. {book.name}</option>
          ))}
        </select>
      </div>

      {/* Hadith Grid */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500"></div>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredHadiths.length > 0 ? (
            filteredHadiths.map((hadith, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4 text-sm text-sky-600 dark:text-sky-400 font-medium">
                  <Book size={16} />
                  <span>کتاب {selectedBook}</span>
                  <span className="text-gray-300">•</span>
                  <span>حدیث {hadith.hadithNumber}</span>
                </div>
                
                <p className="text-right text-xl leading-loose font-serif mb-4 text-gray-900 dark:text-gray-100" style={{ fontFamily: 'Amiri, serif' }}>
                  {hadith.arabic}
                </p>

                <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-justify">
                    {hadith.persian}
                  </p>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-500">
              حدیثی یافت نشد.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
