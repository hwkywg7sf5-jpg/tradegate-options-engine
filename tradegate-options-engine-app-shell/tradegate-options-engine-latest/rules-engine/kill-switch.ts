import { evaluateCondition } from "./shared.ts";
import type { ComparableValue, Condition, ConditionResult } from "./types.ts";

export type KillSwitchInput = Record<string, ComparableValue | undefined>;

export type KillSwitchRule = Condition & {
  id: string;
  label: string;
};

export type KillSwitchConfig = {
  triggerMode: "any" | "all";
  rules: KillSwitchRule[];
};

export type KillSwitchRuleResult = ConditionResult & {
  id: string;
  label: string;
};

export type KillSwitchResult = {
  triggered: boolean;
  triggeredRules: KillSwitchRuleResult[];
  rules: KillSwitchRuleResult[];
};

export function detectKillSwitch(input: KillSwitchInput, config: KillSwitchConfig): KillSwitchResult {
  const rules = config.rules.map((rule) => ({
    id: rule.id,
    label: rule.label,
    ...evaluateCondition(input, rule),
  }));
  const triggeredRules = rules.filter((rule) => rule.passed);
  const triggered =
    rules.length > 0 &&
    (config.triggerMode === "all" ? triggeredRules.length === rules.length : triggeredRules.length > 0);

  return { triggered, triggeredRules, rules };
}
