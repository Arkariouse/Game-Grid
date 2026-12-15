export default {
  id: "hangman",
  name: "Hangman",
  blurb: "Each team solves its own secret word. Fewest misses wins.",
  minTeams: 2,
  maxTeams: 4,
  instructions: [
    "Each team gets its own secret word. Teams play one at a time.",
    "Take turns guessing one letter each, 10 seconds a guess.",
    "Guess the whole word any time, but a wrong guess counts as 2 misses.",
  ],
  toWin: "Fewest misses wins. 10 misses and you're hung.",
  supplies: () => [
    { key: "whiteboard", item: "Whiteboard or large easel pad", qty: 1, shared: true },
    { key: "dry-erase-markers", item: "Dry-erase markers", qty: 2, shared: true },
    { key: "short-timer", item: "A countdown timer (a phone works)", qty: 1, shared: true },
  ],
  content: {
    kind: "per-team",
    label: "Secret word",
    each: 1,
    tiebreaker: true,
    fairness: "Every team's word has the same length and vowel count, and a similar number of uncommon letters (J, K, Q, X, Z).",
    example: ["SPHINX", "QUARTZ"],
  },
  mcNotes: [
    "Only wrong guesses count.",
    "If every team is hung, the team with the most letters revealed ranks highest.",
    "Teams tied on misses play a second set of words.",
  ],
};
