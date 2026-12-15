export default {
  id: "bring-me",
  name: "Bring Me",
  blurb: "The MC calls out an item; the first runner to drop it on the desk scores.",
  minTeams: 2,
  maxTeams: 4,
  instructions: [
    "Each team picks one runner.",
    "The MC calls out an item. Find it on anyone on your team.",
    "Your runner puts it on the front desk first to win that item.",
  ],
  toWin: "First team to win 5 items wins.",
  supplies: () => [
    { key: "front-desk", item: "A clear desk or table at the front of the room", qty: 1, shared: true },
  ],
  content: {
    kind: "shared-list",
    label: "Items to call out",
    count: 14,
    fairness: "Everyday things a guest might have on them, getting harder down the list. Expect to use 7 to 9 with 2 teams, a few more with 3 or 4.",
    example: ["A car key", "A receipt", "A coin from before 2000", "Two left shoes"],
  },
  mcNotes: [
    "If you can't tell who was first, nobody scores and you call the next item.",
    "Decide ahead of time whether a photo on a phone counts as the real thing.",
  ],
};
