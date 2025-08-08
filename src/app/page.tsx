import { useAccount } from "wagmi"
import HomeContent from "@/components/HomeContent"

export default function Home(){
  const { isConnected } = useAccount();

  return (
    <>
      {isConnected ? (
        <div>
          <HomeContent />
        </div>
      ) : (
        <div>
          Please Connect A Wallet...
        </div>
      ) }
    </>
  )
}