import { BookOpen } from 'lucide-react';

export default function App() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-emerald-50 to-white text-slate-900 flex items-center justify-center px-6">
      <div className="max-w-2xl text-center space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-700">
          <BookOpen size={32} />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          نور الهدى
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          تطبيق متكامل لاستماع القرآن الكريم بأصوات نخبة من القراء، مع ميزات الذكاء الاصطناعي للتوصيات المخصصة والورد اليومي.
        </p>
        <p className="text-sm text-slate-500">
          قريباً بإذن الله
        </p>
      </div>
    </main>
  );
}
