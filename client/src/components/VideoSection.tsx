import { Heart, Play } from "lucide-react";

export default function VideoSection() {
  return (
    <section id="video" className="py-16 md:py-20 px-6 bg-gradient-to-b from-accent/20 to-background">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <Heart className="w-12 h-12 text-primary fill-primary mx-auto mb-4 animate-pulse-scale" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-video-heading">
            Your Cuteness
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A special video just for you, capturing all the adorable moments that make you so special
          </p>
        </div>

        <div className="relative rounded-lg overflow-hidden shadow-2xl bg-card">
          <div className="relative aspect-video">
            <iframe
              src="https://www.youtube.com/embed/PiktiU7YztI"
              title="Her Cuteness"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
              data-testid="iframe-youtube-video"
            />
          </div>
        </div>

        <div className="text-center mt-8">
          <div className="inline-flex items-center gap-2 text-muted-foreground">
            <Play className="w-4 h-4 text-primary" />
            <p className="text-sm">Made with love, just for you</p>
            <Heart className="w-4 h-4 text-primary fill-primary" />
          </div>
        </div>
      </div>
    </section>
  );
}
