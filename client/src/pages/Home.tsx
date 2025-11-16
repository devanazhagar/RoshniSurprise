import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import LoveLetterSection from "@/components/LoveLetterSection";
import GamesSection from "@/components/GamesSection";
import DatePlansSection from "@/components/DatePlansSection";
import HeartBalloonPage from "@/components/HeartBalloonPage";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <LoveLetterSection />
        <GamesSection />
        <DatePlansSection />
        <HeartBalloonPage />
      </main>
    </div>
  );
}
