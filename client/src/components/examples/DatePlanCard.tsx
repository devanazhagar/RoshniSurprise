import { useState } from "react";
import DatePlanCard from "../DatePlanCard";
import movieImage from "@assets/generated_images/Movie_date_night_setup_d8c96af7.png";

export default function DatePlanCardExample() {
  const [isSelected, setIsSelected] = useState(false);

  return (
    <div className="p-6 max-w-sm">
      <DatePlanCard
        title="Movie Date"
        description="All your favorite snacks, a blanket fort, and a full day of movies. My phone will be OFF."
        date="Coming Saturday"
        image={movieImage}
        isSelected={isSelected}
        onSelect={() => setIsSelected(!isSelected)}
      />
    </div>
  );
}
