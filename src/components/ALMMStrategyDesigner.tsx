"use client";
import { useState, useEffect } from "react";
import { calculateBinDistribution, BinStrategy } from "@/lib/ammora/engine";

export default function ALMMStrategyDesigner() {
  const [strategy, setStrategy] = useState<BinStrategy>({
    lowerBinId: -10,
    upperBinId: 10,
    shape: 'peak',
    totalBase: 1000000000000000000000n, 
    totalQuote: 5000000000000000000000n,
  });

  const [bins, setBins] = useState<any[]>([]);

  useEffect(() => {
    setBins(calculateBinDistribution(strategy));
  }, [strategy]);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-2xl">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-teal-400">ALMM Strategy Architect</h3>
          <p className="text-xs text-gray-400 mt-1">Simulate capital efficiency & bin mapping</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div>
          <label className="block text-xs text-gray-400 mb-2">Lower Bin ID</label>
          <input type="number" value={strategy.lowerBinId} onChange={(e) => setStrategy({...strategy, lowerBinId: parseInt(e.target.value) || 0})} className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 text-sm text-white focus:border-teal-500 outline-none" />
        </div>
        <div>
          <label className="block text-xs text-gray-400 mb-2">Upper Bin ID</label>
          <input type="number" value={strategy.upperBinId} onChange={(e) => setStrategy({...strategy, upperBinId: parseInt(e.target.value) || 0})} className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 text-sm text-white focus:border-teal-500 outline-none" />
        </div>
        <div>
          <label className="block text-xs text-gray-400 mb-2">Distribution Curve</label>
          <select value={strategy.shape} onChange={(e: any) => setStrategy({...strategy, shape: e.target.value})} className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 text-sm text-white focus:border-teal-500 outline-none">
            <option value="uniform">Uniform (Flat)</option>
            <option value="peak">Peak (Concentrated)</option>
            <option value="exponential">Exponential</option>
          </select>
        </div>
      </div>
      <div className="h-40 flex items-end justify-between bg-gray-950 border border-gray-850 rounded-lg p-4 mb-6">
        {bins.map((bin, idx) => (
          <div key={idx} className="flex-1 flex flex-col items-center group h-full justify-end px-0.5">
            <div style={{ height: `${bin.weight * 100}%` }} className={`w-full rounded-t-sm transition-all duration-300 ${strategy.shape === 'peak' ? 'bg-gradient-to-t from-teal-600 to-cyan-400' : 'bg-gradient-to-t from-blue-600 to-purple-400'}`}></div>
          </div>
        ))}
      </div>
    </div>
  );
}