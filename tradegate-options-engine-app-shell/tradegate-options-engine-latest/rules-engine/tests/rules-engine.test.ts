import assert from "node:assert/strict";
import test from "node:test";
import {
  classifyLiquidityTier,
  detectKillSwitch,
  evaluateConfidenceScore,
  evaluateContractFilters,
  evaluateMarketHealth,
  validatePositionSizing,
} from "../index.ts";

const scoredCriterion = {
  id: "trend",
  label: "Trend",
  weight: 1,
  scoreBands: [
    { max: 49, score: 0 },
    { min: 50, score: 100 },
  ],
};

test("market health evaluates configured criteria without inventing missing scores", () => {
  const complete = evaluateMarketHealth({ trend: 70 }, { criteria: [scoredCriterion], healthBands: [{ min: 50, label: "healthy" }] });
  const incomplete = evaluateMarketHealth({}, { criteria: [scoredCriterion], healthBands: [{ min: 50, label: "healthy" }] });
  assert.equal(complete.score, 100);
  assert.equal(complete.label, "healthy");
  assert.equal(incomplete.complete, false);
  assert.equal(incomplete.score, undefined);
});

test("confidence score uses configurable factors", () => {
  const result = evaluateConfidenceScore({ trend: 20 }, { factors: [scoredCriterion], confidenceBands: [{ max: 49, label: "low" }] });
  assert.equal(result.score, 0);
  assert.equal(result.label, "low");
});

test("contract filters fail when a required condition fails", () => {
  const result = evaluateContractFilters(
    { spread: 8, side: "call" },
    [
      { id: "spread", label: "Spread", field: "spread", operator: "lessThanOrEqual", value: 5, required: true },
      { id: "side", label: "Side", field: "side", operator: "in", value: ["call", "put"], required: true },
    ],
  );
  assert.equal(result.passed, false);
});

test("liquidity classification selects the highest matching configured tier", () => {
  const result = classifyLiquidityTier(
    { volume: 600, openInterest: 1200, bidAskSpreadPercent: 3 },
    { tiers: [
      { id: "standard", label: "Standard", priority: 1, minVolume: 100, minOpenInterest: 500, maxBidAskSpreadPercent: 10 },
      { id: "high", label: "High", priority: 2, minVolume: 500, minOpenInterest: 1000, maxBidAskSpreadPercent: 5 },
    ] },
  );
  assert.equal(result.tier?.id, "high");
});

test("kill switch supports any configured trigger", () => {
  const result = detectKillSwitch(
    { dailyLossPercent: 4, dataStale: false },
    { triggerMode: "any", rules: [
      { id: "loss", label: "Daily loss", field: "dailyLossPercent", operator: "greaterThanOrEqual", value: 3 },
      { id: "stale", label: "Stale data", field: "dataStale", operator: "equals", value: true },
    ] },
  );
  assert.equal(result.triggered, true);
  assert.deepEqual(result.triggeredRules.map((rule) => rule.id), ["loss"]);
});

test("position sizing validates configured risk limits", () => {
  const result = validatePositionSizing(
    { accountValue: 10_000, existingExposure: 500, premiumPerContract: 2, contracts: 3 },
    { contractMultiplier: 100, maxContracts: 5, maxPositionRiskPercent: 5, maxTotalExposurePercent: 15 },
  );
  assert.equal(result.positionRisk, 600);
  assert.equal(result.valid, false);
  assert.equal(result.checks.find((check) => check.id === "maxPositionRiskPercent")?.passed, false);
});
