import fs from "node:fs";
import yaml from "yaml";

type Signals = {
  nv: { verified: boolean };
  sim: { swapped: boolean };
  loc: { inArea: boolean };
  roam: { roaming: boolean };
};

type Decision = "auto_approve"|"review"|"deny";

export function decide(signals: Signals): { score: number; decision: Decision; ruleHits: string[] } {
  const doc = yaml.parse(fs.readFileSync(new URL("../config/policy.yaml", import.meta.url), "utf8"));
  let score = 0;
  const hits: string[] = [];

  if (signals.nv.verified) { score += (doc.scoring.add.NV_TRUE || 0); hits.push("NV_TRUE"); }
  if (!signals.sim.swapped) { score += (doc.scoring.add.SIMSWAP_FALSE_7D || 0); hits.push("SIMSWAP_FALSE_7D"); }
  if (signals.loc.inArea) { score += (doc.scoring.add.LOC_IN_RADIUS || 0); hits.push("LOC_IN_RADIUS"); }
  if (signals.sim.swapped) { score -= (doc.scoring.subtract.SIMSWAP_TRUE_7D || 0); hits.push("SIMSWAP_TRUE_7D"); }
  if (!signals.loc.inArea) { score -= (doc.scoring.subtract.LOC_OUT_OF_RADIUS || 0); hits.push("LOC_OUT_OF_RADIUS"); }
  if (signals.roam.roaming) { score -= (doc.scoring.subtract.ROAMING_TRUE || 0); hits.push("ROAMING_TRUE"); }

  let decision: Decision = "deny";
  if (score >= doc.thresholds.auto_approve) decision = "auto_approve";
  else if (score >= doc.thresholds.review) decision = "review";
  return { score, decision, ruleHits: hits };
}
