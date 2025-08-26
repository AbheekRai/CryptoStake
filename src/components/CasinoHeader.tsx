import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dice1, Trophy, Wallet, User, Menu } from "lucide-react";
import { DepositModal } from "./DepositModal";

export const CasinoHeader = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Dice1 className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            CryptoStake
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="/" className="text-foreground hover:text-primary transition-colors">
            Casino
          </a>
          <a href="/sports" className="text-foreground hover:text-primary transition-colors">
            Sports
          </a>
          <a href="/live" className="text-foreground hover:text-primary transition-colors">
            Live Casino
          </a>
          <a href="/tournaments" className="text-foreground hover:text-primary transition-colors">
            Tournaments
          </a>
        </nav>

        {/* User Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <Badge variant="secondary" className="bg-casino-surface text-casino-gold">
              <Wallet className="w-3 h-3 mr-1" />
              $12,450.67
            </Badge>
          </div>
          
          <DepositModal />
          
          <Button variant="surface" size="icon" onClick={() => window.location.href = '/profile'}>
            <User className="w-4 h-4" />
          </Button>
          
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};