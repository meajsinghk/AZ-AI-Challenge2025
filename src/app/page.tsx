
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Calendar, Compass } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex justify-center items-center min-h-full">
      <div className="w-full max-w-4xl p-4">
        <header className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
                <Compass className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold">Executive Skills Coach</h1>
            </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="w-full">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Calendar /> Agenda</CardTitle>
                    <CardDescription>Your tasks and schedule.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Start your day by viewing your tasks and planning your schedule.</p>
                </CardContent>
                <CardFooter>
                    <Link href="/navigator" className="w-full">
                        <Button className="w-full">View Agenda</Button>
                    </Link>
                </CardFooter>
            </Card>

            <Card className="w-full">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BrainCircuit /> Skills</CardTitle>
                    <CardDescription>Learn and practice executive skills.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Start your learning journey to master executive functions for your professional life.</p>
                </CardContent>
                <CardFooter>
                    <Link href="/skills" className="w-full">
                        <Button className="w-full">
                            Start learning
                        </Button>
                    </Link>
                </CardFooter>
            </Card>
        </div>
      </div>
    </div>
  );
}
