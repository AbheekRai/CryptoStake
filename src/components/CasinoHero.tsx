import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, Award } from "lucide-react";
import heroImage from "@/assets/casino-hero.jpg";

export const CasinoHero = () => {
  return (
    <section className="relative pt-20 pb-12 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Premium casino gaming experience"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
      </div>

      <div className="relative container mx-auto px-4">
        <div className="max-w-4xl">
          {/* Stats */}
          <div className="flex flex-wrap gap-6 mb-8">
            <div className="flex items-center gap-2 text-sm">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">47,892 players online</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-secondary" />
              <span className="text-muted-foreground">$2.4M paid out today</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Award className="w-4 h-4 text-accent" />
              <span className="text-muted-foreground">99.1% RTP</span>
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 mb-4">
              🎰 Welcome Bonus: 200% up to $5,000
            </Badge>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              The World's
              <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Finest Casino
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Experience the thrill of premium gaming with provably fair games, 
              instant payouts, and the largest crypto casino community.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                variant="bet" 
                size="xl" 
                className="text-lg"
                onClick={() => window.location.href = '#casino-games'}
              >
                Start Playing Now
              </Button>
              <Button 
                variant="neon" 
                size="xl" 
                className="text-lg"
                onClick={() => window.location.href = '/live'}
              >
                Live Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};