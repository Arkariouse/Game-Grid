export default {
  id: "silent-lineup",
  name: "Silent Lineup",
  blurb: "All teams at once: line up in order without saying a word.",
  minTeams: 2,
  maxTeams: 4,
  instructions: [
    "The MC calls out what to line up by.",
    "No talking, no phones, no writing. Anything else goes.",
    "Hands up when you think you're done, and the MC checks.",
  ],
  toWin: "First team in the right order wins.",
  supplies: ({ teams }) => [
    { key: "open-space", item: `Open floor space for ${teams} lines side by side`, qty: 1, shared: true },
  ],
  content: {
    kind: "shared-list",
    label: "What to line up by",
    count: 3,
    fairness: "Things players can't see on each other, with few ties.",
    example: ["Birthday (month and day)", "House or apartment number", "Last two digits of their phone number"],
  },
  mcNotes: [
    "When a team calls done, check its line. The other teams keep going until you confirm.",
    "A wrong line fixes itself and keeps playing.",
    "Tied players can stand in either order.",
    "Announce \"one round\" or \"best of 3\" before starting.",
  ],
};
