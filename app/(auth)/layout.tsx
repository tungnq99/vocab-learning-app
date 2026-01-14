import React from 'react';
import Link from 'next/link';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left: Auth Form */}
            <div className="flex flex-col justify-center items-center p-8 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center lg:text-left mb-8">
                        <Link href="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                            VocabMaster
                        </Link>
                    </div>
                    {children}
                </div>
            </div>

            {/* Right: Hero Image/Gradient */}
            <div className="hidden lg:flex flex-col justify-center items-center p-12 bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-800 text-white relative overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                <div className="relative z-10 max-w-lg text-center">
                    <h2 className="text-4xl font-bold mb-6 leading-tight">Master English Vocabulary effortlessly.</h2>
                    <p className="text-indigo-100 text-lg">Join thousands of learners enhancing their language skills with spaced repetition and gamified quizzes.</p>

                    <div className="mt-12 grid grid-cols-3 gap-4 text-sm font-medium text-indigo-200">
                        <div className="flex flex-col items-center">
                            <span className="text-2xl mb-2">📚</span>
                            <span>Smart SRS</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-2xl mb-2">⚡</span>
                            <span>Gamified</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-2xl mb-2">📈</span>
                            <span>Analytics</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
