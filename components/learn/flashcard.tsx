'use client';

import { motion } from 'framer-motion';
import { Volume2, RotateCw } from 'lucide-react';
import { FlashcardData } from '@/types/learn';

interface FlashcardProps {
    data: FlashcardData;
    isFlipped: boolean;
    onFlip: () => void;
}

export function Flashcard({ data, isFlipped, onFlip }: FlashcardProps) {
    const playAudio = (e?: React.MouseEvent) => {
        e?.stopPropagation();

        const speak = () => {
            const u = new SpeechSynthesisUtterance(data.text);
            u.lang = 'en-US';
            window.speechSynthesis.speak(u);
        };

        if (data.audio_url) {
            new Audio(data.audio_url).play().catch(() => {
                speak();
            });
        } else {
            speak();
        }
    };

    const handleFlip = () => {
        // If flipping to back (not already flipped), play audio
        if (!isFlipped) {
            // Delay slightly to let flip animation start
            setTimeout(() => playAudio(), 300);
        }
        onFlip();
    };

    return (
        // Tablet/Mobile: Aspect [3/4] (Portrait) for vertical space
        // Desktop XL: Aspect [4/3] (Wide)
        <div className="w-full max-w-xl mx-auto aspect-[3/4] xl:aspect-[4/3] perspective-1000 cursor-pointer group" onClick={handleFlip}>
            <motion.div
                className="relative w-full h-full preserve-3d"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.5, type: 'spring', stiffness: 200, damping: 20 }}
            >
                {/* FRONT FACE */}
                <div className="absolute inset-0 backface-hidden bg-white dark:bg-gray-900 rounded-[2rem] shadow-2xl shadow-indigo-200/50 dark:shadow-none flex flex-col items-center p-4 md:p-10 border border-gray-100 dark:border-gray-800">
                    {/* Badge */}
                    <span className={`
                        absolute top-4 left-4 md:top-6 md:left-6 text-[10px] md:text-xs font-bold px-3 py-1 md:px-4 md:py-1.5 rounded-full uppercase tracking-wider shadow-sm
                        ${data.type === 'new'
                            ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                            : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'}
                     `}>
                        {data.type === 'new' ? 'New Word' : 'Review'}
                    </span>

                    {/* Content Container - Centered */}
                    <div className="flex-1 flex flex-col items-center justify-center w-full">
                        {/* Visual Hint */}
                        <div className="mb-4">
                            {data.image_url ? (
                                <img src={data.image_url} alt="Visual hint" className="w-20 h-20 md:w-28 md:h-28 object-cover rounded-2xl opacity-60 blur-sm transition-all duration-500 group-hover:blur-none group-hover:opacity-100 group-hover:scale-110" />
                            ) : (
                                <div className="w-20 h-20 md:w-28 md:h-28 bg-indigo-50 dark:bg-indigo-900/10 rounded-full flex items-center justify-center text-3xl md:text-4xl shadow-inner">
                                    💡
                                </div>
                            )}
                        </div>

                        {/* Main Word */}
                        <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-2 text-center tracking-tight break-words max-w-full px-2">
                            {data.text}
                        </h2>

                        {/* Pronunciation */}
                        {data.ipa && (
                            <p className="text-base md:text-2xl text-gray-400 font-serif mb-6 backdrop-blur-sm">/{data.ipa}/</p>
                        )}

                        {/* Audio Button */}
                        <button
                            onClick={playAudio}
                            className="p-3 md:p-4 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-2xl hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-all hover:scale-105 active:scale-95"
                            aria-label="Play audio"
                        >
                            <Volume2 className="w-6 h-6 md:w-8 md:h-8" />
                        </button>
                    </div>

                    {/* Footer Hint - mt-auto ensures it pushes to bottom without absolute positioning */}
                    <p className="mt-auto pt-4 text-gray-300 dark:text-gray-600 text-[10px] md:text-sm font-medium uppercase tracking-widest flex items-center gap-2">
                        <RotateCw className="w-3 h-3 md:w-4 md:h-4" /> Tap to flip
                    </p>
                </div>

                {/* BACK FACE */}
                <div
                    className="absolute inset-0 backface-hidden bg-gradient-to-br from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-[2rem] shadow-2xl flex flex-col items-center p-4 md:p-10 border-2 border-indigo-100 dark:border-indigo-900/50 overflow-y-auto"
                    style={{ transform: 'rotateY(180deg)', scrollbarWidth: 'none' }}
                >
                    <div className="flex-1 flex flex-col items-center justify-center w-full">
                        <h3 className="text-2xl md:text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-6 border-b-2 border-indigo-100 dark:border-indigo-900 pb-2 shrink-0">
                            {data.text}
                        </h3>

                        <div className="text-center space-y-6 w-full max-w-sm">
                            <div className="space-y-1 md:space-y-2">
                                <h4 className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">Definition</h4>
                                <p className="text-sm md:text-xl text-gray-900 dark:text-white font-medium leading-relaxed px-2">
                                    {data.definition || "No definition available."}
                                </p>
                            </div>

                            {data.example && (
                                <div className="bg-white dark:bg-black/20 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 mx-1">
                                    <h4 className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Example</h4>
                                    <p className="text-sm md:text-lg text-gray-700 dark:text-gray-300 italic font-serif leading-relaxed">
                                        "{data.example}"
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
