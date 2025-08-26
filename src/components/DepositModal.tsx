import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CreditCard, Wallet, Bitcoin, DollarSign, Zap } from "lucide-react";
import { toast } from "sonner";

export const DepositModal = () => {
  const [depositAmount, setDepositAmount] = useState(50);
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    {
      id: "card",
      name: "Credit/Debit Card",
      icon: CreditCard,
      bonus: "0% fee",
      instant: true
    },
    {
      id: "crypto",
      name: "Cryptocurrency",
      icon: Bitcoin,
      bonus: "5% bonus",
      instant: true
    },
    {
      id: "ewallet",
      name: "E-Wallet",
      icon: Wallet,
      bonus: "2% bonus",
      instant: true
    }
  ];

  const quickAmounts = [25, 50, 100, 250, 500, 1000];

  const processDeposit = async () => {
    if (depositAmount < 10) {
      toast.error("Minimum deposit amount is $10");
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // For now, just show success message
    // In real implementation, this would integrate with Stripe or other payment processor
    toast.success(`Deposit of $${depositAmount} processed successfully!`);
    setIsProcessing(false);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="bet" size="sm">
          <DollarSign className="w-4 h-4 mr-1" />
          Deposit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-casino-surface border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-primary" />
            Add Funds
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Quick Amount Selection */}
          <div className="space-y-3">
            <label className="text-sm font-medium">Quick Select</label>
            <div className="grid grid-cols-3 gap-2">
              {quickAmounts.map((amount) => (
                <Button
                  key={amount}
                  variant={depositAmount === amount ? "bet" : "surface"}
                  size="sm"
                  onClick={() => setDepositAmount(amount)}
                >
                  ${amount}
                </Button>
              ))}
            </div>
          </div>

          {/* Custom Amount */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Custom Amount</label>
            <Input
              type="number"
              value={depositAmount}
              onChange={(e) => setDepositAmount(Number(e.target.value))}
              min="10"
              max="10000"
              className="bg-casino-elevated"
              placeholder="Enter amount"
            />
            <p className="text-xs text-muted-foreground">Minimum: $10 • Maximum: $10,000</p>
          </div>

          {/* Payment Methods */}
          <div className="space-y-3">
            <label className="text-sm font-medium">Payment Method</label>
            <div className="space-y-2">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <Card
                    key={method.id}
                    className={`p-3 cursor-pointer transition-all ${
                      selectedMethod === method.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedMethod(method.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-primary" />
                        <div>
                          <div className="font-medium">{method.name}</div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            {method.instant && (
                              <Badge variant="secondary" className="bg-casino-green/20 text-casino-green text-xs">
                                <Zap className="w-3 h-3 mr-1" />
                                Instant
                              </Badge>
                            )}
                            <span className="text-casino-gold">{method.bonus}</span>
                          </div>
                        </div>
                      </div>
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        selectedMethod === method.id
                          ? 'border-primary bg-primary'
                          : 'border-muted-foreground'
                      }`} />
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Bonus Info */}
          {selectedMethod !== "card" && (
            <div className="bg-casino-elevated p-3 rounded-lg">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">You'll receive:</span>
                <span className="font-bold text-casino-gold">
                  ${(depositAmount * (selectedMethod === "crypto" ? 1.05 : 1.02)).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          {/* Process Button */}
          <Button
            variant="bet"
            size="lg"
            className="w-full"
            onClick={processDeposit}
            disabled={isProcessing || depositAmount < 10}
          >
            {isProcessing ? (
              "Processing..."
            ) : (
              `Deposit $${depositAmount}`
            )}
          </Button>

          {/* Security Note */}
          <div className="text-center text-xs text-muted-foreground">
            🔒 Your payment information is encrypted and secure
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};