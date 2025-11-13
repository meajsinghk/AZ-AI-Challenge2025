
"use client";

import Link from 'next/link';
import * as React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Compass, BrainCircuit, Sparkles, Send, FlaskConical, Beaker, TestTube, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAppContext, Task } from '@/context/AppContext';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';

const promptForLab = `I'm planning a new experiment to test the effects of a new compound on cancer cells. I need to:
- Culture A549 cells in RPMI-1640 media.
- Prepare a 10mM stock solution of the compound in DMSO.
- Treat the cells with different concentrations (1, 5, 10 µM) for 24 hours.
- Perform an MTT assay to measure cell viability.

Can you outline the key phases and tasks for this experiment?`;


const aiGeneratedTasks = {
    title: "LB Agar Plates Preparation",
    milestones: [
        {
            title: "Preparation (50%)",
            tasks: [
                { text: "Weigh Tryptone, Yeast Extract, and NaCl." },
                { text: "Add distilled water and mix until dissolved." },
                { text: "Add agar and mix." },
            ],
            icon: FlaskConical,
        },
        {
            title: "Sterilization (25%)",
            tasks: [
                { text: "Autoclave the solution at 121°C for 20 minutes." },
                { text: "Cool the media to ~55°C." },
            ],
            icon: Beaker,
        },
        {
            title: "Plate Pouring (25%)",
            tasks: [
                { text: "Pour ~25ml of agar into each petri dish." },
                { text: "Let plates solidify at room temperature." },
                { text: "Store plates inverted at 4°C." },
            ],
            icon: TestTube,
        },
    ]
};

type Message = {
    from: 'ai' | 'user';
    text?: string;
    content?: React.ReactNode;
}


export function BottomNavbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [isClient, setIsClient] = React.useState(false);
    const { setTasks, xp } = useAppContext();
    const { toast } = useToast();
    const [messages, setMessages] = React.useState<Message[]>([]);
    const [inputValue, setInputValue] = React.useState('');
    const [showPrompt, setShowPrompt] = React.useState(true);
    const [sheetOpen, setSheetOpen] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState(false);

    React.useEffect(() => {
        setIsClient(true);
    }, []);

    const handleSendMessage = () => {
        if (inputValue.trim() === '' || isLoading) return;

        const newUserMessage: Message = { from: 'user', text: inputValue };
        setMessages(prev => [...prev, newUserMessage]);
        setInputValue('');
        setShowPrompt(false);
        setIsLoading(true);

        // Simulate AI response
        setTimeout(() => {
             const aiResponse: Message = {
                from: 'ai',
                content: (
                    <div>
                        <h4 className="font-bold mb-3">{aiGeneratedTasks.title}</h4>
                        <div className="space-y-4">
                            {aiGeneratedTasks.milestones.map((milestone, index) => (
                                <div key={index}>
                                    <div className="flex justify-between items-center mb-1">
                                        <p className="text-sm font-semibold">{milestone.title}</p>
                                    </div>
                                    <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground pl-2">
                                    {milestone.tasks.map((task, i) => <li key={i}>{task.text}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-2 mt-4">
                            <Button variant="outline" size="sm" onClick={handleAcceptTasks}>Accept</Button>
                            <Button variant="ghost" size="sm">Edit</Button>
                        </div>
                    </div>
                )
            };
            setIsLoading(false);
            setMessages(prev => [...prev, aiResponse]);
        }, 1500);
    }

    const handleAcceptTasks = () => {
        const newTasks: Task[] = aiGeneratedTasks.milestones.map((milestone, i) => ({
            id: `task-${Date.now()}-${i}`,
            title: milestone.title,
            xp: milestone.title.includes('50%') ? 50 : 25,
            completed: false,
            subTasks: milestone.tasks.map(t => ({ text: t.text, completed: false })),
            icon: milestone.icon
        }));

        setTasks(newTasks);
        toast({
            title: "Tasks Updated!",
            description: "New tasks have been added to your goals for today.",
        });
        setSheetOpen(false);
        router.push('/navigator');
    };

    const handlePastePrompt = () => {
        setInputValue(promptForLab);
        setShowPrompt(false);
    }

    const links = [
        { href: '/navigator', icon: Compass, label: 'Navigator' },
        { href: '/skills', icon: BrainCircuit, label: 'Skills' },
    ];

    if (!isClient) {
        return null;
    }

    return (
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 flex items-center justify-around z-50">
            {links.map(({ href, icon: Icon, label }) => (
                <Link
                    key={href}
                    href={href}
                    className={cn(
                        "flex flex-col items-center justify-center text-sm gap-1 transition-colors w-full h-full",
                        pathname === href ? "text-primary font-semibold" : "text-gray-500 hover:text-primary"
                    )}>
                        <Icon className="w-6 h-6" />
                        <span>{label}</span>
                </Link>
            ))}

            <div className="absolute top-[-28px] left-1/2 -translate-x-1/2">
                <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                    <SheetTrigger asChild>
                        <Button size="icon" className="rounded-full h-16 w-16 shadow-lg border-4 border-white">
                            <Sparkles className="h-10 w-10" />
                            <span className="sr-only">AI Assistant</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="bottom" className="h-[90dvh] flex flex-col rounded-t-2xl">
                        <SheetHeader className="text-center">
                            <SheetTitle>AI Assistant</SheetTitle>
                        </SheetHeader>
                        <ScrollArea className="flex-grow p-4">
                            <div className="space-y-6">
                                {messages.map((msg, index) => (
                                    <div key={index} className={cn("flex items-start gap-3", msg.from === 'user' ? "justify-end" : "justify-start")}>
                                        {msg.from === 'ai' && (
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={'/placeholder.svg?text=AI'} />
                                                <AvatarFallback>AI</AvatarFallback>
                                            </Avatar>
                                        )}
                                        <div className={cn("p-3 rounded-lg max-w-[75%]", msg.from === 'ai' ? "bg-secondary" : "bg-primary text-primary-foreground")}>
                                            {msg.text ? <p className="text-sm">{msg.text}</p> : msg.content}
                                        </div>
                                         {msg.from === 'user' && (
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={'/placeholder.svg?text=You'} />
                                                <AvatarFallback>You</AvatarFallback>
                                            </Avatar>
                                        )}
                                    </div>
                                ))}
                                {isLoading && (
                                     <div className="flex items-start gap-3 justify-start">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={'/placeholder.svg?text=AI'} />
                                            <AvatarFallback><Bot /></AvatarFallback>
                                        </Avatar>
                                        <div className="p-3 rounded-lg max-w-[75%] bg-secondary">
                                            <p className="text-sm text-muted-foreground animate-pulse">Thinking...</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                             {showPrompt && (
                                <Card className="mt-6 bg-gray-50">
                                    <CardContent className="p-4">
                                        <p className="text-sm text-muted-foreground mb-3">
                                            To get started, describe your task. Or, try this example for planning a cell culture experiment:
                                        </p>
                                        <Button variant="outline" className="w-full" onClick={handlePastePrompt}>
                                            Use Example: Plan Cell Experiment
                                        </Button>
                                    </CardContent>
                                </Card>
                            )}
                        </ScrollArea>
                        <div className="p-4 bg-background border-t">
                            <div className="relative">
                                <Input 
                                    placeholder="Type a message..." 
                                    className="pr-12 h-12" 
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                    disabled={isLoading}
                                />
                                <Button size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9" onClick={handleSendMessage} disabled={isLoading}>
                                    <Send className="h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </nav>
    );
}
