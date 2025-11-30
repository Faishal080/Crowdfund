import { WalletConnect } from "./src/components/WalletConnect";
import { CrowdfundCard } from "./src/components/CrowdfundCard";
import { ParticleBackground } from "./src/components/ParticleBackground";
import { useWeb3 } from "./src/hooks/useWeb3";

const Crowdfund = () => {
  const {
    account,
    totalBalance,
    yourBalance,
    connectWallet,
    disconnectWallet,
    getTotalBalance,
    getYourBalance,
    donateFunds,
    withdrawAll,
  } = useWeb3();

  const isConnected = !!account;

  return (
    <div className="min-h-screen relative">
      <ParticleBackground />
      
      <div className="relative z-10">
        {/* Navigation */}
        <div className="sticky top-0 z-20 backdrop-blur-sm">
          <WalletConnect
            account={account}
            isConnected={isConnected}
            onConnect={connectWallet}
            onDisconnect={disconnectWallet}
            onGetBalance={getTotalBalance}
            onGetYourBalance={getYourBalance}
          />
        </div>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-12">
          <div className="flex flex-col items-center justify-center space-y-8">
            {/* Header */}
            <div className="text-center space-y-4 mb-8">
              <h1 className="text-5xl md:text-6xl font-bold">
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-shimmer bg-[length:200%_auto]">
                  Decentralized CrowdFunding
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Support projects you believe in with transparent, blockchain-powered donations
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>Connected to Ethereum Network</span>
              </div>
            </div>

            {/* Main Card */}
            <CrowdfundCard
              totalBalance={totalBalance}
              yourBalance={yourBalance}
              isConnected={isConnected}
              onDonate={donateFunds}
              onWithdraw={withdrawAll}
            />

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 w-full max-w-6xl mt-16">
              <div className="glass-card p-6 text-center space-y-3 hover-lift group">
                <div className="w-12 h-12 mx-auto bg-primary/20 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform group-hover:rotate-12">
                  <span className="text-2xl">🔒</span>
                </div>
                <h3 className="font-semibold text-lg">Secure Smart Contract</h3>
                <p className="text-sm text-muted-foreground">
                  Your funds are protected by Ethereum blockchain technology
                </p>
              </div>
              
              <div className="glass-card p-6 text-center space-y-3 hover-lift group" style={{ animationDelay: "0.1s" }}>
                <div className="w-12 h-12 mx-auto bg-secondary/20 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform group-hover:rotate-12">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="font-semibold text-lg">Instant Transactions</h3>
                <p className="text-sm text-muted-foreground">
                  Transactions process in real-time on the Ethereum network
                </p>
              </div>
              
              <div className="glass-card p-6 text-center space-y-3 hover-lift group" style={{ animationDelay: "0.2s" }}>
                <div className="w-12 h-12 mx-auto bg-accent/20 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform group-hover:rotate-12">
                  <span className="text-2xl">🌍</span>
                </div>
                <h3 className="font-semibold text-lg">Global Access</h3>
                <p className="text-sm text-muted-foreground">
                  Accessible from anywhere in the world with MetaMask
                </p>
              </div>
            </div>

            {/* Contract Info */}
            {isConnected && (
              <div className="glass-card p-6 max-w-2xl w-full mt-8 space-y-3">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Contract Information
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Contract Address:</span>
                    <code className="text-primary font-mono text-xs">
                      0x5D6A...13C1
                    </code>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Network:</span>
                    <span className="text-foreground">Ethereum Mainnet</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Your Address:</span>
                    <code className="text-secondary font-mono text-xs">
                      {account?.slice(0, 6)}...{account?.slice(-4)}
                    </code>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center py-8 text-muted-foreground text-sm">
          <p>Built with 💎 on the Ethereum blockchain</p>
        </footer>
      </div>
    </div>
  );
};

export default Crowdfund;
