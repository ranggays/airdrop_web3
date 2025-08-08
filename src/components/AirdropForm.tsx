"use client";

import { useEffect, useMemo, useState } from "react";
import InputField from "@/components/ui/InputField";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import TransactionDetails from "@/components/ui/TransactionDetails";
import { chainsToTSender, tsenderAbi, erc20Abi } from "@/constants";
import { useChainId, useConfig, useAccount, useWriteContract } from "wagmi";
import { readContract, waitForTransactionReceipt } from "@wagmi/core";
import { calculateTotal } from "@/utils";

const STORAGE_KEYS = {
    TOKEN_ADDRESS: 'tsender_token_address',
    RECIPIENTS: 'tsender_recipients',
    AMOUNTS: 'tsender_amounts',
};

export default function Home(){
  const [tokenAddress, setTokenAddress] = useState<string>("");
  const [recipients, setRecepients] = useState<string>("");
  const [amounts, setAmounts] = useState<string>("");

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>("");
  const [completedTxHash, setCompletedTxHash] = useState<string>("");

  const chainId = useChainId();
  const config = useConfig();
  const account = useAccount();
  const total: number = useMemo(() => calculateTotal(amounts), [amounts]);
  const { data: hash, isPending, writeContractAsync } = useWriteContract();

  useEffect(() => {
    const savedTokenAddress = localStorage.getItem(STORAGE_KEYS.TOKEN_ADDRESS);
    const savedRecipients = localStorage.getItem(STORAGE_KEYS.RECIPIENTS);
    const savedAmounts = localStorage.getItem(STORAGE_KEYS.AMOUNTS);

    if (savedTokenAddress) setTokenAddress(savedTokenAddress);
    if (savedRecipients) setRecepients(savedRecipients);
    if (savedAmounts) setAmounts(savedAmounts);
  }, []);
  
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TOKEN_ADDRESS, tokenAddress);
  }, [tokenAddress]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RECIPIENTS, recipients);
  }, [recipients]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AMOUNTS, amounts);
  }, [amounts]);
  
  const getApprovedAmount = async (tSenderAddress: string | null): Promise<number> => {
    if (!tSenderAddress){
        alert("Please connect your wallet");
        return 0;
    } else {
        const response = await readContract(config,{
            abi: erc20Abi,
            address: tokenAddress as `0x${string}`,
            functionName: "allowance",
            args: [account.address, tSenderAddress as `0x${string}`],
        })
        return response as number;
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setCompletedTxHash("");

    try {
        const tsenderAddress = chainsToTSender[chainId]["tsender"];

        setLoadingMessage("Checking Token Allowance...")
        const approvedAmount = await getApprovedAmount(tsenderAddress);
        console.log(approvedAmount);

        if (approvedAmount < total){
            setLoadingMessage("Requesting Token Approval");
            const approvalHash = await writeContractAsync({
                abi: erc20Abi,
                address: tokenAddress as `0x${string}`,
                functionName: "approve",
                args: [tsenderAddress as `0x${string}`, BigInt(total)],
            });

            setLoadingMessage("Waiting For Approval Confirmation...");
            const approvalReceipt = await waitForTransactionReceipt(config, {
                hash: approvalHash
            });
            console.log("Aprroval receipt:", approvalReceipt);
        }

            setLoadingMessage("Sending Airdrop Transaction...");
            const airdropHash = await writeContractAsync({
                abi: tsenderAbi,
                address: tsenderAddress as `0x${string}`,
                functionName: "airdropERC20",
                args: [
                    tokenAddress,
                        // Comma or new line separated
                    recipients.split(/[,\n]+/).map(addr => addr.trim()).filter(addr => addr !== ''),
                    amounts.split(/[,\n]+/).map(amt => amt.trim()).filter(amt => amt !== ''),
                    BigInt(total),
                ],
            });

            setLoadingMessage("Waiting For Transaction Confirmation...");
            const airdropReceipt = await waitForTransactionReceipt(config, {
                hash: airdropHash
            });

            setCompletedTxHash(airdropHash);
            console.log("Airdrop Receipt:", airdropReceipt);

    } catch (error) {
        console.error("Transaction Failed", error);
        alert("Transaction Failed. Please Try Again");
    } finally {
        setIsLoading(false);
        setLoadingMessage("");
    }
  };

  const clearForm = () => {
    setTokenAddress("");
    setRecepients("");
    setAmounts("");
    setCompletedTxHash("");

    localStorage.removeItem(STORAGE_KEYS.TOKEN_ADDRESS);
    localStorage.removeItem(STORAGE_KEYS.RECIPIENTS);
    localStorage.removeItem(STORAGE_KEYS.AMOUNTS);
  }

  return (
        <>
      <LoadingSpinner isLoading={isLoading} message={loadingMessage}/>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
            {/* Form Section */}
            <div className="flex justify-center">
              <div className="w-full max-w-2xl space-y-6">
                <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-xl">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                        Token Airdrop
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Send tokens to multiple addresses in one transaction
                      </p>
                    </div>
                    <button
                      onClick={clearForm}
                      className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 bg-gray-100 dark:bg-gray-800 rounded-lg transition-colors duration-200"
                    >
                      Clear Form
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <InputField
                      label="Token Address"
                      placeholder="0x..."
                      value={tokenAddress}
                      onChange={e => setTokenAddress(e.target.value)}
                    />
                    
                    <InputField
                      label="Recipients Address"
                      placeholder="0x..., 0x... (comma or new line separated)"
                      value={recipients}
                      onChange={e => setRecepients(e.target.value)}
                      large
                    />
                    
                    <InputField
                      label="Amount"
                      placeholder="100,200,300... (comma or new line separated)"
                      value={amounts}
                      onChange={e => setAmounts(e.target.value)}
                      large
                    />

                    <button
                      type="submit"
                      disabled={isLoading || !tokenAddress || !recipients || !amounts}
                      className="w-full relative group disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {/* Gradient Background */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl blur-sm opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      {/* Button Content */}
                      <div className="relative bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl p-0.5">
                        <div className="bg-white dark:bg-gray-900 rounded-lg px-6 py-4">
                          <span className="font-semibold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                            {isLoading ? "Processing..." : "Send Airdrop"}
                          </span>
                        </div>
                      </div>
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Transaction Details Section */}
            <div className="flex justify-center">
              <div className="w-full max-w-2xl space-y-6">
                <TransactionDetails
                  tokenAddress={tokenAddress}
                  recipients={recipients}
                  amounts={amounts}
                  total={total}
                  chainId={chainId}
                  hash={completedTxHash}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}