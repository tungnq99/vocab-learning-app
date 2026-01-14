
import Link from 'next/link';
import { ArrowRight, Brain, Zap, Trophy } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 flex flex-col">
      {/* Navbar */}
      <nav className="border-b border-gray-100 dark:border-gray-900 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="font-bold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
            VocabMaster
          </div>
          <div className="flex gap-4">
            <Link href="/login" className="px-4 py-2 font-medium text-gray-600 hover:text-indigo-600 transition">
              Sign In
            </Link>
            <Link href="/register" className="px-4 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition shadow-md hover:shadow-lg">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          New Way to Learn Vocabulary
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 dark:text-white mb-8 max-w-4xl">
          Master English with <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">Spaced Repetition</span>
        </h1>

        <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mb-10 leading-relaxed">
          Stop forgetting words. Our intelligent algorithm schedules reviews at the perfect moment to maximize retention with minimal effort.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto">
          <Link href="/register" className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition shadow-xl hover:shadow-2xl hover:-translate-y-1">
            Start Learning Free <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-6xl text-left">
          {[
            { icon: Brain, title: "Smart SRS Algo", desc: "Adaptively schedules reviews based on your memory performance." },
            { icon: Zap, title: "Context Learning", desc: "Learn words in real sentences, not just isolated definitions." },
            { icon: Trophy, title: "Gamified Progress", desc: "Earn XP, streaks, and badges to stay motivated every day." },
          ].map((f, i) => (
            <div key={i} className="p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
              <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center shadow-sm mb-4 text-indigo-600">
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="py-8 text-center text-gray-400 text-sm border-t border-gray-100 dark:border-gray-900">
        &copy; 2026 VocabMaster. Built for learners.
      </footer>
    </div>
  )
}
