// Every game the app knows about. To add a game, create a file in this folder
// (see docs/ADDING_A_GAME.md), import it here, and add it to the list.
import pictionary from "./pictionary.js";
import bringMe from "./bring-me.js";
import hangman from "./hangman.js";
import cupStacking from "./cup-stacking.js";
import wordle from "./wordle.js";
import twentyQuestions from "./twenty-questions.js";
import silentLineup from "./silent-lineup.js";
import charades from "./charades.js";
import priceIsRight from "./price-is-right.js";

export const GAMES = [
  pictionary,
  bringMe,
  hangman,
  cupStacking,
  wordle,
  twentyQuestions,
  silentLineup,
  charades,
  priceIsRight,
];

export const gameById = (id) => GAMES.find((g) => g.id === id);

// Catches mistakes in a game file early, so a broken game shows up in the console
// instead of half-working at a party.
const REQUIRED = ["id", "name", "blurb", "minTeams", "maxTeams", "instructions", "toWin", "supplies", "content", "mcNotes"];
for (const g of GAMES) {
  const missing = REQUIRED.filter((k) => g[k] === undefined);
  if (missing.length) console.error(`Game "${g.id || g.name}" is missing: ${missing.join(", ")}`);
}
const ids = GAMES.map((g) => g.id);
if (new Set(ids).size !== ids.length) console.error("Two games share the same id:", ids);
