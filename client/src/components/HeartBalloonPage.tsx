import { useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  rotation: number;
}

export default function HeartBalloonPage() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [clickCount, setClickCount] = useState(0);

  const spawnHearts = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const heartsToSpawn = Math.min(5 + Math.floor(clickCount / 5), 15);
    const newHearts: FloatingHeart[] = [];

    for (let i = 0; i < heartsToSpawn; i++) {
      newHearts.push({
        id: Date.now() + i,
        x: x + (Math.random() - 0.5) * 100,
        y: y + (Math.random() - 0.5) * 50,
        size: 20 + Math.random() * 40,
        delay: Math.random() * 0.5,
        rotation: Math.random() * 360,
      });
    }

    setHearts([...hearts, ...newHearts]);
    setClickCount(clickCount + 1);

    setTimeout(() => {
      setHearts(prev => prev.filter(h => !newHearts.find(nh => nh.id === h.id)));
    }, 4000);
  };

  return (
    <section id="heart-balloons" className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-primary/5 flex items-center justify-center overflow-hidden relative px-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute animate-heart-float"
            style={{
              left: heart.x,
              top: heart.y,
              animationDelay: `${heart.delay}s`,
            }}
          >
            <Heart
              className="text-primary fill-primary"
              style={{
                width: heart.size,
                height: heart.size,
                transform: `rotate(${heart.rotation}deg)`,
              }}
            />
          </div>
        ))}
      </div>

      <div className="text-center z-10 relative">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-hearts-heading">
          Overflow Your Heart
        </h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
          Click the button to fill the screen with hearts! The more you click, the more love appears! 💕
        </p>
        
        <Button
          size="lg"
          className="rounded-full px-12 py-6 text-xl relative overflow-visible"
          onClick={spawnHearts}
          data-testid="button-spawn-hearts"
        >
          <Heart className="w-6 h-6 mr-2 fill-current" />
          Click Me! ({clickCount})
        </Button>

        <p className="text-sm text-muted-foreground mt-6" data-testid="text-hearts-count">
          Hearts spawned: {hearts.length}
        </p>
      </div>
    </section>
  );
}
