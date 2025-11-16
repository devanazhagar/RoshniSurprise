import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Check } from "lucide-react";

interface DatePlanCardProps {
  title: string;
  description: string;
  date: string;
  image: string;
  isSelected: boolean;
  onSelect: () => void;
}

export default function DatePlanCard({ 
  title, 
  description, 
  date, 
  image, 
  isSelected,
  onSelect 
}: DatePlanCardProps) {
  return (
    <Card 
      className={`overflow-hidden transition-all duration-300 hover:shadow-lg ${
        isSelected ? "ring-2 ring-primary shadow-lg" : ""
      }`}
      data-testid={`card-date-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        {isSelected && (
          <div className="absolute top-4 right-4 bg-primary rounded-full p-2">
            <Check className="w-5 h-5 text-primary-foreground" />
          </div>
        )}
      </div>
      
      <CardHeader className="gap-2 space-y-0 pb-4">
        <h3 className="text-xl md:text-2xl font-bold text-foreground" data-testid={`text-date-title-${title.toLowerCase().replace(/\s+/g, "-")}`}>
          {title}
        </h3>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <Badge variant="secondary" className="text-xs" data-testid={`badge-date-${title.toLowerCase().replace(/\s+/g, "-")}`}>
            {date}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pb-4">
        <p className="text-muted-foreground leading-relaxed" data-testid={`text-date-description-${title.toLowerCase().replace(/\s+/g, "-")}`}>
          {description}
        </p>
      </CardContent>

      <CardFooter>
        <Button 
          className="w-full rounded-full"
          variant={isSelected ? "default" : "outline"}
          onClick={onSelect}
          data-testid={`button-select-date-${title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          {isSelected ? "Selected! 💕" : "Choose This Date"}
        </Button>
      </CardFooter>
    </Card>
  );
}
