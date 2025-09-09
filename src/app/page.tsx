'use client'

import { useAccount } from "wagmi"
import HomeContent from "@/components/HomeContent"
import { useEffect, useState } from "react";

export default function Home(){
  const { isConnected } = useAccount();
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    // Render sama persis di server & client (placeholder)
    return null
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      {isConnected ? (
        <HomeContent />
      ) : (
        <div className="text-lg text-gray-600">
          Please Connect A Wallet...
        </div>
      )}
    </div>
  )
}