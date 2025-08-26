import { CasinoHeader } from "@/components/CasinoHeader";
import { CasinoFooter } from "@/components/CasinoFooter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Play, Trophy, Clock, Users, TrendingUp } from "lucide-react";
import { toast } from "sonner";

const Sports = () => {
  const [betAmount, setBetAmount] = useState(10);
  const [selectedBets, setSelectedBets] = useState<Array<{id: string, team: string, odds: number, amount: number}>>([]);

  const sportsEvents = [
    {
      id: "1",
      sport: "Football",
      teams: "Manchester United vs Arsenal",
      time: "Today 15:30",
      odds: { home: 2.1, draw: 3.2, away: 2.8 },
      live: true
    },
    {
      id: "2", 
      sport: "Basketball",
      teams: "Lakers vs Warriors",
      time: "Today 18:00",
      odds: { home: 1.9, draw: null, away: 1.95 },
      live: false
    },
    {
      id: "3",
      sport: "Tennis",
      teams: "Djokovic vs Federer",
      time: "Tomorrow 14:00", 
      odds: { home: 1.7, draw: null, away: 2.2 },
      live: false
    },
    {
      id: "4",
      sport: "Football",
      teams: "Real Madrid vs Barcelona",
      time: "Tomorrow 20:45",
      odds: { home: 2.3, draw: 3.1, away: 2.9 },
      live: false
    }
  ];

  const placeBet = (eventId: string, betType: string, odds: number, teams: string) => {
    if (betAmount <= 0) {
      toast.error("Please enter a valid bet amount!");
      return;
    }

    const newBet = {
      id: `${eventId}-${betType}`,
      team: `${teams} (${betType})`,
      odds,
      amount: betAmount
    };

    setSelectedBets(prev => [...prev, newBet]);
    toast.success(`Bet placed: $${betAmount} on ${teams} (${betType}) @ ${odds}`);
  };

  const totalStake = selectedBets.reduce((sum, bet) => sum + bet.amount, 0);
  const potentialWin = selectedBets.reduce((sum, bet) => sum + (bet.amount * bet.odds), 0);

  return (
    <div className="min-h-screen bg-background">
      <CasinoHeader />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <section className="text-center mb-12">
            <div className="flex justify-center items-center gap-3 mb-4">
              <Play className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold">Sports Betting</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Bet on your favorite sports with competitive odds and live betting
            </p>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sports Events */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Live & Upcoming Events</h2>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>2,847 active bettors</span>
                </div>
              </div>

              <div className="space-y-4">
                {sportsEvents.map((event) => (
                  <Card key={event.id} className="game-card">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-lg font-semibold">{event.teams}</div>
                          {event.live && (
                            <Badge variant="destructive" className="bg-casino-red animate-pulse">
                              LIVE
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          {event.time}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        <Button
                          variant="surface"
                          className="flex flex-col p-4 h-auto"
                          onClick={() => placeBet(event.id, "Home", event.odds.home, event.teams)}
                        >
                          <span className="text-sm text-muted-foreground">Home</span>
                          <span className="text-lg font-bold text-primary">{event.odds.home}</span>
                        </Button>
                        
                        {event.odds.draw && (
                          <Button
                            variant="surface"
                            className="flex flex-col p-4 h-auto"
                            onClick={() => placeBet(event.id, "Draw", event.odds.draw, event.teams)}
                          >
                            <span className="text-sm text-muted-foreground">Draw</span>
                            <span className="text-lg font-bold text-primary">{event.odds.draw}</span>
                          </Button>
                        )}
                        
                        <Button
                          variant="surface"
                          className="flex flex-col p-4 h-auto"
                          onClick={() => placeBet(event.id, "Away", event.odds.away, event.teams)}
                        >
                          <span className="text-sm text-muted-foreground">Away</span>
                          <span className="text-lg font-bold text-primary">{event.odds.away}</span>
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Bet Slip */}
            <div className="space-y-6">
              <Card className="game-card sticky top-24">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-secondary" />
                    Bet Slip
                  </h3>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Bet Amount</label>
                    <Input
                      type="number"
                      value={betAmount}
                      onChange={(e) => setBetAmount(Number(e.target.value))}
                      min="1"
                      className="bg-casino-surface"
                    />
                  </div>

                  {selectedBets.length > 0 ? (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold">Selected Bets</h4>
                        {selectedBets.map((bet, index) => (
                          <div key={index} className="bg-casino-surface p-3 rounded-lg">
                            <div className="flex justify-between items-start text-sm">
                              <span className="text-muted-foreground">{bet.team}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0 text-casino-red hover:text-casino-red"
                                onClick={() => setSelectedBets(prev => prev.filter((_, i) => i !== index))}
                              >
                                ×
                              </Button>
                            </div>
                            <div className="flex justify-between text-sm mt-1">
                              <span>${bet.amount}</span>
                              <span className="text-primary">@ {bet.odds}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-border pt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Total Stake:</span>
                          <span>${totalStake.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-semibold">
                          <span>Potential Win:</span>
                          <span className="text-casino-gold">${potentialWin.toFixed(2)}</span>
                        </div>
                      </div>

                      <Button variant="bet" className="w-full" size="lg">
                        Place Bets
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Select odds to add bets</p>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <CasinoFooter />
    </div>
  );
};

export default Sports;