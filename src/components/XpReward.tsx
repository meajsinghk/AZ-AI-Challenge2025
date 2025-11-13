
"use client";

import { Zap, Sparkles } from 'lucide-react';
import * as React from 'react';

export function XpReward({ xp, onAnimationComplete }: { xp: number, onAnimationComplete: () => void }) {
    React.useEffect(() => {
        const timer = setTimeout(() => {
            onAnimationComplete();
        }, 2500); // Animation duration
        return () => clearTimeout(timer);
    }, [onAnimationComplete]);

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
            <div className="relative flex flex-col items-center justify-center">
                {/* Sparkles */}
                <Sparkles className="absolute -top-10 -left-10 w-16 h-16 text-yellow-300 animate-sparkle-1" />
                <Sparkles className="absolute -top-5 right-0 w-10 h-10 text-yellow-400 animate-sparkle-2" />
                <Sparkles className="absolute bottom-0 -right-10 w-12 h-12 text-yellow-300 animate-sparkle-3" />
                <Sparkles className="absolute bottom-10 -left-5 w-8 h-8 text-yellow-200 animate-sparkle-4" />

                {/* Main Content */}
                <div className="bg-primary/90 text-primary-foreground rounded-full h-48 w-48 flex flex-col items-center justify-center shadow-2xl border-4 border-white animate-jump-in">
                    <Zap className="w-16 h-16 text-yellow-300 animate-pulse-more" />
                    <p className="text-3xl font-bold mt-2">+{xp} XP</p>
                </div>
                <p className="text-white text-xl font-bold mt-4 animate-fade-in-late">Task Complete!</p>
            </div>
            <style jsx>{`
                @keyframes jump-in {
                    0% { transform: scale(0) translateY(100px); opacity: 0; }
                    70% { transform: scale(1.1) translateY(-10px); opacity: 1; }
                    100% { transform: scale(1) translateY(0); }
                }
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes fade-in-late {
                    0%, 50% { opacity: 0; transform: translateY(10px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                @keyframes pulse-more {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.2); }
                }
                @keyframes sparkle {
                    0%, 100% { transform: scale(0); opacity: 0; }
                    50% { transform: scale(1); opacity: 1; }
                    60%, 90% { transform: scale(0); opacity: 0; }
                }

                .animate-jump-in { animation: jump-in 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
                .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
                .animate-fade-in-late { animation: fade-in-late 1s ease-out forwards; animation-delay: 0.5s; }
                .animate-pulse-more { animation: pulse-more 1s infinite; animation-delay: 0.6s; }

                .animate-sparkle-1 { animation: sparkle 1.5s infinite; animation-delay: 0.8s; }
                .animate-sparkle-2 { animation: sparkle 1.5s infinite; animation-delay: 1.1s; }
                .animate-sparkle-3 { animation: sparkle 1.5s infinite; animation-delay: 1.4s; }
                .animate-sparkle-4 { animation: sparkle 1.5s infinite; animation-delay: 1.7s; }
            `}</style>
        </div>
    );
}
