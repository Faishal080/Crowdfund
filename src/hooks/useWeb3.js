import { useState, useEffect } from "react";
import { ethers } from "ethers";

export const useWeb3 = () => {
  const [account, setAccount] = useState(null);
  const [totalBalance, setTotalBalance] = useState("0");
  const [yourBalance, setYourBalance] = useState("0");
  const [contract, setContract] = useState(null);

  const CONTRACT_ADDRESS = "0x5D6A...13C1"; // Replace with your actual contract address
  const CONTRACT_ABI = [
    "function getTotalBalance() public view returns (uint256)",
    "function getYourBalance() public view returns (uint256)",
    "function donate() public payable",
    "function withdrawAll() public"
  ];

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("Please install MetaMask!");
        return;
      }

      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      
      setAccount(accounts[0]);

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contractInstance = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        signer
      );
      
      setContract(contractInstance);
    } catch (error) {
      console.error("Error connecting wallet:", error);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setContract(null);
    setTotalBalance("0");
    setYourBalance("0");
  };

  const getTotalBalance = async () => {
    if (!contract) return;
    try {
      const balance = await contract.getTotalBalance();
      setTotalBalance(ethers.formatEther(balance));
    } catch (error) {
      console.error("Error getting total balance:", error);
    }
  };

  const getYourBalance = async () => {
    if (!contract) return;
    try {
      const balance = await contract.getYourBalance();
      setYourBalance(ethers.formatEther(balance));
    } catch (error) {
      console.error("Error getting your balance:", error);
    }
  };

  const donateFunds = async (amount) => {
    if (!contract) return;
    try {
      const tx = await contract.donate({
        value: ethers.parseEther(amount.toString()),
      });
      await tx.wait();
      await getTotalBalance();
      await getYourBalance();
    } catch (error) {
      console.error("Error donating funds:", error);
    }
  };

  const withdrawAll = async () => {
    if (!contract) return;
    try {
      const tx = await contract.withdrawAll();
      await tx.wait();
      await getTotalBalance();
      await getYourBalance();
    } catch (error) {
      console.error("Error withdrawing funds:", error);
    }
  };

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
        } else {
          disconnectWallet();
        }
      });
    }
  }, []);

  return {
    account,
    totalBalance,
    yourBalance,
    connectWallet,
    disconnectWallet,
    getTotalBalance,
    getYourBalance,
    donateFunds,
    withdrawAll,
  };
};
