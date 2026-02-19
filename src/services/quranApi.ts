import axios from 'axios';

const QURAN_API_BASE = 'https://api.alquran.cloud/v1';

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean;
}

export interface SurahDetail {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  ayahs: Ayah[];
  edition: {
    identifier: string;
    language: string;
    name: string;
    englishName: string;
    format: string;
    type: string;
  };
}

export const getSurahs = async (): Promise<Surah[]> => {
  try {
    const response = await axios.get(`${QURAN_API_BASE}/surah`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching surahs:', error);
    return [];
  }
};

export const getSurahDetails = async (surahNumber: number): Promise<{ arabic: SurahDetail; persian: SurahDetail }> => {
  try {
    // Fetch Arabic text and Persian translation (Makarem Shirazi)
    const [arabicResponse, persianResponse] = await Promise.all([
      axios.get(`${QURAN_API_BASE}/surah/${surahNumber}/quran-uthmani`),
      axios.get(`${QURAN_API_BASE}/surah/${surahNumber}/fa.makarem`)
    ]);

    return {
      arabic: arabicResponse.data.data,
      persian: persianResponse.data.data
    };
  } catch (error) {
    console.error(`Error fetching surah ${surahNumber}:`, error);
    throw error;
  }
};

export const RECITERS = [
  { id: 'ar.alafasy', name: 'مشاری راشد العفاسی' },
  { id: 'ar.abdulbasit', name: 'عبدالباسط عبدالصمد (ترتیل)' },
  { id: 'ar.abdulsamad', name: 'عبدالباسط عبدالصمد (مجود)' },
  { id: 'ar.minshawi', name: 'محمد صدیق المنشاوی (ترتیل)' },
  { id: 'ar.minshawimujawwad', name: 'محمد صدیق المنشاوی (مجود)' },
  { id: 'ar.husary', name: 'محمود خلیل الحصری (ترتیل)' },
  { id: 'ar.husarymujawwad', name: 'محمود خلیل الحصری (مجود)' },
  { id: 'ar.saudshuraim', name: 'سعود الشریم' },
  { id: 'ar.abdurrahmaansudais', name: 'عبدالرحمن السدیس' },
  { id: 'ar.mahermuaiqly', name: 'ماهر المعیقلی' },
  { id: 'ar.yasseraldossari', name: 'یاسر الدوسری' },
  { id: 'ar.hudhaify', name: 'علی عبدالرحمن الحذیفی' },
  { id: 'ar.ahmedajamy', name: 'احمد العجمي' },
  { id: 'ar.abdullahjuhany', name: 'عبدالله الجهنی' },
  { id: 'ar.haniarrifai', name: 'هانی الرفاعی' },
];

// Fallback audio source construction
export const getAudioUrl = (reciterId: string, surahNumber: number, ayahNumber: number) => {
    // This is a simplified example. Real implementation might need specific audio edition endpoints.
    // For now, we will use a direct CDN pattern if possible, or fetch via API.
    // Ideally, we fetch the audio edition from the API.
    return `https://cdn.islamic.network/quran/audio/128/${reciterId}/${ayahNumber}.mp3`;
};
