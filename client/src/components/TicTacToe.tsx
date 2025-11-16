import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, X, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Player = "heart" | "x" | null;

export default function TicTacToe() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<"heart" | "x">("heart");
  const [winner, setWinner] = useState<Player>(null);
  const { toast } = useToast();

  const checkWinner = (squares: Player[]): Player => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];

    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      toast({
        title: gameWinner === "heart" ? "💕 Hearts Win!" : "❌ X Wins!",
        description: "Great game!",
      });
    } else if (newBoard.every(square => square !== null)) {
      toast({
        title: "It's a Draw!",
        description: "Nobody wins this time!",
      });
    }

    setCurrentPlayer(currentPlayer === "heart" ? "x" : "heart");
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("heart");
    setWinner(null);
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground mb-1" data-testid="text-tictactoe-title">Tic Tac Toe</h3>
          <p className="text-sm text-muted-foreground">
            Current: <span data-testid="text-tictactoe-player">{currentPlayer === "heart" ? "💕 Hearts" : "❌ X"}</span>
          </p>
        </div>
        <Button 
          size="icon" 
          variant="outline"
          onClick={resetGame}
          data-testid="button-reset-tictactoe"
        >
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
        {board.map((cell, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className="aspect-square rounded-md bg-secondary hover-elevate active-elevate-2 flex items-center justify-center text-3xl transition-all duration-200"
            data-testid={`button-tictactoe-cell-${index}`}
          >
            {cell === "heart" && <Heart className="w-10 h-10 text-primary fill-primary" />}
            {cell === "x" && <X className="w-10 h-10 text-destructive" />}
          </button>
        ))}
      </div>
    </Card>
  );
}
