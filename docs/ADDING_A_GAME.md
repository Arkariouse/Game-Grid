# Adding a game

Every game is one file in `js/games/`. Adding a game takes three steps.

## 1. Create the game file

Copy an existing game that is close to yours (for example `js/games/hangman.js`) and rename it, using lowercase words joined by dashes: `js/games/musical-chairs.js`.

Fill in every part:

| Part | What it is | Example |
|---|---|---|
| `id` | A unique short name. Use the same words as the file name. | `"musical-chairs"` |
| `name` | The name shown on the board and in the game bank. | `"Musical Chairs"` |
| `blurb` | One sentence describing the game, shown on its square. | `"Walk around the chairs; grab one when the music stops."` |
| `minTeams`, `maxTeams` | How many teams the game works with. The app supports 2 to 4. | `2`, `4` |
| `instructions` | Three or so short steps, written to the players. | `["Each team sends two players.", ...]` |
| `toWin` | One sentence: how a team wins. | `"Last team with a player in a chair wins."` |
| `supplies` | What the MC needs to bring. See below. | |
| `content` | What the MC needs to write ahead of time (words, scenes, items). See below. | |
| `mcNotes` | Tips only the MC sees: rulings, secrets, tiebreakers. | `["Stop the music at random times."]` |

### Supplies

`supplies` is a function that gets `{ teams }` (the number of teams) and returns a list. That lets amounts grow with the number of teams.

```js
supplies: ({ teams }) => [
  { key: "chairs", item: "Chairs", qty: teams * 2 - 1, note: "one fewer than players" },
  { key: "speaker", item: "A speaker for music", qty: 1, shared: true },
],
```

- `key` is a short name for the item. Use the same key as other games for the same thing (`whiteboard`, `stopwatch`, `big-screen`, `dry-erase-markers`, `short-timer`) so the prep sheet combines them into one line.
- `shared: true` means the item is reused from game to game, like a whiteboard. The prep sheet then lists the most any one game needs instead of adding them up. Leave it out for things that get used up, like cups or cards.
- `note` is optional extra detail shown under the item.

### Content

`content` describes what the MC must prepare. Pick one kind:

```js
content: { kind: "none" }                       // nothing to prepare

content: {                                       // something different for each team
  kind: "per-team",
  label: "Secret word",
  each: 1,                                       // how many per team
  tiebreaker: true,                              // optional: one more per team for a tiebreaker
  fairness: "Same length and vowel count for every team.",
  example: ["SPHINX", "QUARTZ"],
}

content: {                                       // one list for the whole room
  kind: "shared-list",
  label: "Items to call out",
  count: 14,
  fairness: "Everyday things a guest might have on them.",
  example: ["A car key", "A receipt"],
}
```

`fairness` explains what makes the content fair between teams. It is shown on the prep sheet, and the fair-content generator (coming in a later update) will follow it.

## 2. Add it to the game list

Open `js/games/index.js`, import the file at the top, and add it to the `GAMES` list:

```js
import musicalChairs from "./musical-chairs.js";

export const GAMES = [
  // ...the other games
  musicalChairs,
];
```

The order of this list is the order of the game bank.

## 3. Test it

1. Open the app (see the README for running it on your computer).
2. Open the browser's developer console. If a game file is missing a part, an error names the game and the missing part.
3. Put the game on a board with 2 teams, then 4 teams, lock it in, and check that the prep sheet shows the right supplies and content.
