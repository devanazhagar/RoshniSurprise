import { Heart, Gamepad2, Calendar, Sparkles, Camera, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-primary fill-primary" />
            <span className="font-serif text-xl font-bold text-foreground">For Roshni</span>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => scrollToSection("love-letter")}
              data-testid="nav-button-letter"
            >
              <Heart className="w-4 h-4 mr-2" />
              Letter
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => scrollToSection("gallery")}
              data-testid="nav-button-gallery"
            >
              <Camera className="w-4 h-4 mr-2" />
              Memories
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => scrollToSection("video")}
              data-testid="nav-button-video"
            >
              <Video className="w-4 h-4 mr-2" />
              Video
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => scrollToSection("games")}
              data-testid="nav-button-games"
            >
              <Gamepad2 className="w-4 h-4 mr-2" />
              Games
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => scrollToSection("date-plans")}
              data-testid="nav-button-dates"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Date Plans
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => scrollToSection("heart-balloons")}
              data-testid="nav-button-hearts"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Hearts
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
