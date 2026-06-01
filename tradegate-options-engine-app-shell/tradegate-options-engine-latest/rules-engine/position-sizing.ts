export type PositionSizingInput = {
  accountValue: number;
  existingExposure: number;
  premiumPerContract: number;
  contracts: number;
};

export type PositionSizingConfig = {
  contractMultiplier: number;
  maxContracts: number;
  maxPositionRiskPercent: number;
  maxTotalExposurePercent: number;
};

export type PositionSizingCheck = {
  id: "maxContracts" | "maxPositionRiskPercent" | "maxTotalExposurePercent";
  passed: boolean;
  actual: number;
  limit: number;
};

export type PositionSizingResult = {
  valid: boolean;
  positionRisk: number;
  positionRiskPercent: number;
  totalExposure: number;
  totalExposurePercent: number;
  checks: PositionSizingCheck[];
};

export function validatePositionSizing(input: PositionSizingInput, config: PositionSizingConfig): PositionSizingResult {
  const positionRisk = input.premiumPerContract * input.contracts * config.contractMultiplier;
  const totalExposure = input.existingExposure + positionRisk;
  const positionRiskPercent = input.accountValue > 0 ? (positionRisk / input.accountValue) * 100 : Number.POSITIVE_INFINITY;
  const totalExposurePercent = input.accountValue > 0 ? (totalExposure / input.accountValue) * 100 : Number.POSITIVE_INFINITY;

  const checks: PositionSizingCheck[] = [
    { id: "maxContracts", passed: input.contracts <= config.maxContracts, actual: input.contracts, limit: config.maxContracts },
    { id: "maxPositionRiskPercent", passed: positionRiskPercent <= config.maxPositionRiskPercent, actual: positionRiskPercent, limit: config.maxPositionRiskPercent },
    { id: "maxTotalExposurePercent", passed: totalExposurePercent <= config.maxTotalExposurePercent, actual: totalExposurePercent, limit: config.maxTotalExposurePercent },
  ];

  return { valid: checks.every((check) => check.passed), positionRisk, positionRiskPercent, totalExposure, totalExposurePercent, checks };
}
