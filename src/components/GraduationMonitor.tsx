"use client";
import { useState, useEffect } from "react";
import { graduationChecker } from "@/lib/ammora/engine";

export default function GraduationMonitor() {
  const [maxCap, setMaxCap] = useState("100");
  const [fill, setFill] = useState("98");
  const [status, setStatus] = useState<any>(null);

  useEffect(() => {
    // جلوگیری از کرش کردن در صورت خالی بودن فیلدها
    if (maxCap === "" || fill === "") {
       setStatus({
           isReady: false,
           progress: 0,
           statusType: "Waiting for valid input",
           action: "..."
       });
       return;
    }

    try {
      // تبدیل امن رشته به عدد با جلوگیری از NaN
      const maxNumber = Number(maxCap);
      const fillNumber = Number(fill);

      if (isNaN(maxNumber) || isNaN(fillNumber) || maxNumber === 0) {
         setStatus({
           isReady: false,
           progress: 0,
           statusType: "Invalid parameters",
           action: "Check inputs"
         });
         return;
      }

      // استفاده از موتور محاسباتی آمورا با مقادیر BigInt
      const maxBigInt = BigInt(Math.floor(maxNumber * 1e18));
      const fillBigInt = BigInt(Math.floor(fillNumber * 1e18));
      
      const result = graduationChecker.calculateBondingMaturity(fillBigInt, maxBigInt);
      setStatus(result);
    } catch (err) {
       setStatus({
           isReady: false,
           progress: 0,
           statusType: "Calculation Error",
           action: "Check inputs"
       });
    }
  }, [maxCap, fill]);

  return (
    <div className="bg-gray-950 border border-gray-900 rounded-xl p-6 h-fit">
      <h3 className="text-xl font-bold text-blue-400 mb-2">Graduation Boundary Analyst</h3>
      <p className="text-xs text-gray-500 mb-6">Test bonding curves nearing ARL migration</p>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div>
          <label className="text-[10px] uppercase tracking-wider text-gray-500 block mb-2">Max Capacity ($tAMM)</label>
          <input 
            type="number" 
            value={maxCap}
            onChange={(e) => setMaxCap(e.target.value)}
            className="w-full bg-gray-900 border border-gray-800 rounded p-2 text-white font-mono text-sm focus:border-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-wider text-gray-500 block mb-2">Swap Fill ($tAMM)</label>
          <input 
            type="number" 
            value={fill}
            onChange={(e) => setFill(e.target.value)}
            className="w-full bg-gray-900 border border-gray-800 rounded p-2 text-white font-mono text-sm focus:border-blue-500 outline-none"
          />
        </div>
      </div>

      <div className="border border-gray-800 rounded-lg p-4 space-y-4">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-400">Status type:</span>
          <span className={`font-bold ${status?.isReady ? 'text-teal-400' : 'text-yellow-400'}`}>
            {status?.statusType || "..."}
          </span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-400">Migration:</span>
          <span className={`font-mono ${status?.isReady ? 'text-teal-400' : 'text-gray-500'}`}>
            {status?.action || "..."}
          </span>
        </div>
      </div>
    </div>
  );
}