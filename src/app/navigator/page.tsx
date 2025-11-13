
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, ChevronLeft, ChevronRight, CheckSquare, Square, Award } from "lucide-react";
import { addDays, format, startOfWeek } from "date-fns";
import { GameHeader } from "@/components/GameHeader";
import { useAppContext } from "@/context/AppContext";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { XpReward } from "@/components/XpReward";
import { BadgeReward } from "@/components/BadgeReward";

export default function NavigatorPage() {
    const [currentDate, setCurrentDate] = React.useState(new Date());
    const [today, setToday] = React.useState<Date | null>(null);
    const { tasks, completeSubTask, xp, completeTask, badges, awardBadge } = useAppContext();
    const [showXpReward, setShowXpReward] = React.useState(false);
    const [rewardXp, setRewardXp] = React.useState(0);
    const [completedTaskId, setCompletedTaskId] = React.useState<string | null>(null);
    const [showBadgeReward, setShowBadgeReward] = React.useState(false);

    React.useEffect(() => {
        setToday(new Date());
    }, []);

    const handleSubTaskToggle = (taskId: string, subTaskIndex: number) => {
        completeSubTask(taskId, subTaskIndex);
    };

    React.useEffect(() => {
        if (completedTaskId) {
            const task = tasks.find(t => t.id === completedTaskId);
            if (task) {
                setRewardXp(task.xp);
                setShowXpReward(true);
            }
            setCompletedTaskId(null);
        }
    }, [completedTaskId, tasks]);
    
    React.useEffect(() => {
        tasks.forEach(task => {
            if (!task.completed && task.subTasks.length > 0 && task.subTasks.every(st => st.completed)) {
                completeTask(task.id);
                setCompletedTaskId(task.id);
            }
        });

        // Check if all tasks are completed
        const allTasksCompleted = tasks.length > 0 && tasks.every(t => t.completed);
        const hasLabPrepBadge = badges.some(b => b.id === 'lab-prep');

        if (allTasksCompleted && !hasLabPrepBadge) {
             // This is a simplified logic. A real app might have more complex badge criteria.
             const isLabPrepTaskSet = tasks.some(t => t.title.includes('Preparation'));
             if (isLabPrepTaskSet) {
                awardBadge('lab-prep', 'LB Plate Prep', Award);
                setShowBadgeReward(true);
             }
        }

    }, [tasks, completeTask, awardBadge, badges]);


    const start = startOfWeek(currentDate, { weekStartsOn: 1 });
    const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(start, i));

    const changeWeek = (direction: 'forward' | 'backward') => {
        setCurrentDate(addDays(currentDate, direction === 'forward' ? 7 : -7));
    }

    return (
        <div className="relative">
            <GameHeader xp={xp} />
            {showXpReward && <XpReward xp={rewardXp} onAnimationComplete={() => setShowXpReward(false)} />}
            {showBadgeReward && <BadgeReward badgeName="LB Plate Prep" badgeIcon={Award} onAnimationComplete={() => setShowBadgeReward(false)} />}

            <div className="w-full max-w-2xl mx-auto pt-20 px-4">
                <Card className="mb-6">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Calendar className="h-5 w-5" /> Today
                        </CardTitle>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => changeWeek('backward')}>
                                <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => changeWeek('forward')}>
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-7 gap-1 text-center">
                            {weekDays.map(day => (
                                <div key={day.toString()} className={cn("flex flex-col items-center p-1 rounded-md", today && format(day, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd') ? 'bg-primary text-primary-foreground' : 'bg-secondary')}>
                                    <span className="text-xs font-medium">{format(day, 'EEE')}</span>
                                    <span className="text-base font-bold">{format(day, 'd')}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <div className="mb-8">
                    <h2 className="text-md font-bold mb-3">Daily Tasks</h2>
                    <Accordion type="multiple" className="space-y-3">
                        {tasks.map((task) => (
                             <AccordionItem value={task.id} key={task.id} className={cn("border-b-0 rounded-lg", task.completed ? 'bg-green-100 border-green-300' : 'bg-card border')}>
                                <AccordionTrigger className="p-4 hover:no-underline">
                                    <div className="flex items-center gap-4 w-full">
                                        <task.icon className={cn("w-6 h-6 flex-shrink-0", task.completed ? 'text-green-600' : 'text-primary')} />
                                        <div className="flex-grow text-left">
                                            <p className={cn("font-bold", task.completed ? 'text-gray-500 line-through' : 'text-foreground')}>{task.title}</p>
                                            <p className={cn("text-sm font-bold", task.completed ? 'text-green-500' : 'text-purple-600')}>{task.xp} XP</p>
                                        </div>
                                         {task.completed && <CheckSquare className="w-6 h-6 text-green-600" />}
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="px-4 pb-4">
                                    <div className="border-t pt-4 mt-2 space-y-2">
                                        {task.subTasks.map((subTask, index) => (
                                            <div key={index} 
                                                className={cn("flex items-center gap-3 p-2 rounded-md transition-colors cursor-pointer", subTask.completed ? 'bg-green-50 text-gray-500' : 'hover:bg-secondary')}
                                                onClick={() => !task.completed && handleSubTaskToggle(task.id, index)}
                                            >
                                                {subTask.completed ? <CheckSquare className="w-5 h-5 text-green-600" /> : <Square className="w-5 h-5 text-muted-foreground" />}
                                                <span className={cn(subTask.completed && 'line-through')}>{subTask.text}</span>
                                            </div>
                                        ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>

                {badges.length > 0 && (
                    <div>
                        <h2 className="text-md font-bold mb-3">Badges</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {badges.map(badge => (
                                <Card key={badge.id} className="flex flex-col items-center justify-center p-4 bg-yellow-50 border-yellow-300">
                                    <div className="bg-yellow-200 p-3 rounded-full mb-2">
                                        <badge.icon className="w-8 h-8 text-yellow-600" />
                                    </div>
                                    <p className="font-bold text-sm text-yellow-800">{badge.name}</p>
                                    <p className="text-xs text-yellow-600">x{badge.count} Completed</p>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
