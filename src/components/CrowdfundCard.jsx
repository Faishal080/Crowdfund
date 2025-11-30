import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export const CrowdfundCard = ({
  totalBalance,
  yourBalance,
  isConnected,
  onDonate,
  onWithdraw,
}) => {
  const [donateAmount, setDonateAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleDonate = async () => {
    if (!donateAmount || parseFloat(donateAmount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    setIsLoading(true);
    try {
      await onDonate(donateAmount);
      setDonateAmount("");
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleWithdraw = async () => {
    setIsLoading(true);
    try {
      await onWithdraw();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-card p-8 max-w-2xl w-full space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground uppercase tracking-wider">
            Total Pool Balance
          </p>
          <p className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {totalBalance} ETH
          </p>
        </div>
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground uppercase tracking-wider">
            Your Contribution
          </p>
          <p className="text-3xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
            {yourBalance} ETH
          </p>
        </div>
      </div>

      {isConnected ? (
        <div className="space-y-4 pt-4 border-t border-border">
          <div className="space-y-2">
            <label className="text-sm font-medium">Donate Amount (ETH)</label>
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="0.0"
                value={donateAmount}
                onChange={(e) => setDonateAmount(e.target.value)}
                step="0.01"
                min="0"
                className="flex-1"
                disabled={isLoading}
              />
              <Button
                onClick={handleDonate}
                disabled={isLoading}
                className="bg-gradient-to-r from-primary to-secondary hover-lift"
              >
                {isLoading ? "Processing..." : "Donate"}
              </Button>
            </div>
          </div>

          {parseFloat(yourBalance) > 0 && (
            <Button
              onClick={handleWithdraw}
              disabled={isLoading}
              variant="outline"
              className="w-full hover-lift"
            >
              {isLoading ? "Processing..." : "Withdraw All Your Funds"}
            </Button>
          )}
        </div>
      ) : (
        <div className="text-center py-8 space-y-2">
          <p className="text-muted-foreground">
            Connect your wallet to start donating
          </p>
        </div>
      )}
    </div>
  );
};
