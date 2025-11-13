
"use client";

import { Flame, Zap } from "lucide-react";

export function GameHeader({ xp = 50 }: { xp?: number }) {
  return (
    <div className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-sm w-full z-40 h-14 border-b border-border shadow-sm">
        <div className="h-full w-full max-w-2xl mx-auto px-4 flex justify-between items-center text-sm font-semibold text-foreground">
            <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-yellow-500" />
                <span>3</span>
            </div>
            <div className="font-bold">LVL. 1</div>
            <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-purple-500" />
                <span>{xp}</span>
            </div>
        </div>
    </div>
  );
}
