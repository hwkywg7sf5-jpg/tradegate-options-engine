import type {
  ComparableValue,
  Condition,
  ConditionResult,
  NumericRange,
  ScoreBand,
  ScoreEvaluationResult,
  ScoredCriterionConfig,
} from "./types.ts";

export function isInRange(value: number, range: NumericRange): boolean {
  return (range.min === undefined || value >= range.min) && (range.max === undefined || value <= range.max);
}

export function evaluateWeightedScore(
  values: Record<string, number | undefined>,
  criteria: ScoredCriterionConfig[],
  scoreBands: ScoreBand[],
): ScoreEvaluationResult {
  const issues: string[] = [];
  let weightedTotal = 0;
  let evaluatedWeight = 0;

  const criterionResults = criteria.map((criterion) => {
    const value = values[criterion.id];
    if (value === undefined) {
      issues.push(`Missing value for "${criterion.id}".`);
      return { id: criterion.id, label: criterion.label, weight: criterion.weight, status: "missing" as const };
    }

    const matchingBand = criterion.scoreBands.find((band) => isInRange(value, band));
    if (!matchingBand) {
      issues.push(`Value for "${criterion.id}" did not match a configured score band.`);
      return { id: criterion.id, label: criterion.label, value, weight: criterion.weight, status: "unmatched" as const };
    }

    const weightedScore = matchingBand.score * criterion.weight;
    weightedTotal += weightedScore;
    evaluatedWeight += criterion.weight;
    return {
      id: criterion.id,
      label: criterion.label,
      value,
      score: matchingBand.score,
      weight: criterion.weight,
      weightedScore,
      status: "evaluated" as const,
    };
  });

  const complete = criterionResults.every((result) => result.status === "evaluated");
  if (!complete || evaluatedWeight === 0) {
    return { complete: false, criteria: criterionResults, issues };
  }

  const score = weightedTotal / evaluatedWeight;
  return {
    score,
    label: scoreBands.find((band) => isInRange(score, band))?.label,
    complete: true,
    criteria: criterionResults,
    issues,
  };
}

export function evaluateCondition(
  values: Record<string, ComparableValue | undefined>,
  condition: Condition,
): ConditionResult {
  const actual = values[condition.field];
  if (actual === undefined) {
    return { passed: false, reason: `Missing value for "${condition.field}".` };
  }

  const expected = condition.value;
  const compareNumber = (check: (left: number, right: number) => boolean): boolean =>
    typeof actual === "number" && typeof expected === "number" && check(actual, expected);

  let passed = false;
  switch (condition.operator) {
    case "equals":
      passed = actual === expected;
      break;
    case "notEquals":
      passed = actual !== expected;
      break;
    case "greaterThan":
      passed = compareNumber((left, right) => left > right);
      break;
    case "greaterThanOrEqual":
      passed = compareNumber((left, right) => left >= right);
      break;
    case "lessThan":
      passed = compareNumber((left, right) => left < right);
      break;
    case "lessThanOrEqual":
      passed = compareNumber((left, right) => left <= right);
      break;
    case "between":
      passed = typeof actual === "number" && !Array.isArray(expected) && typeof expected === "object" && isInRange(actual, expected);
      break;
    case "in":
      passed = Array.isArray(expected) && expected.includes(actual);
      break;
  }

  return {
    passed,
    actual,
    reason: passed ? `"${condition.field}" passed ${condition.operator}.` : `"${condition.field}" failed ${condition.operator}.`,
  };
}
