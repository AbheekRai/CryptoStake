import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Coins } from "lucide-react";
import { toast } from "sonner";

export const CoinFlipGame = () => {
  const [balance, setBalance] = useState(1000);
  const [betAmount, setBetAmount] = useState(10);
  const [selectedSide, setSelectedSide] = useState<'heads' | 'tails'>('heads');
  const [isFlipping, setIsFlipping] = useState(false);
  const [lastResult, setLastResult] = useState<'heads' | 'tails' | null>(null);
  const [gameHistory, setGameHistory] = useState<Array<{result: 'heads' | 'tails', won: boolean, amount: number}>>([]);

  const flipCoin = async () => {
    if (betAmount > balance || betAmount <= 0) {
      toast.error("Invalid bet amount!");
      return;
    }

    setIsFlipping(true);
    
    // Simulate flipping animation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const result = Math.random() < 0.5 ? 'heads' : 'tails';
    const won = result === selectedSide;
    const winAmount = won ? betAmount * 2 : 0;
    
    setLastResult(result);
    setBalance(prev => won ? prev + winAmount - betAmount : prev - betAmount);
    setGameHistory(prev => [{result, won, amount: won ? winAmount : -betAmount}, ...prev.slice(0, 9)]);
    
    setIsFlipping(false);
    
    if (won) {
      toast.success(`You won $${winAmount.toFixed(2)}! It was ${result}!`);
    } else {
      toast.error(`You lost $${betAmount.toFixed(2)}. It was ${result}.`);
    }
  };

  return (
    <Card className="game-card">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold">Coin Flip</h3>
          <Badge variant="secondary" className="bg-casino-surface">
            Balance: ${balance.toFixed(2)}
          </Badge>
        </div>

        {/* Coin Display */}
        <div className="flex justify-center">
          <div className={`relative w-32 h-32 ${isFlipping ? 'coin-flip' : ''}`}>
            <div className="w-full h-full rounded-full bg-gradient-to-br from-secondary to-secondary/70 shadow-lg flex items-center justify-center">
              <Coins className="w-16 h-16 text-background" />
            </div>
            {lastResult && !isFlipping && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-sm font-bold ${lastResult === selectedSide ? 'text-casino-gold win-pulse' : 'text-casino-red'}`}>
                  {lastResult.toUpperCase()}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Game Result */}
        {lastResult && !isFlipping && (
          <div className="text-center space-y-2">
            <div className="text-2xl font-bold">
              {lastResult === 'heads' ? '🪙 HEADS' : '🪙 TAILS'}
            </div>
            <div className={`text-lg font-semibold ${lastResult === selectedSide ? 'text-casino-gold' : 'text-casino-red'}`}>
              {lastResult === selectedSide ? 'YOU WON!' : 'YOU LOST!'}
            </div>
          </div>
        )}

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

          {/* Side Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Choose Side</label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={selectedSide === 'heads' ? 'bet' : 'surface'}
                onClick={() => setSelectedSide('heads')}
                className="h-12"
              >
                🪙 HEADS
              </Button>
              <Button
                variant={selectedSide === 'tails' ? 'bet' : 'surface'}
                onClick={() => setSelectedSide('tails')}
                className="h-12"
              >
                🪙 TAILS
              </Button>
            </div>
          </div>
        </div>

        {/* Game Stats */}
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-casino-surface p-3 rounded-lg">
            <div className="text-sm text-muted-foreground">Win Chance</div>
            <div className="text-lg font-bold text-primary">50%</div>
          </div>
          <div className="bg-casino-surface p-3 rounded-lg">
            <div className="text-sm text-muted-foreground">Multiplier</div>
            <div className="text-lg font-bold text-secondary">2.00x</div>
          </div>
        </div>

        <Button 
          variant="bet" 
          size="xl" 
          className="w-full text-xl"
          onClick={flipCoin}
          disabled={isFlipping || betAmount > balance}
        >
          {isFlipping ? "Flipping..." : `Flip Coin - $${betAmount}`}
        </Button>

        {/* Game History */}
        {gameHistory.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold">Recent Flips</h4>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {gameHistory.map((game, index) => (
                <div key={index} className="flex justify-between text-sm bg-casino-surface p-2 rounded">
                  <span>{game.result === 'heads' ? '🪙 H' : '🪙 T'}</span>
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