const DEFAULT_RULES = [
  { statKey: "hr", label: "HR", weight: 1, enabled: true, higherIsBetter: true },
  { statKey: "sb", label: "SB", weight: 1, enabled: true, higherIsBetter: true },
  { statKey: "rbi", label: "RBI", weight: 1, enabled: true, higherIsBetter: true },
  { statKey: "avg", label: "AVG", weight: 1, enabled: true, higherIsBetter: true },
  { statKey: "era", label: "ERA", weight: 1, enabled: true, higherIsBetter: false },
];

function normalizeValue(value, min, max, higherIsBetter) {
  if (max === min) {
    return 0.5;
  }

  const scaled = (value - min) / (max - min);
  return higherIsBetter ? scaled : 1 - scaled;
}

export function sanitizeRules(rules = []) {
  const source = rules.length > 0 ? rules : DEFAULT_RULES;

  return source.map((rule) => ({
    statKey: String(rule.statKey || "").toLowerCase(),
    label: rule.label || String(rule.statKey || "").toUpperCase(),
    weight: Number.isFinite(Number(rule.weight)) ? Number(rule.weight) : 1,
    enabled: Boolean(rule.enabled ?? true),
    higherIsBetter: Boolean(rule.higherIsBetter ?? true),
  }));
}

export function calculateRankings(players, rules) {
  const validRules = sanitizeRules(rules).filter((rule) => rule.enabled && rule.statKey);
  if (validRules.length === 0) {
    return [];
  }

  const statRanges = Object.fromEntries(
    validRules.map((rule) => {
      const values = players.map((player) => Number(player.stats?.[rule.statKey] ?? 0));
      return [rule.statKey, { min: Math.min(...values), max: Math.max(...values) }];
    })
  );

  const results = players.map((player) => {
    let weightedTotal = 0;
    let weightSum = 0;
    const detail = {};

    for (const rule of validRules) {
      const raw = Number(player.stats?.[rule.statKey] ?? 0);
      const range = statRanges[rule.statKey];
      const normalized = normalizeValue(raw, range.min, range.max, rule.higherIsBetter);
      weightedTotal += normalized * rule.weight;
      weightSum += rule.weight;
      detail[rule.statKey] = { raw, normalized };
    }

    const totalScore = weightSum === 0 ? 0 : weightedTotal / weightSum;
    return { ...player, totalScore, detail };
  });

  return results.sort((a, b) => b.totalScore - a.totalScore);
}

export const defaultRules = DEFAULT_RULES;
