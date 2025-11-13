
"use client";

import * as React from "react";
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Check, BarChart, Smile, Frown } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { GameHeader } from "@/components/GameHeader";

export default function ResultsPage() {
  const router = useRouter();

  // Simulated data
  const confidenceScore = 78;
  const keyMoments = [
    { time: "0:12", event: "Maintained eye contact", positive: true },
    { time: "0:25", event: "Voice fluctuated, showing nervousness", positive: false },
    { time: "0:45", event: "Clear and concise response", positive: true },
  ];

  return (
    <div className="relative">
      <GameHeader />
      <div className="w-full max-w-2xl mx-auto pt-20 px-4">
        <Card className="w-full max-w-lg mx-auto">
          <CardHeader className="p-4 border-b">
            <CardTitle className="text-xl flex items-center gap-2">
              <BarChart /> Simulation Results
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-4">
            <div className="text-center mb-6">
              <p className="text-lg font-medium mb-2">Overall Confidence Score</p>
              <div className="relative w-32 h-32 mx-auto">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                    <path
                        className="text-gray-200"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                    />
                    <path
                        className="text-green-500"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeDasharray={`${confidenceScore}, 100`}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold">{confidenceScore}%</span>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <h3 className="font-semibold text-md mb-3">Key Moments Analysis:</h3>
              <ul className="space-y-3">
                {keyMoments.map((moment, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm">
                    {moment.positive ? <Smile className="w-5 h-5 text-green-500 flex-shrink-0" /> : <Frown className="w-5 h-5 text-yellow-500 flex-shrink-0" />}
                    <span className="text-muted-foreground">[{moment.time}]</span>
                    <span className="flex-grow">{moment.event}</span>
                  </li>
                ))}
              </ul>
            </div>
            
          </CardContent>
          <CardFooter className="p-4">
              <Link href="/skills" className="w-full">
                <Button className="w-full">
                    Continue Learning Path
                </Button>
              </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
