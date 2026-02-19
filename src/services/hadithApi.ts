import axios from 'axios';

const BASE_URL = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions';
const ARABIC_EDITION = 'ara-bukhari';
const PERSIAN_EDITION = 'per-bukhari';

export interface Hadith {
  hadithnumber: number;
  arabicnumber: number;
  text: string;
  grades: any[];
  reference: {
    book: number;
    hadith: number;
  };
}

export interface MergedHadith {
  id: number;
  hadithNumber: number;
  arabic: string;
  persian: string;
}

export const getHadithsByBook = async (bookNumber: number): Promise<MergedHadith[]> => {
  try {
    // Fetch Arabic edition
    const arabicResponse = await axios.get(`${BASE_URL}/${ARABIC_EDITION}/sections/${bookNumber}.json`);
    const arabicHadiths: Hadith[] = arabicResponse.data.hadiths;

    let persianHadiths: Hadith[] = [];
    try {
      // Try to fetch Persian edition
      const persianResponse = await axios.get(`${BASE_URL}/${PERSIAN_EDITION}/sections/${bookNumber}.json`);
      persianHadiths = persianResponse.data.hadiths;
    } catch (error) {
      console.warn(`Persian edition not found for book ${bookNumber}, using fallback.`);
      // Fallback: Persian edition might not exist for this section or at all.
    }

    // Create a map for Persian hadiths for faster lookup
    const persianMap = new Map(persianHadiths.map(h => [h.hadithnumber, h.text]));

    // Manual translations for Book 1 (Revelation) if Persian API fails
    const manualTranslations: Record<number, string> = {
      1: "همانا اعمال به نیت‌ها بستگی دارد و برای هر کس همان است که نیت کرده است. پس هر کس هجرتش به سوی دنیا باشد که به آن برسد یا به سوی زنی باشد که با او ازدواج کند، هجرتش به سوی همان چیزی است که به سوی آن هجرت کرده است.",
      2: "عایشه مادر مومنان روایت می‌کند که حارث بن هشام از رسول خدا (ص) پرسید: ای رسول خدا! وحی چگونه بر شما نازل می‌شود؟ رسول خدا (ص) فرمود: «گاهی مانند صدای زنگ می‌آید و این سخت‌ترین حالت بر من است...»",
      3: "عایشه مادر مومنان روایت می‌کند: اولین چیزی که وحی با آن بر رسول خدا (ص) آغاز شد، رویای صادقه در خواب بود...",
      4: "جابربن عبدالله انصاری درباره فترت وحی سخن می‌گفت...",
      5: "از ابن عباس روایت است که گفت: رسول خدا (ص) بخشنده‌ترین مردم بود...",
      6: "از ابن عباس روایت است که ابوسفیان بن حرب به او خبر داد...",
    };

    // Merge based on hadithnumber
    const merged: MergedHadith[] = arabicHadiths.map(h => {
      let persianText = persianMap.get(h.hadithnumber);
      
      if (!persianText) {
        if (bookNumber === 1 && manualTranslations[h.hadithnumber]) {
          persianText = manualTranslations[h.hadithnumber];
        } else {
          persianText = 'ترجمه فارسی برای این حدیث در دسترس نیست.';
        }
      }

      return {
        id: h.hadithnumber,
        hadithNumber: h.hadithnumber,
        arabic: h.text,
        persian: persianText
      };
    });

    // Limit to 50 as requested, or return all if less
    return merged.slice(0, 50);
  } catch (error) {
    console.error(`Error fetching hadiths for book ${bookNumber}:`, error);
    return [];
  }
};
