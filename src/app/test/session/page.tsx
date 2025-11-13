
"use client";

import * as React from "react";
import { useState } from "react";
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { GameHeader } from "@/components/GameHeader";

const questions = [
  {
    question: "You have a great idea during a team meeting while someone is speaking. What's the best approach?",
    options: [
      { text: "Interrupt to share your idea immediately." },
      { text: "Jot down the idea and wait for a pause to share." },
      { text: "Hold the thought until it's your turn." },
    ],
    correctAnswer: "Jot down the idea and wait for a pause to share.",
    explanation: "Writing down your idea helps you remember it without interrupting, which shows respect and keeps the meeting flowing smoothly. It's a key strategy for managing impulsivity."
  },
  {
    question: "You realize you've lost track of a long discussion. What should you do?",
    options: [
      { text: "Pretend you are still following along." },
      { text: "Discreetly ask a coworker to summarize for you." },
      { text: "Politely say, 'Can we quickly recap the last point?'" },
    ],
    correctAnswer: "Politely say, 'Can we quickly recap the last point?'",
    explanation: "It's professional to ask for clarification. This shows you are engaged and value the discussion, preventing misunderstandings from incomplete information."
  }
];

export default function DiscussionQuizPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const router = useRouter();

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setIsCorrect(null);
    } else {
      router.push('/skills?quiz_completed=true');
    }
  };

  const checkAnswer = (selectedValue: string) => {
    if (isAnswered) return;
    setSelectedAnswer(selectedValue);
    const isAnswerCorrect = selectedValue === questions[currentQuestionIndex].correctAnswer;
    setIsCorrect(isAnswerCorrect);
    setIsAnswered(true);
  };
  
  const currentQuestion = questions[currentQuestionIndex];

  const getButtonClass = (optionText: string) => {
    if (!isAnswered) {
      return "bg-background text-foreground border-border";
    }
    const isCorrectAnswer = optionText === currentQuestion.correctAnswer;
    const isSelected = optionText === selectedAnswer;

    if (isCorrectAnswer) {
      return "bg-green-200 border-green-400 text-green-800";
    }
    if (isSelected) {
      return "bg-red-200 border-red-400 text-red-800";
    }
    return "bg-background text-foreground border-border opacity-60";
  };


  return (
    <div className="relative">
      <GameHeader />
      <div className="w-full max-w-2xl mx-auto pt-20 px-4">
        <Card className="w-full max-w-lg mx-auto">
          <CardHeader className="p-4">
            <CardTitle className="text-xl">Discussion Skills Quiz</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="mb-4">
              <p className="font-semibold text-sm mb-3">{currentQuestion.question}</p>
              <div className="space-y-2">
                {currentQuestion.options.map((option, index) => (
                  <Button 
                    key={index} 
                    onClick={() => checkAnswer(option.text)}
                    disabled={isAnswered}
                    variant="outline"
                    className={cn(
                      "w-full h-auto justify-start text-left p-3 text-sm whitespace-normal",
                      getButtonClass(option.text)
                    )}
                  >
                    {option.text}
                  </Button>
                ))}
              </div>
            </div>
            {isAnswered && (
              <div className={`mt-4 p-3 rounded-md flex items-start gap-2 ${isCorrect ? 'bg-green-100 border-green-400' : 'bg-red-100 border-red-400'} border`}>
                  {isCorrect ? <CheckCircle className="text-green-600 h-4 w-4 mt-0.5 flex-shrink-0" /> : <XCircle className="text-red-600 h-4 w-4 mt-0.5 flex-shrink-0" />}
                <div>
                  <h3 className={`font-bold text-sm ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                    {isCorrect ? 'Correct!' : 'Not quite.'}
                  </h3>
                  <p className={`text-sm ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                      {currentQuestion.explanation}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="p-4">
              <Button onClick={handleNext} disabled={!isAnswered} className="w-full">
                {currentQuestionIndex < questions.length - 1 ? "Next Question" : "Finish"}
              </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
