import { Gamepad2, Heart } from "lucide-react";
import MemoryGame from "./MemoryGame";
import TicTacToe from "./TicTacToe";
import LoveTrivia from "./LoveTrivia";

export default function GamesSection() {
  return (
    <section id="games" className="py-16 md:py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Gamepad2 className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-games-heading">
            Let's Play Together
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            I made these fun games just for you. Take a break and enjoy!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <MemoryGame />
          <TicTacToe />
          <LoveTrivia />
        </div>
      </div>
    </section>
  );
}
