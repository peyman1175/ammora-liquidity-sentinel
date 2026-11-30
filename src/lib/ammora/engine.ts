import { 
  classifyAmmoraV4ExactInputFill,
  AmmoraDataApiClient
} from "@ammora-protocol/sdk";

export const dataClient = new AmmoraDataApiClient("https://ammora-giwa-sepolia-data.fly.dev");

export interface BinStrategy {
  lowerBinId: number;
  upperBinId: number;
  shape: 'uniform' | 'peak' | 'exponential';
  totalBase: bigint;
  totalQuote: bigint;
}

export function calculateBinDistribution(strategy: BinStrategy) {
  const { lowerBinId, upperBinId, shape, totalBase, totalQuote } = strategy;
  const binCount = upperBinId - lowerBinId + 1;
  if (binCount <= 0) return [];

  const bins = [];
  let totalWeight = 0;
  const weights: number[] = [];

  for (let i = 0; i < binCount; i++) {
    const progress = i / (binCount - 1 || 1);
    let weight = 1;

    if (shape === 'peak') {
      const mid = 0.5;
      weight = Math.exp(-Math.pow(progress - mid, 2) / 0.08);
    } else if (shape === 'exponential') {
      weight = Math.exp(progress * 2);
    }
    
    weights.push(weight);
    totalWeight += weight;
  }

  for (let i = 0; i < binCount; i++) {
    const binId = lowerBinId + i;
    const shareOfTotal = weights[i] / totalWeight;
    
    bins.push({
      binId,
      baseAmount: BigInt(Math.floor(Number(totalBase) * shareOfTotal)),
      quoteAmount: BigInt(Math.floor(Number(totalQuote) * shareOfTotal)),
      weight: weights[i]
    });
  }

  return bins;
}

export function simulateGraduationSafety(maximumInput: bigint, fillAmount: bigint) {
  const mockQuote = {
    amountIn: maximumInput,
    amountOut: fillAmount,
    amountLeft: maximumInput - fillAmount,
    isGraduationBoundary: fillAmount >= (maximumInput * 95n) / 100n, 
  };

  const fillType = classifyAmmoraV4ExactInputFill(mockQuote, false);
  
  return {
    quote: mockQuote,
    fillType,
    isReadyToMigrate: mockQuote.isGraduationBoundary,
    isTerminalDust: mockQuote.amountLeft > 0n && mockQuote.amountLeft < 1000n, 
  };
}