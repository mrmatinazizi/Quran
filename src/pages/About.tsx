import { BookOpen } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-2xl mx-auto text-center space-y-8 py-12">
      <div className="w-20 h-20 bg-sky-500 rounded-2xl flex items-center justify-center text-white mx-auto shadow-xl shadow-sky-500/20">
        <BookOpen size={40} />
      </div>
      
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">درباره قرآن عبدالمتین</h1>
      
      <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 space-y-6 leading-relaxed text-gray-600 dark:text-gray-300">
        <p>
          قرآن عبدالمتین یک پروژه کاملاً رایگان و غیرتجاری است که برای همیشه در اختیار همه مسلمانان و علاقهمندان قرار میگیرد.
        </p>
        <p>
          هدف ما آسانسازی دسترسی به کلام الله، سنت پیامبر اکرم (ص)، ذکرها و دعاهای ناب اسلام به صورت دیجیتال، زیبا و بدون هیچ محدودیتی است.
        </p>
        <p>
          این وبسایت هیچ تبلیغی ندارد و هیچگاه پولی نخواهد شد.
        </p>
        <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
          <p className="font-medium text-gray-900 dark:text-white">
            این برنامه توسط متین عزیزی ساخته شده است.
          </p>
          <p className="text-sm mt-2">
            تمام محتوا با نهایت دقت از منابع معتبر استخراج شده است.
          </p>
        </div>
      </div>
    </div>
  );
}
