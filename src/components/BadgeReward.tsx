
"use client";

import { LucideIcon, Award, Star } from 'lucide-react';
import * as React from 'react';

export function BadgeReward({ badgeName, badgeIcon: BadgeIcon, onAnimationComplete }: { badgeName: string, badgeIcon: LucideIcon, onAnimationComplete: () => void }) {
    React.useEffect(() => {
        const timer = setTimeout(() => {
            onAnimationComplete();
        }, 3000); // Animation duration
        return () => clearTimeout(timer);
    }, [onAnimationComplete]);

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 animate-fade-in">
            <div className="relative flex flex-col items-center justify-center">
                 {/* Stars */}
                <Star className="absolute -top-16 -left-12 w-12 h-12 text-yellow-300 animate-sparkle-1" fill="currentColor" />
                <Star className="absolute -top-8 right-5 w-8 h-8 text-yellow-400 animate-sparkle-2" fill="currentColor" />
                <Star className="absolute bottom-5 -right-16 w-10 h-10 text-yellow-300 animate-sparkle-3" fill="currentColor" />
                <Star className="absolute bottom-12 -left-8 w-6 h-6 text-yellow-200 animate-sparkle-4" fill="currentColor" />


                {/* Main Content */}
                <div className="bg-gradient-to-br from-yellow-400 to-amber-500 text-white rounded-full h-52 w-52 flex flex-col items-center justify-center shadow-2xl border-4 border-white animate-jump-in">
                    <BadgeIcon className="w-20 h-20 text-white drop-shadow-lg animate-pulse-more" />
                </div>
                <p className="text-white text-2xl font-bold mt-6 animate-fade-in-late drop-shadow-md">Badge Earned!</p>
                <p className="text-amber-200 text-lg font-semibold animate-fade-in-late-slower drop-shadow-md">{badgeName}</p>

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
                .animate-fade-in-late-slower {
                    animation: fade-in-late 1s ease-out forwards;
                    animation-delay: 0.8s;
                }
                @keyframes pulse-more {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.15); }
                }
                @keyframes sparkle {
                    0%, 100% { transform: scale(0) rotate(0deg); opacity: 0; }
                    50% { transform: scale(1) rotate(15deg); opacity: 1; }
                    60%, 90% { transform: scale(0) rotate(0deg); opacity: 0; }
                }

                .animate-jump-in { animation: jump-in 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
                .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
                .animate-fade-in-late { animation: fade-in-late 1s ease-out forwards; animation-delay: 0.5s; }
                .animate-pulse-more { animation: pulse-more 1.2s infinite; animation-delay: 0.6s; }

                .animate-sparkle-1 { animation: sparkle 2s infinite; animation-delay: 0.8s; }
                .animate-sparkle-2 { animation: sparkle 2s infinite; animation-delay: 1.2s; }
                .animate-sparkle-3 { animation: sparkle 2s infinite; animation-delay: 1.6s; }
                .animate-sparkle-4 { animation: sparkle 2s infinite; animation-delay: 1.9s; }
            `}</style>
        </div>
    );
}

