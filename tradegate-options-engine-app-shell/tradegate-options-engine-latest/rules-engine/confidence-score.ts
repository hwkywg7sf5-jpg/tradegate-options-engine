import { evaluateWeightedScore } from "./shared.ts";
import type { ScoreBand, ScoreEvaluationResult, ScoredCriterionConfig } from "./types.ts";

export type ConfidenceScoreInput = Record<string, number | undefined>;

export type ConfidenceScoreConfig = {
  factors: ScoredCriterionConfig[];
  confidenceBands: ScoreBand[];
};

export type ConfidenceScoreResult = ScoreEvaluationResult;

export function evaluateConfidenceScore(input: ConfidenceScoreInput, config: ConfidenceScoreConfig): ConfidenceScoreResult {
  return evaluateWeightedScore(input, config.factors, config.confidenceBands);
}
