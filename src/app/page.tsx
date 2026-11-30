"use client";
import { useEffect, useState } from "react";
import { dataClient } from "@/lib/ammora/engine";
import ALMMStrategyDesigner from "@/components/ALMMStrategyDesigner";
import GraduationMonitor from "@/components/GraduationMonitor";

export default function Home() {
  const [launches, setLaunches] = useState<any[]>([]);

  useEffect(() => {
    async function loadData() {
      try {
        const response = await dataClient.getLaunches({ chainId: 91342n });
        setLaunches(response.launches || []);
      } catch (err) {}
    }
    loadData();
  }, []);

  return (
    <main className="min-h-screen bg-black text-gray-100 p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="border-b border-gray-900 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <span className="bg-teal-950 text-teal-400 border border-teal-800 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest">GIWA Sepolia Sandbox</span>
            <h1 className="text-4xl font-extrabold mt-4 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-blue-500 to-indigo-500">AMMORA LIQUIDITY SENTINEL</h1>
            <p className="text-sm text-gray-500 mt-2">Engineering environment for custom ALMM strategies & pool lifecycles</p>
          </div>
          <a 
            href="https://x.com/slytherin_salaz" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gray-900/80 border border-gray-800 hover:border-blue-500 hover:bg-gray-800 transition-all px-4 py-2 rounded-lg text-sm text-gray-300"
          >
            <span className="text-white font-bold tracking-wide">𝕏</span> 
            <span className="border-l border-gray-700 pl-2">Built by <span className="text-blue-400 font-mono">@slytherin_salaz</span></span>
          </a>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <ALMMStrategyDesigner />
            <GraduationMonitor />
          </div>
          <div className="bg-gray-950 border border-gray-900 rounded-xl p-6 h-fit space-y-6">
            <h3 className="text-lg font-bold text-white">Live Onchain Markets</h3>
            <div className="space-y-4">
              {launches.map((launch, idx) => (
                <div key={idx} className="p-4 bg-gray-900/40 border border-gray-900 rounded-lg flex justify-between items-center">
                  <div>
                    <span className="font-bold text-sm text-white">{launch.tokenSymbol || "tAMM"}</span>
                    <p className="text-[10px] text-gray-500 mt-1 font-mono truncate w-32">{launch.tokenAddress}</p>
                  </div>
                  <span className="text-[10px] text-blue-400 bg-blue-950 border border-blue-900 px-2 py-0.5 rounded">Graduated</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}