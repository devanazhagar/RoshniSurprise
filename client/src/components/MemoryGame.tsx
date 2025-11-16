import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Sparkles, Star, Flower2, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const icons = [Heart, Sparkles, Star, Flower2, Heart, Sparkles, Star, Flower2];

interface CardType {
  id: number;
  icon: typeof Heart;
  isFlipped: boolean;
  isMatched: boolean;
}

export default function MemoryGame() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const shuffled = [...icons]
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({
        id: index,
        icon,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffled);
    setFlippedCards([]);
    setMoves(0);
  };

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2 || cards[id].isFlipped || cards[id].isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      const [first, second] = newFlipped;

      if (cards[first].icon === cards[second].icon) {
        setTimeout(() => {
          const matched = [...cards];
          matched[first].isMatched = true;
          matched[second].isMatched = true;
          setCards(matched);
          setFlippedCards([]);

          if (matched.every(card => card.isMatched)) {
            toast({
              title: "🎉 You Won!",
              description: `Completed in ${moves + 1} moves!`,
            });
          }
        }, 500);
      } else {
        setTimeout(() => {
          const reset = [...cards];
          reset[first].isFlipped = false;
          reset[second].isFlipped = false;
          setCards(reset);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground mb-1" data-testid="text-memory-game-title">Memory Game</h3>
          <p className="text-sm text-muted-foreground">Moves: <span data-testid="text-memory-moves">{moves}</span></p>
        </div>
        <Button 
          size="icon" 
          variant="outline"
          onClick={initializeGame}
          data-testid="button-reset-memory-game"
        >
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {cards.map((card) => {
          const IconComponent = card.icon;
          return (
            <button
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className={`aspect-square rounded-md transition-all duration-300 flex items-center justify-center ${
                card.isFlipped || card.isMatched
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary hover-elevate active-elevate-2"
              }`}
              data-testid={`button-memory-card-${card.id}`}
            >
              {(card.isFlipped || card.isMatched) && (
                <IconComponent className="w-8 h-8" />
              )}
            </button>
          );
        })}
      </div>
    </Card>
  );
}
