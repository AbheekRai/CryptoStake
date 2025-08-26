import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6 } from "lucide-react";
import { toast } from "sonner";

const diceIcons = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6];

export const DiceGame = () => {
  const [balance, setBalance] = useState(1000);
  const [betAmount, setBetAmount] = useState(10);
  const [prediction, setPrediction] = useState(50);
  const [isRolling, setIsRolling] = useState(false);
  const [lastRoll, setLastRoll] = useState<number | null>(null);
  const [gameHistory, setGameHistory] = useState<Array<{roll: number, won: boolean, amount: number}>>([]);

  const rollDice = async () => {
    if (betAmount > balance || betAmount <= 0) {
      toast.error("Invalid bet amount!");
      return;
    }

    setIsRolling(true);
    
    // Simulate rolling animation
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const roll = Math.floor(Math.random() * 100) + 1;
    const won = roll < prediction;
    const multiplier = 99 / prediction;
    const winAmount = won ? betAmount * multiplier : 0;
    
    setLastRoll(roll);
    setBalance(prev => won ? prev + winAmount - betAmount : prev - betAmount);
    setGameHistory(prev => [{roll, won, amount: won ? winAmount : -betAmount}, ...prev.slice(0, 9)]);
    
    setIsRolling(false);
    
    if (won) {
      toast.success(`You won $${winAmount.toFixed(2)}!`);
    } else {
      toast.error(`You lost $${betAmount.toFixed(2)}`);
    }
  };

  const DiceIcon = lastRoll ? diceIcons[Math.floor((lastRoll - 1) / 16.67)] : Dice1;
  const winChance = ((prediction - 1) / 99 * 100).toFixed(1);
  const multiplier = (99 / prediction).toFixed(2);

  return (
    <Card className="game-card">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold">Dice</h3>
          <Badge variant="secondary" className="bg-casino-surface">
            Balance: ${balance.toFixed(2)}
          </Badge>
        </div>

        {/* Dice Display */}
        <div className="flex justify-center">
          <div className={`text-8xl text-primary ${isRolling ? 'dice-roll' : ''} ${lastRoll && lastRoll < prediction ? 'win-pulse text-casino-gold' : ''}`}>
            <DiceIcon />
          </div>
        </div>

        {/* Game Result */}
        {lastRoll && (
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold">
              {lastRoll}
            </div>
            <div className={`text-lg font-semibold ${lastRoll < prediction ? 'text-casino-gold' : 'text-casino-red'}`}>
              {lastRoll < prediction ? 'WIN!' : 'LOSE!'}
            </div>
          </div>
        )}

        {/* Bet Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <div className="space-y-2">
            <label className="text-sm font-medium">Roll Under</label>
            <Input
              type="number"
              value={prediction}
              onChange={(e) => setPrediction(Math.max(2, Math.min(99, Number(e.target.value))))}
              min="2"
              max="99"
              className="bg-casino-surface"
            />
          </div>
        </div>

        {/* Game Stats */}
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-casino-surface p-3 rounded-lg">
            <div className="text-sm text-muted-foreground">Win Chance</div>
            <div className="text-lg font-bold text-primary">{winChance}%</div>
          </div>
          <div className="bg-casino-surface p-3 rounded-lg">
            <div className="text-sm text-muted-foreground">Multiplier</div>
            <div className="text-lg font-bold text-secondary">{multiplier}x</div>
          </div>
        </div>

        <Button 
          variant="bet" 
          size="xl" 
          className="w-full text-xl"
          onClick={rollDice}
          disabled={isRolling || betAmount > balance}
        >
          {isRolling ? "Rolling..." : `Roll Dice - $${betAmount}`}
        </Button>

        {/* Game History */}
        {gameHistory.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold">Recent Rolls</h4>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {gameHistory.map((game, index) => (
                <div key={index} className="flex justify-between text-sm bg-casino-surface p-2 rounded">
                  <span>Roll: {game.roll}</span>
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