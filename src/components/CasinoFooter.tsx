import { Button } from "@/components/ui/button";
import { Dice1, Twitter, Github, MessageCircle } from "lucide-react";

export const CasinoFooter = () => {
  return (
    <footer className="bg-casino-dark border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Dice1 className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                CryptoStake
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              The world's finest crypto casino with provably fair games and instant payouts.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Github className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MessageCircle className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Games */}
          <div className="space-y-4">
            <h4 className="font-semibold">Games</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Dice</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Coin Flip</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Slots</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Blackjack</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Roulette</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="font-semibold">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Live Chat</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Responsible Gaming</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="font-semibold">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Licenses</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Fairness</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Compliance</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <div className="text-sm text-muted-foreground space-y-2">
            <p>© 2024 CryptoStake. All rights reserved.</p>
            <p className="text-xs">
              This is a demo casino site for educational purposes only. No real money gambling is involved.
              Always gamble responsibly and within your means.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};