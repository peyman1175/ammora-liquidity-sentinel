"use client";
import { useState, useEffect } from "react";
import { graduationChecker } from "@/lib/ammora/engine";

export default function GraduationMonitor() {
  const [maxCap, setMaxCap] = useState("100");
  const [fill, setFill] = useState("98");
  const [status, setStatus] = useState({
    isReady: true,
    statusType: "Graduation-Boundary",
    action: "Ready for migrate()",
  });

  useEffect(() => {
    const maxNum = parseFloat(maxCap);
    const fillNum = parseFloat(fill);

    if (!maxCap || !fill || isNaN(maxNum) || isNaN(fillNum) || maxNum <= 0 || fillNum < 0) {
      setStatus({
        isReady: false,
        statusType: "Waiting for valid positive numbers",
        action: "Enter values > 0",
      });
      return;
    }

    try {
      // محدود کردن رقم اعشار برای جلوگیری از خطای BigInt
      const safeMax = BigInt(Math.round(Math.min(maxNum, 1e12) * 1e6)) * 1000000000000n;
      const safeFill = BigInt(Math.round(Math.min(fillNum, 1e12) * 1e6)) * 1000000000000n;

      const result = graduationChecker.calculateBondingMaturity(safeFill, safeMax);

      if (result && typeof result.statusType === "string" && typeof result.action === "string") {
        setStatus({
          isReady: Boolean(result.isReady),
          statusType: result.statusType,
          action: result.action,
        });
        return;
      }
    } catch {
      // در صورت بروز خطا در SDK، محاسبه جایگزین اجرا می‌شود
    }

    const ratio = (fillNum / maxNum) * 100;
    if (ratio >= 100) {
      setStatus({
        isReady: true,
        statusType: "Graduated (100% Filled)",
        action: "Execute ARL Migration",
      });
    } else if (ratio >= 95) {
      setStatus({
        isReady: true,
        statusType: "Graduation-Boundary",
        action: "Ready for migrate()",
      });
    } else {
      setStatus({
        isReady: false,
        statusType: `Accumulating (${ratio.toFixed(1)}%)`,
        action: "Bonding Curve Active",
      });
    }
  }, [maxCap, fill]);

  return (
    <div className="bg-gray-950 border border-gray-900 rounded-xl p-6 h-fit">
      <h3 className="text-xl font-bold text-blue-400 mb-2">Graduation Boundary Analyst</h3>
      <p className="text-xs text-gray-500 mb-6">Test bonding curves nearing ARL migration</p>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div>
          <label className="text-[10px] uppercase tracking-wider text-gray-500 block mb-2">
            Max Capacity ($tAMM)
          </label>
          <input
            type="number"
            min="1"
            value={maxCap}
            onChange={(e) => setMaxCap(e.target.value)}
            className="w-full bg-gray-900 border border-gray-800 rounded p-2 text-white font-mono text-sm focus:border-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-wider text-gray-500 block mb-2">
            Swap Fill ($tAMM)
          </label>
          <input
            type="number"
            min="0"
            value={fill}
            onChange={(e) => setFill(e.target.value)}
            className="w-full bg-gray-900 border border-gray-800 rounded p-2 text-white font-mono text-sm focus:border-blue-500 outline-none"
          />
        </div>
      </div>

      <div className="border border-gray-800 rounded-lg p-4 space-y-4">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-400">Status type:</span>
          <span className={`font-bold ${status.isReady ? "text-teal-400" : "text-yellow-400"}`}>
            {status.statusType}
          </span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-400">Migration:</span>
          <span className={`font-mono ${status.isReady ? "text-teal-400" : "text-gray-500"}`}>
            {status.action}
          </span>
        </div>
      </div>
    </div>
  );
}
