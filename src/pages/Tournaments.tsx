import { CasinoHeader } from "@/components/CasinoHeader";
import { CasinoFooter } from "@/components/CasinoFooter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { Trophy, Users, Clock, Star, Zap, Crown } from "lucide-react";
import { toast } from "sonner";

const Tournaments = () => {
  const [registeredTournaments, setRegisteredTournaments] = useState<string[]>([]);

  const tournaments = [
    {
      id: "1",
      name: "Weekly High Roller",
      game: "Dice",
      prize: "$50,000",
      players: "247/500",
      status: "Live",
      buyIn: "$100",
      timeLeft: "2h 15m",
      type: "premium"
    },
    {
      id: "2",
      name: "Slots Mania Championship", 
      game: "Slots",
      prize: "$25,000",
      players: "1,247/2,000",
      status: "Starting Soon",
      buyIn: "$25",
      timeLeft: "45m",
      type: "featured"
    },
    {
      id: "3",
      name: "Coin Flip Masters",
      game: "Coin Flip",
      prize: "$10,000",
      players: "89/200",
      status: "Open",
      buyIn: "$50",
      timeLeft: "6h 30m",
      type: "regular"
    },
    {
      id: "4",
      name: "Daily Freeroll",
      game: "Mixed Games",
      prize: "$1,000",
      players: "2,847/5,000",
      status: "Open",
      buyIn: "FREE",
      timeLeft: "12h 45m",
      type: "freeroll"
    }
  ];

  const leaderboard = [
    { rank: 1, player: "CryptoKing", points: 24750, prize: "$5,000" },
    { rank: 2, player: "BetMaster", points: 23100, prize: "$3,000" },
    { rank: 3, player: "LuckyAce", points: 21890, prize: "$2,000" },
    { rank: 4, player: "GambleGuru", points: 20450, prize: "$1,000" },
    { rank: 5, player: "RollTheD", points: 19800, prize: "$500" },
  ];

  const registerTournament = (tournamentId: string, tournamentName: string) => {
    if (registeredTournaments.includes(tournamentId)) {
      toast.error("Already registered for this tournament!");
      return;
    }

    setRegisteredTournaments(prev => [...prev, tournamentId]);
    toast.success(`Successfully registered for ${tournamentName}!`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Live": return "bg-casino-red";
      case "Starting Soon": return "bg-casino-gold";
      default: return "bg-casino-green";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "premium": return <Crown className="w-4 h-4" />;
      case "featured": return <Star className="w-4 h-4" />;
      case "freeroll": return <Zap className="w-4 h-4" />;
      default: return <Trophy className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <CasinoHeader />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <section className="text-center mb-12">
            <div className="flex justify-center items-center gap-3 mb-4">
              <Trophy className="w-8 h-8 text-secondary" />
              <h1 className="text-4xl font-bold">Tournaments</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Compete against players worldwide in exciting tournaments with massive prize pools
            </p>
          </section>

          <Tabs defaultValue="active" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 bg-casino-elevated">
              <TabsTrigger value="active" className="data-[state=active]:bg-primary">
                Active Tournaments
              </TabsTrigger>
              <TabsTrigger value="leaderboard" className="data-[state=active]:bg-primary">
                Leaderboard
              </TabsTrigger>
              <TabsTrigger value="history" className="data-[state=active]:bg-primary">
                My History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {tournaments.map((tournament) => (
                  <Card key={tournament.id} className="game-card">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            {getTypeIcon(tournament.type)}
                            <h3 className="text-xl font-bold">{tournament.name}</h3>
                          </div>
                          <p className="text-muted-foreground">{tournament.game}</p>
                        </div>
                        <Badge className={`${getStatusColor(tournament.status)} text-white`}>
                          {tournament.status}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="space-y-1">
                          <div className="text-muted-foreground">Prize Pool</div>
                          <div className="text-lg font-bold text-secondary">{tournament.prize}</div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-muted-foreground">Buy-in</div>
                          <div className="text-lg font-bold text-primary">{tournament.buyIn}</div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-muted-foreground">Players</div>
                          <div className="font-semibold">{tournament.players}</div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-muted-foreground">Time Left</div>
                          <div className="font-semibold flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {tournament.timeLeft}
                          </div>
                        </div>
                      </div>

                      <Button
                        variant={registeredTournaments.includes(tournament.id) ? "surface" : "bet"}
                        className="w-full"
                        size="lg"
                        onClick={() => registerTournament(tournament.id, tournament.name)}
                        disabled={registeredTournaments.includes(tournament.id)}
                      >
                        {registeredTournaments.includes(tournament.id) ? "Registered ✓" : "Register Now"}
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="leaderboard" className="space-y-6">
              <Card className="game-card">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <Crown className="w-6 h-6 text-secondary" />
                    <h3 className="text-2xl font-bold">Monthly Leaderboard</h3>
                  </div>

                  <div className="space-y-3">
                    {leaderboard.map((player) => (
                      <div
                        key={player.rank}
                        className={`flex items-center justify-between p-4 rounded-lg ${
                          player.rank <= 3 ? 'bg-gradient-to-r from-casino-surface to-casino-elevated' : 'bg-casino-surface'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                            player.rank === 1 ? 'bg-casino-gold text-black' :
                            player.rank === 2 ? 'bg-muted text-foreground' :
                            player.rank === 3 ? 'bg-casino-red text-white' :
                            'bg-casino-elevated text-muted-foreground'
                          }`}>
                            {player.rank}
                          </div>
                          <div>
                            <div className="font-semibold">{player.player}</div>
                            <div className="text-sm text-muted-foreground">{player.points.toLocaleString()} points</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-secondary">{player.prize}</div>
                          <div className="text-xs text-muted-foreground">Prize</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="text-center p-6 bg-casino-surface rounded-lg">
                    <Users className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                    <p className="text-muted-foreground mb-2">Your Rank: #247</p>
                    <p className="text-sm text-muted-foreground">Keep playing to climb the leaderboard!</p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              <Card className="game-card">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold">Tournament History</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-casino-surface rounded-lg">
                      <div>
                        <div className="font-semibold">Weekly High Roller #47</div>
                        <div className="text-sm text-muted-foreground">Completed 2 days ago</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-casino-gold">+$2,500</div>
                        <div className="text-xs text-muted-foreground">5th Place</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-casino-surface rounded-lg">
                      <div>
                        <div className="font-semibold">Slots Championship #12</div>
                        <div className="text-sm text-muted-foreground">Completed 1 week ago</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-casino-red">-$25</div>
                        <div className="text-xs text-muted-foreground">15th Place</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-casino-surface rounded-lg">
                      <div>
                        <div className="font-semibold">Daily Freeroll #89</div>
                        <div className="text-sm text-muted-foreground">Completed 2 weeks ago</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-casino-gold">+$100</div>
                        <div className="text-xs text-muted-foreground">3rd Place</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <CasinoFooter />
    </div>
  );
};

export default Tournaments;