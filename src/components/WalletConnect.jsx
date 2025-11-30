import { Button } from "./ui/button";

export const WalletConnect = ({
  account,
  isConnected,
  onConnect,
  onDisconnect,
  onGetBalance,
  onGetYourBalance,
}) => {
  return (
    <div className="glass-card p-4 m-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
            <span className="text-xl">💎</span>
          </div>
          <div>
            <h2 className="font-bold text-lg">CrowdFund DApp</h2>
            {isConnected && (
              <p className="text-xs text-muted-foreground font-mono">
                {account?.slice(0, 6)}...{account?.slice(-4)}
              </p>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          {isConnected ? (
            <>
              <Button
                onClick={onGetBalance}
                variant="outline"
                size="sm"
                className="hover-lift"
              >
                Refresh Total
              </Button>
              <Button
                onClick={onGetYourBalance}
                variant="outline"
                size="sm"
                className="hover-lift"
              >
                Refresh Your Balance
              </Button>
              <Button
                onClick={onDisconnect}
                variant="destructive"
                size="sm"
                className="hover-lift"
              >
                Disconnect
              </Button>
            </>
          ) : (
            <Button
              onClick={onConnect}
              className="bg-gradient-to-r from-primary to-secondary hover-lift"
              size="sm"
            >
              Connect Wallet
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
