# Game Grid

A party game night on a 3×3 board. Set up 2 to 4 teams, pick 9 games from the game bank, lock them in, and get a prep sheet listing everything to bring and prepare.

## What works today

1. **Teams:** name the event and set up 2 to 4 teams (red, blue, green, yellow).
2. **Build the board:** drag games from the game bank onto the board, or tap a game and then tap a square. Drag a square's handle to move it, or use the arrow keys.
3. **Prep sheet:** after locking in all 9 games, one combined supply list scaled to the number of teams, plus what to prepare and the MC notes for each game. It prints cleanly.

Progress is saved in the browser, so a refresh doesn't lose the board.

## Coming next

- A fair-content generator: matched words, scenes and prompts for each team.
- Game night mode: tap a square for its instructions and play tools, record winners, and keep score with climbing points and a Comeback Round.

## Running it

It is a plain website with no build step.

- **Online:** turn on GitHub Pages for this repository (Settings → Pages → deploy from the `main` branch, root folder).
- **On your computer:** from this folder, run `python3 -m http.server` and open http://localhost:8000. Opening `index.html` directly from the file system won't work, because browsers block the scripts it loads.

## Adding a game

See [docs/ADDING_A_GAME.md](docs/ADDING_A_GAME.md).

## Project layout

```
index.html            the page
css/styles.css        all styling
js/app.js             screens: teams, board builder, prep sheet
js/teams.js           team colors and limits
js/prep.js            builds the supply list and content summary
js/games/index.js     the list of games
js/games/*.js         one file per game
docs/                 guides
```
