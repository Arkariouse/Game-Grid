export default {
  id: "price-is-right",
  name: "The Price Is Right",
  blurb: "Teams write down a price for each item. Closest without going over scores.",
  minTeams: 2,
  maxTeams: 4,
  instructions: [
    "The MC shows an item. Each team writes ONE guess, in dollars and cents.",
    "Closest guess at or under the real price wins the point. If every team goes over, the closest still wins.",
    "If teams write the same amount, they both score.",
  ],
  toWin: "Most points after all the items wins. Tied? A tiebreaker item.",
  supplies: ({ teams }) => [
    { key: "mini-boards", item: "Small dry-erase boards or paper pads", qty: teams, note: "one per team" },
    { key: "dry-erase-markers", item: "Dry-erase markers", qty: teams, shared: true, note: "one per team" },
    { key: "big-screen", item: "A screen everyone can see", qty: 1, shared: true },
  ],
  content: {
    kind: "shared-list",
    label: "Items with a photo and real price",
    count: 10,
    tiebreaker: true,
    fairness: "Real items with prices checked close to the night, from cheap to surprisingly expensive.",
    example: ["Single donut, $2.50", "Cinnamon Toast Crunch, large box, $9.29"],
  },
  mcNotes: [
    "Check every price yourself close to the night. Prices change.",
    "Sale prices count.",
  ],
};
