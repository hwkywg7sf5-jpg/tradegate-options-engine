import { evaluateWeightedScore } from "./shared.ts";
import type { ScoreBand, ScoreEvaluationResult, ScoredCriterionConfig } from "./types.ts";

export type MarketHealthInput = Record<string, number | undefined>;

export type MarketHealthConfig = {
  criteria: ScoredCriterionConfig[];
  healthBands: ScoreBand[];
};

export type MarketHealthResult = ScoreEvaluationResult;

export function evaluateMarketHealth(input: MarketHealthInput, config: MarketHealthConfig): MarketHealthResult {
  return evaluateWeightedScore(input, config.criteria, config.healthBands);
}
