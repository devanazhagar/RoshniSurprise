import { useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  rotation: number;
  drift: number;
  opacity: number;
}

export default function HeartBalloonPage() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [clickCount, setClickCount] = useState(0);

  const spawnHearts = () => {
    const heartsToSpawn = Math.min(8 + Math.floor(clickCount / 3), 20);
    const newHearts: FloatingHeart[] = [];

    for (let i = 0; i < heartsToSpawn; i++) {
      newHearts.push({
        id: Date.now() + Math.random() * 10000,
        x: Math.random() * window.innerWidth,
        y: window.innerHeight + 50,
        size: 24 + Math.random() * 48,
        duration: 3 + Math.random() * 3,
        rotation: Math.random() * 360,
        drift: (Math.random() - 0.5) * 200,
        opacity: 0.6 + Math.random() * 0.4,
      });
    }

    setHearts([...hearts, ...newHearts]);
    setClickCount(clickCount + 1);

    setTimeout(() => {
      setHearts(prev => prev.filter(h => !newHearts.find(nh => nh.id === h.id)));
    }, 6000);
  };

  return (
    <section id="heart-balloons" className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-primary/5 flex items-center justify-center overflow-hidden relative px-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute transition-transform"
            style={{
              left: heart.x,
              bottom: -50,
              animation: `floatUp ${heart.duration}s ease-out forwards`,
              opacity: heart.opacity,
              ['--drift' as any]: `${heart.drift}px`,
            }}
          >
            <Heart
              className="text-primary fill-primary"
              style={{
                width: heart.size,
                height: heart.size,
                transform: `rotate(${heart.rotation}deg)`,
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
              }}
            />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) translateX(0) scale(0.3);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          100% {
            transform: translateY(-${window.innerHeight + 100}px) translateX(var(--drift, 0px)) scale(1);
            opacity: 0;
          }
        }
      `}</style>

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
