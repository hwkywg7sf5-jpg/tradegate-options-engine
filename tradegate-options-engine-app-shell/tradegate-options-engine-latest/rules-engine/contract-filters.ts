import { evaluateCondition } from "./shared.ts";
import type { ComparableValue, Condition, ConditionResult } from "./types.ts";

export type ContractFilterInput = Record<string, ComparableValue | undefined>;

export type ContractFilterRule = Condition & {
  id: string;
  label: string;
  required: boolean;
};

export type ContractFilterResult = ConditionResult & {
  id: string;
  label: string;
  required: boolean;
};

export type ContractFiltersResult = {
  passed: boolean;
  filters: ContractFilterResult[];
};

export function evaluateContractFilters(input: ContractFilterInput, rules: ContractFilterRule[]): ContractFiltersResult {
  const filters = rules.map((rule) => ({
    id: rule.id,
    label: rule.label,
    required: rule.required,
    ...evaluateCondition(input, rule),
  }));

  return {
    passed: filters.every((filter) => !filter.required || filter.passed),
    filters,
  };
}
