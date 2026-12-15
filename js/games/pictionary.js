export default {
  id: "pictionary",
  name: "Pictionary Face-Off",
  blurb: "One drawer per team races to get their team to guess a scene.",
  minTeams: 2,
  maxTeams: 4,
  instructions: [
    "Each team picks one drawer.",
    "Teams go one at a time. The drawer gets a secret scene and draws it. No letters, numbers, talking or gestures.",
    "The drawer's team guesses until they've named every key part of the scene.",
  ],
  toWin: "Fastest time wins. 3-minute cap per team.",
  supplies: ({ teams }) => [
    { key: "whiteboard", item: "Whiteboard or large easel pad", qty: 1, shared: true },
    { key: "dry-erase-markers", item: "Dry-erase markers", qty: 2, shared: true },
    { key: "stopwatch", item: "Stopwatch (a phone works)", qty: 1, shared: true },
    { key: "pictionary-cards", item: "Folded cards with each team's scene", qty: teams, note: "one per team" },
  ],
  content: {
    kind: "per-team",
    label: "Scene to draw",
    each: 1,
    fairness: "Every team's scene has the same number of key parts (usually 3), similar difficulty, and an unrelated theme so no team gets a hint from another.",
    example: ["A dentist pulling a tooth from a crocodile", "A barber giving a haircut to a lion"],
  },
  mcNotes: [
    "Teams know it's timed, but keep every team's time to yourself until the last team finishes.",
    "Start the timer quietly as you hand over the card, not with a countdown.",
    "If a team hits the cap, the team that named more key parts ranks higher.",
    "You decide whether a guess is close enough.",
  ],
};
