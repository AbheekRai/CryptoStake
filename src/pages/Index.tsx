import { CasinoHeader } from "@/components/CasinoHeader";
import { CasinoHero } from "@/components/CasinoHero";
import { GameGrid } from "@/components/GameGrid";
import { CasinoStats } from "@/components/CasinoStats";
import { CasinoFooter } from "@/components/CasinoFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <CasinoHeader />
      <main>
        <CasinoHero />
        <GameGrid />
        <CasinoStats />
      </main>
      <CasinoFooter />
    </div>
  );
};

export default Index;
