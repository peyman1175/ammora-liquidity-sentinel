"use client";
import { useState } from "react";
import { simulateGraduationSafety } from "@/lib/ammora/engine";

export default function GraduationMonitor() {
  const [maxInput, setMaxInput] = useState<string>("100");
  const [fill, setFill] = useState<string>("98");

  const results = simulateGraduationSafety(
    BigInt(parseFloat(maxInput || "0") * 1e18),
    BigInt(parseFloat(fill || "0") * 1e18)
  );

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-2xl">
      <h3 className="text-xl font-bold text-blue-400 mb-2">Graduation Boundary Analyst</h3>
      <p className="text-xs text-gray-400 mb-6">Test bonding curves nearing ARL migration</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-xs text-gray-400 mb-2">Max Capacity ($tAMM)</label>
          <input type="number" value={maxInput} onChange={(e) => setMaxInput(e.target.value)} className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 text-sm text-white focus:border-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-xs text-gray-400 mb-2">Swap Fill ($tAMM)</label>
          <input type="number" value={fill} onChange={(e) => setFill(e.target.value)} className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 text-sm text-white focus:border-blue-500 outline-none" />
        </div>
      </div>
      <div className="bg-gray-950 p-4 rounded-lg border border-gray-850 space-y-4 text-sm">
        <div className="flex justify-between"><span className="text-gray-400">Status type:</span><span className="text-teal-400 font-bold">{results.fillType ? 'Graduation-Boundary' : 'Regular Trade'}</span></div>
        <div className="flex justify-between"><span className="text-gray-400">Migration:</span>{results.isReadyToMigrate ? <span className="text-emerald-400 font-bold animate-pulse">Ready for migrate()</span> : <span className="text-amber-500">Accumulating</span>}</div>
      </div>
    </div>
  );
}