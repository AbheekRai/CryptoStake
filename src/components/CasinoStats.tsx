import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, Zap, Shield } from "lucide-react";

export const CasinoStats = () => {
  const stats = [
    {
      icon: Users,
      label: "Active Players",
      value: "47,892",
      change: "+12.5%",
      color: "text-primary"
    },
    {
      icon: TrendingUp,
      label: "Total Wagered",
      value: "$2.4M",
      change: "Today",
      color: "text-secondary"
    },
    {
      icon: Zap,
      label: "Games Played",
      value: "1.2M",
      change: "+8.3%",
      color: "text-accent"
    },
    {
      icon: Shield,
      label: "RTP Rate",
      value: "99.1%",
      change: "Verified",
      color: "text-casino-gold"
    }
  ];

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Live Casino Stats</h2>
          <p className="text-muted-foreground">Real-time statistics from our gaming platform</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="game-card text-center">
                <div className="space-y-4">
                  <div className={`inline-flex p-3 rounded-full bg-casino-surface ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground mb-2">{stat.label}</div>
                    <Badge variant="secondary" className="bg-casino-surface text-xs">
                      {stat.change}
                    </Badge>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};