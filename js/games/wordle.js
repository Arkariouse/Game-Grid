export default {
  id: "wordle",
  name: "Wordle",
  blurb: "Each team solves 3 secret five-letter words. Fewest total guesses wins.",
  minTeams: 2,
  maxTeams: 4,
  instructions: [
    "Your team solves 3 secret five-letter words. Teams play one at a time.",
    "Talk for 30 seconds, then one player calls the guess. Take turns.",
    "Green: right spot. Yellow: wrong spot. Gray: not in the word.",
  ],
  toWin: "Fewest total guesses wins. A missed word counts as 7.",
  supplies: () => [
    { key: "big-screen", item: "A screen everyone can see", qty: 1, shared: true },
    { key: "short-timer", item: "A countdown timer (a phone works)", qty: 1, shared: true },
  ],
  content: {
    kind: "per-team",
    label: "Five-letter words",
    each: 3,
    tiebreaker: true,
    fairness: "In each round, every team's word follows the same pattern (vowel count, uncommon letters) and shares no letters with the other teams' words, so watching another team gives no hints.",
    example: ["FROST / BLINK", "WALTZ / FUNKY", "GECKO / DWARF"],
  },
  mcNotes: [
    "Every guess must be a real word. You decide what counts.",
    "Teams tied on total guesses play one tiebreaker word each.",
  ],
};
