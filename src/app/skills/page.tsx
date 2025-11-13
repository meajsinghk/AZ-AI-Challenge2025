

"use client";

import * as React from "react";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Book,
  CheckCircle,
  Lock,
  Trophy,
  Video,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { GameHeader } from "@/components/GameHeader";
import { XpReward } from "@/components/XpReward";

const initialLearningPath = [
    { 
        sectionTitle: "Team meetings",
        nodes: [
            { type: "lesson", title: "Discussion", status: "current", href: "/test/session" },
            { type: "lesson", title: "Simulated Meetings", status: "locked", href: "/test/simulation" },
        ]
    },
];

const getNodeStyles = (status: string) => {
  const baseClasses = "w-16 h-16 rounded-full flex items-center justify-center border-b-4 shadow-md transition-all transform hover:scale-105";

  switch (status) {
    case "completed":
      return `${baseClasses} bg-yellow-400 border-yellow-600 text-white`;
    case "current":
      return `${baseClasses} bg-primary border-blue-700 text-white`;
    case "locked":
    default:
      return `${baseClasses} bg-gray-300 border-gray-400 text-gray-500 cursor-not-allowed`;
  }
};

const getIcon = (type: string, status: string, title: string) => {
    const iconClass = "w-8 h-8";
    if (title === 'Simulated Meetings') {
        return <Video className={iconClass} />;
    }
    if (type === 'test') {
        return <Trophy className={iconClass} />
    }
    if (status === 'completed') {
        return <CheckCircle className={iconClass} />;
    }
    if (status === 'locked') {
        return <Lock className={iconClass} />
    }
    switch (type) {
        case 'lesson':
            return <Book className={iconClass} />;
        default:
            return <Trophy className={iconClass} />;
    }
}

export default function SkillsPage() {
  const [learningPath, setLearningPath] = React.useState(initialLearningPath);
  const [currentNodeRef, setCurrentNodeRef] = React.useState<HTMLDivElement | null>(null);
  const router = useRouter();
  const [xp, setXp] = React.useState(50);
  const [showXpReward, setShowXpReward] = React.useState(false);

  const handleQuizCompletion = () => {
    const newLearningPath = learningPath.map(section => ({
        ...section,
        nodes: section.nodes.map((node, index) => {
            if (node.title === "Discussion") {
                return { ...node, status: "completed" };
            }
            if (node.title === "Simulated Meetings") {
                return { ...node, status: "current" };
            }
            return node;
        })
    }));
    setLearningPath(newLearningPath);
    setXp(prevXp => prevXp + 50);
    setShowXpReward(true);
  };
  
  React.useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    if (query.get('quiz_completed') === 'true') {
        handleQuizCompletion();
        // Clean URL
        router.replace('/skills');
    }
  }, [router]);


  React.useEffect(() => {
    if (currentNodeRef) {
        currentNodeRef.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [currentNodeRef, learningPath]);

  return (
    <div className="relative">
        <GameHeader xp={xp} />
        {showXpReward && <XpReward onAnimationComplete={() => setShowXpReward(false)} />}
        <div className="w-full max-w-2xl mx-auto pt-20 px-4">
            <div className="bg-card rounded-xl p-4 border shadow-sm mb-8 text-center">
                <h2 className="text-xl font-bold text-foreground transition-all duration-300">Section 1: Team meetings</h2>
            </div>
            
            <div className="relative flex flex-col items-center pt-2">
                {learningPath.map((section, sectionIndex) => {
                    const isLastSection = sectionIndex === learningPath.length - 1;
                    return (
                        <div 
                            key={sectionIndex}
                            className="w-full flex flex-col items-center"
                        >
                            {section.nodes.map((node, nodeIndex) => {
                                const isLastNodeInSection = nodeIndex === section.nodes.length - 1;
                                const isCurrent = node.status === 'current';
                                const showDottedLine = !isLastNodeInSection || (isLastNodeInSection && !isLastSection);
                                return (
                                    <div key={nodeIndex} ref={isCurrent ? setCurrentNodeRef : null} className="relative z-10 mb-8 w-full max-w-sm">
                                        {showDottedLine && (
                                            <div className="absolute top-1/2 left-8 -translate-y-1/2 h-[calc(100%_+2rem)] w-1 bg-repeat-y bg-center" style={{backgroundImage: "url(\"data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none'/%3e%3ccircle cx='3' cy='3' r='3' fill='%23cbd5e1'/%3e%3c/svg%3e\")", backgroundSize: '6px 30px'}}></div>
                                        )}
                                        <div className="grid grid-cols-[auto,1fr] items-center gap-6">
                                            <button className={cn(getNodeStyles(node.status), "relative z-10")} disabled={node.status === 'locked'}>
                                                {getIcon(node.type, node.status, node.title)}
                                            </button>
                                            <div className="relative">
                                                <div className={cn("absolute -left-2 top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8", {
                                                    "border-r-primary": node.status === 'current',
                                                    "border-r-gray-100": node.status !== 'current' && node.status !== 'completed',
                                                    "border-r-white": node.status === 'completed',
                                                })}></div>
                                                <div className={cn("bg-gray-100 p-4 rounded-xl shadow-sm", {
                                                    "bg-primary text-primary-foreground": node.status === 'current',
                                                    "border-2 border-yellow-400 bg-white": node.status === 'completed',
                                                    "bg-gray-200 text-gray-500": node.status === 'locked',
                                                })}>
                                                    <h3 className="font-bold text-lg">{node.title}</h3>
                                                    {node.status === 'current' && (
                                                        <Link href={node.href || '#'}>
                                                            <Button className="mt-2 w-full bg-white text-primary hover:bg-gray-200">START</Button>
                                                        </Link>
                                                    )}
                                                    {node.status === 'completed' && (
                                                        <Link href={node.href || '#'}>
                                                            <Button variant="outline" className="mt-2 w-full bg-transparent border-yellow-300 text-yellow-800 hover:bg-yellow-50 hover:text-yellow-900">Review</Button>
                                                        </Link>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )
                })}

                <div className="relative z-10 mb-2 w-full max-w-sm">
                   <div className="grid grid-cols-[auto,1fr] items-center gap-6">
                        <button className={cn(getNodeStyles("locked"), "relative z-10")}>
                            <Trophy className="w-8 h-8" />
                        </button>
                        <div className="relative">
                            <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-gray-200"></div>
                            <div className={cn("p-4 rounded-xl shadow-sm bg-gray-200 text-gray-500")}>
                                <h3 className="font-bold text-lg">Test</h3>
                                <Button variant="ghost" className="mt-2 w-full bg-green-500 text-white hover:bg-green-600" onClick={() => router.push('/')} disabled>
                                    Test
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
