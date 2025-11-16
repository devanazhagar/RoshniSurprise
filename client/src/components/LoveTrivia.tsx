import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const questions = [
  {
    question: "What makes our relationship special?",
    options: ["Everything about it", "Your amazing smile", "How we understand each other", "All of the above"],
    correct: 3,
  },
  {
    question: "What's the best part of being with you?",
    options: ["Your laugh", "Your kindness", "Every moment together", "All of the above"],
    correct: 3,
  },
  {
    question: "How much do I love you?",
    options: ["A lot", "More than yesterday", "To the moon and back", "Infinity times infinity"],
    correct: 3,
  },
];

export default function LoveTrivia() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const { toast } = useToast();

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    const isCorrect = index === questions[currentQuestion].correct;

    if (isCorrect) {
      setScore(score + 1);
      toast({
        title: "💕 Correct!",
        description: "You know me so well!",
      });
    } else {
      toast({
        title: "Almost!",
        description: "But actually, all answers about you are correct! 💕",
        variant: "destructive",
      });
    }

    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground mb-1" data-testid="text-trivia-title">Love Trivia</h3>
          <p className="text-sm text-muted-foreground">
            Score: <span data-testid="text-trivia-score">{score}/{questions.length}</span>
          </p>
        </div>
        <Button 
          size="icon" 
          variant="outline"
          onClick={resetQuiz}
          data-testid="button-reset-trivia"
        >
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>

      {!showResult ? (
        <div className="space-y-4">
          <p className="text-lg font-semibold text-foreground mb-4" data-testid="text-trivia-question">
            {questions[currentQuestion].question}
          </p>
          <div className="space-y-2">
            {questions[currentQuestion].options.map((option, index) => (
              <Button
                key={index}
                variant={selectedAnswer === index ? "default" : "outline"}
                className="w-full justify-start text-left h-auto py-3"
                onClick={() => handleAnswer(index)}
                disabled={selectedAnswer !== null}
                data-testid={`button-trivia-option-${index}`}
              >
                {option}
              </Button>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-6">
          <p className="text-2xl font-bold text-primary mb-2" data-testid="text-trivia-final-score">
            You scored {score}/{questions.length}!
          </p>
          <p className="text-muted-foreground">
            {score === questions.length ? "Perfect! You know all the right answers! 💕" : "Every moment with you is the right answer! ❤️"}
          </p>
        </div>
      )}
    </Card>
  );
}
