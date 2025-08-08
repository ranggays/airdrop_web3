import { ExternalLink, Users, Coins, CheckCircle } from "lucide-react";

interface TransactionDetailsProps {
    tokenAddress: string;
    recipients: string;
    amounts: string;
    total: number;
    chainId: number;
    hash?: string;
}

export default function TransactionDetails({
    tokenAddress,
    recipients,
    amounts,
    total,
    chainId,
    hash
}: TransactionDetailsProps){
    const recipientsList = recipients.split(/[,\n]+/).map(addr => addr.trim()).filter(addr => addr !== '');
    const amountsList = amounts.split(/[,\n]+/).map(amt => amt.trim()).filter(amt => amt !== '');

    const getExplorerUrl = (hash: string) => {
        const explorers: { [key: number]: string} = {
            1: "https://etherscan.io/tx/",
            137: "https://polygonscan.com/tx/",
            56: "https://bscscan.com/tx/",
            43114: "https://snowtrace.io/tx/",
        };
        return explorers[chainId] + hash;
    };

    if (!tokenAddress && !recipients && !amounts) return null;

    return (
        <div className="mt-8 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50">
      <div className="flex items-center space-x-2 mb-4">
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
          <Coins className="w-4 h-4 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Transaction Details
        </h3>
      </div>

      <div className="space-y-4">
        {/* Token Address */}
        {tokenAddress && (
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Token Address
            </label>
            <div className="flex items-center space-x-2">
              <code className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-mono text-gray-800 dark:text-gray-200 break-all">
                {tokenAddress}
              </code>
              <button
                onClick={() => navigator.clipboard.writeText(tokenAddress)}
                className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                title="Copy address"
              >
                <ExternalLink className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              </button>
            </div>
          </div>
        )}

        {/* Recipients Count */}
        {recipientsList.length > 0 && (
          <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                Recipients
              </span>
            </div>
            <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
              {recipientsList.length}
            </span>
          </div>
        )}

        {/* Total Amount */}
        {total > 0 && (
          <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <Coins className="w-4 h-4 text-green-600 dark:text-green-400" />
              <span className="text-sm font-medium text-green-800 dark:text-green-200">
                Total Amount
              </span>
            </div>
            <span className="text-sm font-bold text-green-600 dark:text-green-400">
              {total.toLocaleString()}
            </span>
          </div>
        )}

        {/* Recipients Preview */}
        {recipientsList.length > 0 && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Recipients & Amounts
            </label>
            <div className="max-h-40 overflow-y-auto space-y-1">
              {recipientsList.map((recipient, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <code className="text-xs font-mono text-gray-600 dark:text-gray-400 truncate flex-1">
                    {recipient}
                  </code>
                  <span className="text-xs font-medium text-gray-800 dark:text-gray-200 ml-2">
                    {amountsList[index] || '0'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Transaction Hash */}
        {hash && (
          <div className="flex items-center space-x-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
            <span className="text-sm font-medium text-green-800 dark:text-green-200">
              Transaction Successful
            </span>
            <a
              href={getExplorerUrl(hash)}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto text-sm text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 flex items-center space-x-1"
            >
              <span>View on Explorer</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}
      </div>
    </div>
    );
}