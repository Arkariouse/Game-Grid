export default {
  id: "twenty-questions",
  name: "20 Questions",
  blurb: "Each team asks yes-or-no questions to find its secret answer.",
  minTeams: 2,
  maxTeams: 4,
  instructions: [
    "The MC tells you the category. Your team asks yes-or-no questions.",
    "Take turns asking, about 5 seconds each.",
    "Guessing the answer uses up a question.",
  ],
  toWin: "Fewest questions wins. Not solved in 20 counts as 21.",
  supplies: () => [
    { key: "tally", item: "A tally sheet or clicker", qty: 1, shared: true },
  ],
  content: {
    kind: "per-team",
    label: "Secret answer",
    each: 1,
    tiebreaker: true,
    fairness: "Every team's answer comes from the same category but is unrelated to the others, so one team's questions don't help the next.",
    example: ["A toaster", "An umbrella"],
  },
  mcNotes: [
    "You can answer yes, no, or \"sort of / doesn't apply.\" Every answer uses a question.",
    "If every team fails, play a second set of answers.",
  ],
};
