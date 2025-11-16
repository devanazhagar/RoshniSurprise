import { useState } from "react";
import { Heart } from "lucide-react";
import DatePlanCard from "./DatePlanCard";
import movieImage from "@assets/generated_images/Movie_date_night_setup_d8c96af7.png";
import dinnerImage from "@assets/generated_images/Romantic_rooftop_dinner_setting_9b2a3005.png";
import boatingImage from "@assets/generated_images/Muttukaadu_boating_coastal_scene_42815fec.png";

const datePlans = [
  {
    id: 1,
    title: "Movie Date",
    description: "All your favorite snacks, a blanket fort, and a full day of movies. My phone will be OFF.",
    date: "Coming Saturday",
    image: movieImage,
  },
  {
    id: 2,
    title: "Romantic Rooftop Dinner",
    description: "Get dressed up! I'm taking you to that one restaurant you've always wanted to try.",
    date: "Coming Saturday",
    image: dinnerImage,
  },
  {
    id: 3,
    title: "Muttukaadu Boating",
    description: "Pack a small bag. We're driving to the coast for a whole day of exploring.",
    date: "Coming Saturday",
    image: boatingImage,
  },
];

export default function DatePlansSection() {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  return (
    <section id="date-plans" className="py-16 md:py-20 px-6 bg-gradient-to-b from-accent/20 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Heart className="w-12 h-12 text-primary fill-primary mx-auto mb-4 animate-pulse-scale" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-date-plans-heading">
            Choose Our Perfect Date
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            I've planned three special dates just for us. Pick the one that sounds most exciting to you!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {datePlans.map((plan) => (
            <DatePlanCard
              key={plan.id}
              title={plan.title}
              description={plan.description}
              date={plan.date}
              image={plan.image}
              isSelected={selectedPlan === plan.id}
              onSelect={() => setSelectedPlan(selectedPlan === plan.id ? null : plan.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
