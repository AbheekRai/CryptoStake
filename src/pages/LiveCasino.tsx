import { CasinoHeader } from "@/components/CasinoHeader";
import { CasinoFooter } from "@/components/CasinoFooter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Video, Users, Eye, Play, MessageCircle } from "lucide-react";
import { toast } from "sonner";

const LiveCasino = () => {
  const [selectedTable, setSelectedTable] = useState<string | null>(null);

  const liveTables = [
    {
      id: "1",
      game: "Blackjack",
      dealer: "Emma",
      players: 6,
      maxPlayers: 7,
      minBet: "$5",
      maxBet: "$500",
      viewers: 234,
      status: "active"
    },
    {
      id: "2", 
      game: "Roulette",
      dealer: "James",
      players: 12,
      maxPlayers: 15,
      minBet: "$1",
      maxBet: "$1000",
      viewers: 567,
      status: "active"
    },
    {
      id: "3",
      game: "Baccarat",
      dealer: "Sofia",
      players: 8,
      maxPlayers: 10,
      minBet: "$10",
      maxBet: "$2000",
      viewers: 189,
      status: "active"
    },
    {
      id: "4",
      game: "Poker",
      dealer: "Mike",
      players: 5,
      maxPlayers: 6,
      minBet: "$25",
      maxBet: "$500",
      viewers: 345,
      status: "starting"
    }
  ];

  const joinTable = (tableId: string, game: string) => {
    setSelectedTable(tableId);
    toast.success(`Joining live ${game} table...`);
  };

  return (
    <div className="min-h-screen bg-background">
      <CasinoHeader />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <section className="text-center mb-12">
            <div className="flex justify-center items-center gap-3 mb-4">
              <Video className="w-8 h-8 text-accent" />
              <h1 className="text-4xl font-bold">Live Casino</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Play with real dealers in HD quality. Experience the authentic casino atmosphere from home.
            </p>
          </section>

          {selectedTable ? (
            /* Live Game Interface */
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Button variant="surface" onClick={() => setSelectedTable(null)}>
                  ← Back to Tables
                </Button>
                <div className="flex items-center gap-4">
                  <Badge variant="destructive" className="bg-casino-red animate-pulse">
                    LIVE
                  </Badge>
                  <div className="flex items-center gap-2 text-sm">
                    <Eye className="w-4 h-4" />
                    <span>234 watching</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Video Stream */}
                <div className="lg:col-span-3">
                  <Card className="aspect-video bg-casino-dark border-2 border-primary/20">
                    <div className="relative w-full h-full rounded-lg overflow-hidden bg-gradient-to-br from-casino-dark to-casino-surface">
                      {/* Simulated video stream */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center space-y-4">
                          <Video className="w-16 h-16 mx-auto text-primary animate-pulse" />
                          <div>
                            <h3 className="text-2xl font-bold mb-2">Live Blackjack with Emma</h3>
                            <p className="text-muted-foreground">HD Stream - Real Dealer</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Overlay controls */}
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                        <div className="space-y-2">
                          <Badge className="bg-casino-surface/80 text-foreground">
                            Table 1 - Min: $5 | Max: $500
                          </Badge>
                          <div className="flex gap-2">
                            <Button variant="bet" size="sm">Bet $10</Button>
                            <Button variant="surface" size="sm">Bet $25</Button>
                            <Button variant="gold" size="sm">Bet $50</Button>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground">Balance</div>
                          <div className="text-lg font-bold text-casino-gold">$1,250.00</div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Chat & Game Info */}
                <div className="space-y-6">
                  <Card className="game-card">
                    <div className="space-y-4">
                      <h4 className="font-semibold flex items-center gap-2">
                        <MessageCircle className="w-4 h-4" />
                        Live Chat
                      </h4>
                      
                      <div className="space-y-2 h-32 overflow-y-auto text-sm">
                        <div className="text-xs text-muted-foreground">System: Welcome to Live Blackjack!</div>
                        <div><span className="text-primary font-semibold">Player123:</span> Great table! 🎉</div>
                        <div><span className="text-secondary font-semibold">LuckyAce:</span> Dealer is on fire today</div>
                        <div><span className="text-accent font-semibold">BetMaster:</span> Let's go big!</div>
                      </div>
                      
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="Type message..."
                          className="flex-1 px-3 py-2 bg-casino-surface rounded text-sm"
                        />
                        <Button variant="bet" size="sm">Send</Button>
                      </div>
                    </div>
                  </Card>

                  <Card className="game-card">
                    <div className="space-y-4">
                      <h4 className="font-semibold">Game Stats</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Hands Played:</span>
                          <span className="font-semibold">47</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Win Rate:</span>
                          <span className="font-semibold text-casino-gold">68%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Average Bet:</span>
                          <span className="font-semibold">$23.50</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Session P&L:</span>
                          <span className="font-semibold text-casino-gold">+$340.00</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          ) : (
            /* Tables List */
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Available Tables</h2>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>1,335 players online</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {liveTables.map((table) => (
                  <Card key={table.id} className="game-card">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold">{table.game}</h3>
                        <Badge className={table.status === 'active' ? 'bg-casino-green' : 'bg-casino-gold'}>
                          {table.status === 'active' ? 'LIVE' : 'Starting'}
                        </Badge>
                      </div>

                      <div className="aspect-video bg-casino-dark rounded-lg relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-casino-dark to-casino-surface flex items-center justify-center">
                          <Play className="w-12 h-12 text-primary opacity-50" />
                        </div>
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-casino-surface/80 text-foreground text-xs">
                            Dealer: {table.dealer}
                          </Badge>
                        </div>
                        <div className="absolute top-3 right-3 flex items-center gap-1 text-xs bg-casino-surface/80 px-2 py-1 rounded">
                          <Eye className="w-3 h-3" />
                          {table.viewers}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <div className="text-muted-foreground">Players</div>
                            <div className="font-semibold">{table.players}/{table.maxPlayers}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Bet Range</div>
                            <div className="font-semibold">{table.minBet} - {table.maxBet}</div>
                          </div>
                        </div>

                        <Button
                          variant="bet"
                          className="w-full"
                          size="lg"
                          onClick={() => joinTable(table.id, table.game)}
                          disabled={table.players >= table.maxPlayers}
                        >
                          {table.players >= table.maxPlayers ? 'Table Full' : 'Join Table'}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <CasinoFooter />
    </div>
  );
};

export default LiveCasino;