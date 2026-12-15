export default {
  id: "charades",
  name: "Charades",
  blurb: "Two or more actors act out a secret scene for their team.",
  minTeams: 2,
  maxTeams: 4,
  instructions: [
    "Send up at least 2 actors.",
    "Actors get a secret scene and act it out. No talking or mouthing.",
    "Your team guesses until you've named every key part of the scene.",
  ],
  toWin: "Fastest total time over two rounds wins. 3-minute cap per scene.",
  supplies: ({ teams }) => [
    { key: "stopwatch", item: "Stopwatch (a phone works)", qty: 1, shared: true },
    { key: "charades-cards", item: "Cards with each team's scenes", qty: teams * 2, note: "two per team" },
  ],
  content: {
    kind: "per-team",
    label: "Scene to act out",
    each: 2,
    fairness: "Every team's scene in a round has the same number of key parts, needs several actors, and has an unrelated theme.",
    example: ["A surgeon operating while the patient keeps waking up", "A tug-of-war where the rope snaps"],
  },
  mcNotes: [
    "Keep every time secret until the end, then add each team's two times.",
    "Actors can't point at real objects, but they can use each other as props.",
    "You decide whether a guess is close enough.",
  ],
};
