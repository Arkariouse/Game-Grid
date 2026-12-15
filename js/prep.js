// Builds the prep sheet for a locked-in board: one combined supply list plus,
// for each game, what content the MC needs to prepare.

// Supplies marked `shared` (a whiteboard, a stopwatch) are reused across games,
// so the list keeps the largest quantity any one game needs. Everything else
// (cups, cards) is used up per game, so quantities add together.
export function buildSupplyList(games, ctx) {
  const merged = new Map();
  for (const game of games) {
    for (const s of game.supplies(ctx)) {
      const cur = merged.get(s.key);
      if (!cur) {
        merged.set(s.key, { ...s, usedBy: [game.name] });
        continue;
      }
      cur.qty = s.shared && cur.shared ? Math.max(cur.qty, s.qty) : cur.qty + s.qty;
      cur.shared = cur.shared && s.shared;
      if (!cur.usedBy.includes(game.name)) cur.usedBy.push(game.name);
      if (s.note && !cur.note) cur.note = s.note;
    }
  }
  return [...merged.values()];
}

export function describeContent(game, teams) {
  const c = game.content;
  if (!c || c.kind === "none") return null;
  if (c.kind === "per-team") {
    const total = c.each * teams;
    return {
      label: c.label,
      amount: `${c.each} per team, ${total} in all${c.tiebreaker ? `, plus ${teams} for a tiebreaker` : ""}`,
      fairness: c.fairness,
      example: c.example,
    };
  }
  return {
    label: c.label,
    amount: `${c.count} for the whole room${c.tiebreaker ? ", plus a tiebreaker" : ""}`,
    fairness: c.fairness,
    example: c.example,
  };
}
