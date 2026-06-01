export type NumericRange = {
  min?: number;
  max?: number;
};

export type ScoreBand = NumericRange & {
  label: string;
};

export type CriterionScoreBand = NumericRange & {
  score: number;
};

export type ScoredCriterionConfig = {
  id: string;
  label: string;
  weight: number;
  scoreBands: CriterionScoreBand[];
};

export type ScoredCriterionResult = {
  id: string;
  label: string;
  value?: number;
  score?: number;
  weight: number;
  weightedScore?: number;
  status: "evaluated" | "missing" | "unmatched";
};

export type ScoreEvaluationResult = {
  score?: number;
  label?: string;
  complete: boolean;
  criteria: ScoredCriterionResult[];
  issues: string[];
};

export type ComparableValue = number | string | boolean;

export type ConditionOperator =
  | "equals"
  | "notEquals"
  | "greaterThan"
  | "greaterThanOrEqual"
  | "lessThan"
  | "lessThanOrEqual"
  | "between"
  | "in";

export type Condition = {
  field: string;
  operator: ConditionOperator;
  value: ComparableValue | ComparableValue[] | NumericRange;
};

export type ConditionResult = {
  passed: boolean;
  actual?: ComparableValue;
  reason: string;
};
