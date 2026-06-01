export type LiquidityMetrics = {
  volume: number;
  openInterest: number;
  bidAskSpreadPercent: number;
};

export type LiquidityTier = {
  id: string;
  label: string;
  priority: number;
  minVolume: number;
  minOpenInterest: number;
  maxBidAskSpreadPercent: number;
};

export type LiquidityTierConfig = {
  tiers: LiquidityTier[];
};

export type LiquidityTierResult = {
  tier?: LiquidityTier;
  matched: boolean;
  metrics: LiquidityMetrics;
};

export function classifyLiquidityTier(metrics: LiquidityMetrics, config: LiquidityTierConfig): LiquidityTierResult {
  const tier = [...config.tiers]
    .sort((left, right) => right.priority - left.priority)
    .find(
      (candidate) =>
        metrics.volume >= candidate.minVolume &&
        metrics.openInterest >= candidate.minOpenInterest &&
        metrics.bidAskSpreadPercent <= candidate.maxBidAskSpreadPercent,
    );

  return { tier, matched: tier !== undefined, metrics };
}
