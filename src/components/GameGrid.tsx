import { DiceGame } from "./games/DiceGame";
import { CoinFlipGame } from "./games/CoinFlipGame";
import { SlotsGame } from "./games/SlotsGame";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dice1, Coins, Cherry } from "lucide-react";

export const GameGrid = () => {
  return (
    <section id="casino-games" className="py-12 bg-casino-surface/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Play <span className="text-primary">Demo Games</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience our provably fair games with demo credits. All games are fully functional!
          </p>
        </div>

        <Tabs defaultValue="dice" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-casino-elevated">
            <TabsTrigger value="dice" className="flex items-center gap-2 data-[state=active]:bg-primary">
              <Dice1 className="w-4 h-4" />
              Dice
            </TabsTrigger>
            <TabsTrigger value="coinflip" className="flex items-center gap-2 data-[state=active]:bg-primary">
              <Coins className="w-4 h-4" />
              Coin Flip
            </TabsTrigger>
            <TabsTrigger value="slots" className="flex items-center gap-2 data-[state=active]:bg-primary">
              <Cherry className="w-4 h-4" />
              Slots
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="dice" className="space-y-6">
            <div className="max-w-2xl mx-auto">
              <DiceGame />
            </div>
          </TabsContent>
          
          <TabsContent value="coinflip" className="space-y-6">
            <div className="max-w-2xl mx-auto">
              <CoinFlipGame />
            </div>
          </TabsContent>
          
          <TabsContent value="slots" className="space-y-6">
            <div className="max-w-2xl mx-auto">
              <SlotsGame />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};