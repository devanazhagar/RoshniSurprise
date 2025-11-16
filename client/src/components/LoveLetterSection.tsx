import { Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function LoveLetterSection() {
  return (
    <section id="love-letter" className="py-16 md:py-20 px-6 bg-gradient-to-b from-background to-accent/20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <Heart className="w-12 h-12 text-primary fill-primary mx-auto mb-4 animate-pulse-scale" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid="text-letter-heading">
            A Letter From My Heart
          </h2>
        </div>

        <Card className="p-6 md:p-8 backdrop-blur-sm bg-card/80">
          <div className="prose prose-lg max-w-none" data-testid="text-love-letter">
            <p className="text-foreground leading-relaxed mb-4">
              Dear Roshni,
            </p>
            <p className="text-foreground leading-relaxed mb-4">
              Happy Birthday to the most amazing person in my life! Every moment with you feels like a beautiful dream that I never want to wake up from. Your smile lights up my darkest days, and your laughter is the sweetest melody I've ever heard.
            </p>
            <p className="text-foreground leading-relaxed mb-4">
              From the way you understand me without words to how you make every ordinary day feel extraordinary, you've shown me what it means to truly love and be loved. You're not just my girlfriend – you're my best friend, my adventure buddy, and the person I want to share everything with.
            </p>
            <p className="text-foreground leading-relaxed mb-4">
              I've created this little website just for you because you deserve something as special and unique as you are. I hope it brings a smile to your face and reminds you of how much you mean to me.
            </p>
            <p className="text-foreground leading-relaxed">
              Here's to celebrating you today and always. I love you more than words can express.
            </p>
            <p className="text-foreground leading-relaxed mt-6 italic">
              Forever yours,<br />
              Your loving boyfriend ❤️
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
