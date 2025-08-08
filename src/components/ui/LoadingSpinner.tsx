import { Loader2 } from "lucide-react";

interface LoadingSpinnerPage {
    isLoading: boolean;
    message: string;
};

export default function LoadingSpinner({ isLoading, message="Processing transaction..."}: LoadingSpinnerPage){
    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl rounded-2xl p-8 max-w-sm w-full mx-4 border border-gray-200/50 dark:border-gray-700/50">
                <div className="flex flex-col items-center space-y-4">
                {/* Animated Spinner */}
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-sm opacity-30 animate-pulse"></div>
                    <div className="relative bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full p-0.5">
                    <div className="bg-white dark:bg-gray-900 rounded-full p-4">
                        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                    </div>
                    </div>
                </div>

                {/* Loading Message */}
                <div className="text-center">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Transaction in Progress
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                    {message}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                    Please confirm the transaction in your wallet
                    </p>
                </div>

                {/* Animated Dots */}
                <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                </div>
            </div>
        </div>
    );
}