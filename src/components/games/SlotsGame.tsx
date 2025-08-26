import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const SYMBOLS = ['🍒', '🍋', '🍊', '🍇', '⭐', '💎', '🔔', '7️⃣'];
const PAYOUTS = {
  '🍒': 2, '🍋': 3, '🍊': 5, '🍇': 8, '⭐': 15, '💎': 50, '🔔': 100, '7️⃣': 777
};

export const SlotsGame = () => {
  const [balance, setBalance] = useState(1000);
  const [betAmount, setBetAmount] = useState(10);
  const [isSpinning, setIsSpinning] = useState(false);
  const [reels, setReels] = useState(['🍒', '🍋', '🍊']);
  const [gameHistory, setGameHistory] = useState<Array<{reels: string[], won: boolean, amount: number}>>([]);

  const spin = async () => {
    if (betAmount > balance || betAmount <= 0) {
      toast.error("Invalid bet amount!");
      return;
    }

    setIsSpinning(true);
    
    // Animate spinning
    const spinInterval = setInterval(() => {
      setReels(prev => prev.map(() => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]));
    }, 100);
    
    // Stop after 2 seconds
    setTimeout(() => {
      clearInterval(spinInterval);
      
      const finalReels = [
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
      ];
      
      setReels(finalReels);
      
      // Check for wins
      let winAmount = 0;
      let won = false;
      
      // Three of a kind
      if (finalReels[0] === finalReels[1] && finalReels[1] === finalReels[2]) {
        const symbol = finalReels[0] as keyof typeof PAYOUTS;
        winAmount = betAmount * PAYOUTS[symbol];
        won = true;
      }
      // Two of a kind (smaller payout)
      else if (finalReels[0] === finalReels[1] || finalReels[1] === finalReels[2] || finalReels[0] === finalReels[2]) {
        winAmount = betAmount * 0.5;
        won = true;
      }
      
      setBalance(prev => won ? prev + winAmount - betAmount : prev - betAmount);
      setGameHistory(prev => [{reels: finalReels, won, amount: won ? winAmount : -betAmount}, ...prev.slice(0, 9)]);
      
      setIsSpinning(false);
      
      if (won) {
        toast.success(`You won $${winAmount.toFixed(2)}!`);
      } else {
        toast.error(`You lost $${betAmount.toFixed(2)}`);
      }
    }, 2000);
  };

  return (
    <Card className="game-card">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold">Slot Machine</h3>
          <Badge variant="secondary" className="bg-casino-surface">
            Balance: ${balance.toFixed(2)}
          </Badge>
        </div>

        {/* Slot Reels */}
        <div className="bg-casino-dark p-6 rounded-xl border-2 border-secondary">
          <div className="grid grid-cols-3 gap-4">
            {reels.map((symbol, index) => (
              <div
                key={index}
                className={`bg-background text-6xl h-24 flex items-center justify-center rounded-lg border-2 border-border ${
                  isSpinning ? 'slot-reel' : ''
                }`}
              >
                {symbol}
              </div>
            ))}
          </div>
        </div>

        {/* Bet Controls */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Bet Amount</label>
            <Input
              type="number"
              value={betAmount}
              onChange={(e) => setBetAmount(Number(e.target.value))}
              min="1"
              max={balance}
              className="bg-casino-surface"
            />
          </div>
        </div>

        {/* Paytable */}
        <div className="bg-casino-surface p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Paytable (3 of a kind)</h4>
          <div className="grid grid-cols-4 gap-2 text-sm">
            {Object.entries(PAYOUTS).map(([symbol, multiplier]) => (
              <div key={symbol} className="flex items-center gap-1">
                <span className="text-lg">{symbol}</span>
                <span className="text-secondary">{multiplier}x</span>
              </div>
            ))}
          </div>
        </div>

        <Button 
          variant="gold" 
          size="xl" 
          className="w-full text-xl"
          onClick={spin}
          disabled={isSpinning || betAmount > balance}
        >
          {isSpinning ? "Spinning..." : `🎰 SPIN - $${betAmount}`}
        </Button>

        {/* Game History */}
        {gameHistory.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold">Recent Spins</h4>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {gameHistory.map((game, index) => (
                <div key={index} className="flex justify-between text-sm bg-casino-surface p-2 rounded">
                  <span>{game.reels.join(' ')}</span>
                  <span className={game.won ? 'text-casino-gold' : 'text-casino-red'}>
                    {game.won ? '+' : ''}{game.amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};