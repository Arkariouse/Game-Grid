# Notes for working on Game Grid

- Plain static site for GitHub Pages: no build step, no frameworks, no npm dependencies. ES modules loaded directly by the browser.
- One file per game in `js/games/`, registered in `js/games/index.js`. The game file format is documented in `docs/ADDING_A_GAME.md`; keep that guide in sync with any format change.
- Events support 2 to 4 teams (`js/teams.js`). Every game must state `minTeams` and `maxTeams` and its supplies must scale with `teams`.
- Secrets (answers, words, scenes, prices) must never appear on the big-screen views. They belong on the prep sheet or MC-only views.
- The owner is not a programmer: keep code readable, commit messages plain, and explain changes in non-technical terms.
- Test in a browser (`python3 -m http.server`) at 2 and 4 teams, with mouse and touch, before pushing.
