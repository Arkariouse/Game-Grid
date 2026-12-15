export default {
  id: "cup-stacking",
  name: "Cup Stacking",
  blurb: "A relay: build a 10-cup pyramid, stack it back down, tag the next player.",
  minTeams: 2,
  maxTeams: 4,
  instructions: [
    "Line up behind your team's desks. The first player gets 10 cups.",
    "Build a 4-3-2-1 pyramid, then stack it back down. If it falls going up, start over.",
    "Leave the stack, step aside, and the next player goes.",
  ],
  toWin: "First team through every player, last stack down and hands up, wins.",
  supplies: ({ teams }) => [
    { key: "plastic-cups", item: "Identical plastic cups", qty: teams * 10 + 10, note: "10 per team, plus a spare sleeve" },
    { key: "desks", item: "Desks or table space", qty: teams * 2, note: "two pushed together per team, side by side" },
  ],
  content: { kind: "none" },
  mcNotes: [
    "If the cups spill on the way down, the player just gathers them into a stack.",
    "Too close to call: a 3-player rematch between the tied teams.",
  ],
};
