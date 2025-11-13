
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { LucideIcon, FlaskConical, Beaker, TestTube } from 'lucide-react';

export type SubTask = {
  text: string;
  completed: boolean;
};

export type Task = {
  id: string;
  title: string;
  xp: number;
  completed: boolean;
  subTasks: SubTask[];
  icon: LucideIcon;
};

export type Badge = {
    id: string;
    name: string;
    icon: LucideIcon;
    count: number;
}

const initialTasks: Task[] = [];

interface AppContextType {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  xp: number;
  setXp: React.Dispatch<React.SetStateAction<number>>;
  completeSubTask: (taskId: string, subTaskIndex: number) => void;
  completeTask: (taskId: string) => void;
  badges: Badge[];
  awardBadge: (badgeId: string, badgeName: string, badgeIcon: LucideIcon) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [xp, setXp] = useState(50);
  const [badges, setBadges] = useState<Badge[]>([]);

  const completeSubTask = (taskId: string, subTaskIndex: number) => {
    setTasks(currentTasks =>
        currentTasks.map(task => {
            if (task.id === taskId) {
                const newSubTasks = task.subTasks.map((subTask, index) => {
                    if (index === subTaskIndex) {
                        return { ...subTask, completed: !subTask.completed };
                    }
                    return subTask;
                });
                return { ...task, subTasks: newSubTasks };
            }
            return task;
        })
    );
  };
  
  const completeTask = (taskId: string) => {
    setTasks(prevTasks => {
        const task = prevTasks.find(t => t.id === taskId);
        if (task && !task.completed) {
            setXp(prevXp => prevXp + task.xp);
            return prevTasks.map(t =>
                t.id === taskId ? { ...t, completed: true } : t
            );
        }
        return prevTasks;
    });
  };

  const awardBadge = (badgeId: string, badgeName: string, badgeIcon: LucideIcon) => {
    setBadges(prevBadges => {
        const existingBadgeIndex = prevBadges.findIndex(b => b.id === badgeId);
        if (existingBadgeIndex > -1) {
            const newBadges = [...prevBadges];
            newBadges[existingBadgeIndex] = {
                ...newBadges[existingBadgeIndex],
                count: newBadges[existingBadgeIndex].count + 1
            };
            return newBadges;
        } else {
            return [...prevBadges, { id: badgeId, name: badgeName, icon: badgeIcon, count: 1 }];
        }
    });
  }


  return (
    <AppContext.Provider value={{ tasks, setTasks, xp, setXp, completeSubTask, completeTask, badges, awardBadge }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
