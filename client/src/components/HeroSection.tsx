import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Romantic_sunset_hero_background_84ad37e0.png";

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      
      <div className="absolute top-10 left-10 animate-float">
        <Heart className="w-8 h-8 text-primary fill-primary opacity-60" />
      </div>
      <div className="absolute top-32 right-20 animate-float" style={{ animationDelay: "1s" }}>
        <Heart className="w-6 h-6 text-primary fill-primary opacity-40" />
      </div>
      <div className="absolute bottom-40 left-20 animate-pulse-scale" style={{ animationDelay: "0.5s" }}>
        <Heart className="w-10 h-10 text-primary fill-primary opacity-50" />
      </div>
      <div className="absolute bottom-20 right-40 animate-float" style={{ animationDelay: "1.5s" }}>
        <Heart className="w-7 h-7 text-primary fill-primary opacity-45" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 
          className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg"
          data-testid="text-hero-title"
        >
          Happy Birthday Roshni!
        </h1>
        <p 
          className="font-serif text-xl md:text-2xl text-white/90 italic mb-8 drop-shadow-md"
          data-testid="text-hero-subtitle"
        >
          To the one who makes every moment magical
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            variant="default"
            className="rounded-full px-8 backdrop-blur-sm bg-primary/90 hover:bg-primary text-lg"
            onClick={() => scrollToSection("love-letter")}
            data-testid="button-read-letter"
          >
            Read My Letter
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 backdrop-blur-sm bg-white/10 hover:bg-white/20 text-white border-white/30 text-lg"
            onClick={() => scrollToSection("date-plans")}
            data-testid="button-choose-date"
          >
            Choose Our Date
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1.5 h-2 bg-white/50 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
