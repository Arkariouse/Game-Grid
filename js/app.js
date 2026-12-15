import { GAMES, gameById } from "./games/index.js";
import { TEAM_COLORS, MIN_TEAMS, MAX_TEAMS, defaultTeams, colorOf } from "./teams.js";
import { buildSupplyList, describeContent } from "./prep.js";

/* ---------- State ---------- */
// step: "setup" (teams) -> "board" (pick 9 games) -> "prep" (locked board + prep sheet)
const STORE_KEY = "game-grid:event:v1";
const blankEvent = () => ({ step: "setup", name: "", teams: defaultTeams(2), board: Array(9).fill(null) });
let ev = load();
let selected = null; // { from: "bank", id } or { from: "slot", index } for tap-to-place
let lastPlaced = -1;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && Array.isArray(saved.board) && saved.board.length === 9 && Array.isArray(saved.teams)) {
      saved.board = saved.board.map((id) => (id && gameById(id) ? id : null)); // drop games that no longer exist
      return { ...blankEvent(), ...saved };
    }
  } catch (_) { /* storage unavailable or corrupt: start fresh */ }
  return blankEvent();
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(ev)); } catch (_) { /* private mode: keep going without saving */ }
}

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fits = (game) => ev.teams.length >= game.minTeams && ev.teams.length <= game.maxTeams;
const filledCount = () => ev.board.filter(Boolean).length;
const app = $("#app");

const ICON = {
  grip: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="7" cy="4" r="1.8"/><circle cx="13" cy="4" r="1.8"/><circle cx="7" cy="10" r="1.8"/><circle cx="13" cy="10" r="1.8"/><circle cx="7" cy="16" r="1.8"/><circle cx="13" cy="16" r="1.8"/></svg>',
  x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.3 4 10 8.7 14.7 4 16 5.3 11.3 10 16 14.7 14.7 16 10 11.3 5.3 16 4 14.7 8.7 10 4 5.3z"/></svg>',
};

function go(step) { ev.step = step; selected = null; save(); render(); window.scrollTo(0, 0); }

/* ---------- Header steps ---------- */
function renderSteps() {
  const steps = [["setup", "Teams"], ["board", "Build the board"], ["prep", "Prep sheet"]];
  const order = steps.map((s) => s[0]);
  const at = order.indexOf(ev.step);
  $("#steps").innerHTML = steps.map(([id, label], i) => {
    // You can go back to any earlier step; the prep sheet only opens once the board is locked.
    const reachable = i <= at || (id === "board" && at >= 0) || (id === "prep" && ev.step === "prep");
    return `<button class="step${id === ev.step ? " on" : ""}" data-step="${id}" ${reachable ? "" : "disabled"} ${id === ev.step ? 'aria-current="step"' : ""}><b>${i + 1}</b>${label}</button>`;
  }).join("");
  $$("#steps [data-step]").forEach((b) => b.addEventListener("click", () => {
    const to = b.dataset.step;
    if (to === ev.step) return;
    if (ev.step === "setup" && to === "board") { $("#setupForm").requestSubmit(); return; }
    if (ev.step === "prep" && to !== "prep") { confirmUnlock(() => go(to)); return; }
    go(to);
  }));
}

/* ---------- Step 1: teams ---------- */
function renderSetup() {
  app.innerHTML = `
    <h1 class="screen-title">Set up your teams</h1>
    <p class="lede">Name your game night and pick 2 to 4 teams. You can change this later.</p>
    <form class="setup" id="setupForm">
      <div class="field">
        <label for="evName">Event name</label>
        <input class="text-input" id="evName" maxlength="60" placeholder="Game Night" value="${esc(ev.name)}">
      </div>
      <div class="field">
        <span class="label" id="countLabel">Number of teams</span>
        <div class="seg" role="group" aria-labelledby="countLabel">
          ${[2, 3, 4].map((n) => `<button type="button" data-count="${n}" aria-pressed="${ev.teams.length === n}">${n}</button>`).join("")}
        </div>
      </div>
      <div class="field">
        <span class="label">Team names</span>
        <div class="team-rows">
          ${ev.teams.map((t, i) => {
            const c = colorOf(t);
            return `<div class="team-row"><span class="swatch" style="background:${c.hex};color:${c.ink}">${c.label}</span>
              <input class="text-input" data-team="${i}" maxlength="30" aria-label="${c.label} team name" value="${esc(t.name)}"></div>`;
          }).join("")}
        </div>
      </div>
      <div class="actions"><button class="btn primary" type="submit">Next: build the board</button></div>
    </form>`;

  $("#evName").addEventListener("input", (e) => { ev.name = e.target.value; save(); });
  $$("[data-team]").forEach((inp) => inp.addEventListener("input", (e) => { ev.teams[+e.target.dataset.team].name = e.target.value; save(); }));
  $$("[data-count]").forEach((b) => b.addEventListener("click", () => {
    const n = +b.dataset.count;
    const fresh = defaultTeams(n);
    ev.teams = fresh.map((t, i) => ev.teams[i] || t); // keep names already typed
    save(); renderSetup();
  }));
  $("#setupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    ev.teams.forEach((t) => { t.name = t.name.trim() || `${colorOf(t).label} Team`; });
    ev.board = ev.board.map((id) => (id && fits(gameById(id)) ? id : null)); // clear games that don't support this many teams
    go("board");
  });
}

/* ---------- Step 2: build the board ---------- */
function renderBoard() {
  const onBoard = new Set(ev.board.filter(Boolean));
  const n = filledCount();
  app.innerHTML = `
    <h1 class="screen-title">Build your board</h1>
    <p class="lede">Drag games from the bank onto the board, or tap a game and then tap a square. Drag the dotted handle to move a square. Lock in all 9 to get your prep sheet.</p>
    <div class="builder">
      <section aria-label="Board">
        <div class="board" id="board">
          ${ev.board.map((id, i) => slotHTML(id, i)).join("")}
        </div>
        <div class="lock-bar">
          <button class="btn primary" id="lockBtn" ${n === 9 ? "" : "disabled"}>Lock in these 9 games</button>
          <span class="lock-count" aria-live="polite">${n === 9 ? "Board full. Ready to lock in." : `${n} of 9 squares filled`}</span>
        </div>
      </section>
      <aside class="bank" aria-label="Game bank">
        <div class="bank-head"><h2>Game bank</h2><span class="chip-meta">${GAMES.length} games</span></div>
        <p class="bank-help">Grayed-out games are on the board already or don't fit ${ev.teams.length} teams.</p>
        <div class="chips" id="chips">
          ${GAMES.map((g) => chipHTML(g, onBoard.has(g.id))).join("")}
        </div>
        <div class="bank-tools">
          <button class="btn" id="fillBtn" ${n === 9 ? "disabled" : ""}>Fill empty squares</button>
          <button class="btn ghost" id="clearBtn" ${n === 0 ? "disabled" : ""}>Clear board</button>
        </div>
      </aside>
    </div>`;
  lastPlaced = -1;
  bindBoard();
}

function slotHTML(id, i) {
  const sel = selected;
  if (!id) {
    return `<button class="slot empty${sel ? " selecting" : ""}" data-slot="${i}" aria-label="Square ${i + 1}, empty">
      <span class="num">Game ${i + 1}</span><span>${sel ? "Tap to place here" : "Drop a game here"}</span></button>`;
  }
  const g = gameById(id);
  const moving = sel && sel.from === "slot" && sel.index === i;
  return `<div class="slot filled${moving ? " moving" : ""}${lastPlaced === i ? " pop" : ""}" data-slot="${i}" data-id="${esc(id)}">
    <div class="slot-top"><span class="num">Game ${i + 1}</span>
      <span class="slot-tools">
        <button class="icon-btn grip" data-grip="${i}" aria-label="Move ${esc(g.name)}. Drag, tap then tap another square, or use arrow keys" title="Drag to move">${ICON.grip}</button>
        <button class="icon-btn" data-remove="${i}" aria-label="Remove ${esc(g.name)} from the board" title="Remove">${ICON.x}</button>
      </span></div>
    <div class="slot-name">${esc(g.name)}</div>
    <div class="slot-blurb">${esc(g.blurb)}</div>
  </div>`;
}

function chipHTML(g, used) {
  const unfit = !fits(g);
  const meta = used ? "On the board" : unfit ? `Needs ${g.minTeams}-${g.maxTeams} teams` : `${g.minTeams}-${g.maxTeams} teams`;
  const pressed = selected && selected.from === "bank" && selected.id === g.id;
  return `<button class="chip${used ? " used" : ""}${unfit ? " unfit" : ""}" data-chip="${esc(g.id)}" aria-pressed="${!!pressed}" ${used || unfit ? 'aria-disabled="true"' : ""} title="${esc(g.blurb)}">
    ${ICON.grip}<span class="chip-text"><span class="chip-name">${esc(g.name)}</span><span class="chip-meta">${meta}</span></span></button>`;
}

function place(id, index) {
  ev.board[index] = id;
  lastPlaced = index;
  selected = null;
  save(); rerenderBoard(index);
}
function swap(a, b) {
  if (a === b) return;
  [ev.board[a], ev.board[b]] = [ev.board[b], ev.board[a]];
  selected = null;
  save(); rerenderBoard(b);
}
function rerenderBoard(popIndex = -1) {
  renderBoard();
  if (popIndex >= 0) { const s = $(`[data-slot="${popIndex}"]`); if (s) { s.classList.add("pop"); } }
}

function bindBoard() {
  const board = $("#board"), chips = $("#chips");

  // Tap-to-place: tap a bank game (or a square's handle), then tap a square.
  chips.addEventListener("click", (e) => {
    const c = e.target.closest("[data-chip]");
    if (!c || c.getAttribute("aria-disabled") === "true" || dragJustEnded) return;
    const id = c.dataset.chip;
    selected = selected && selected.from === "bank" && selected.id === id ? null : { from: "bank", id };
    renderBoard();
  });
  board.addEventListener("click", (e) => {
    if (dragJustEnded) return;
    const rm = e.target.closest("[data-remove]");
    if (rm) { ev.board[+rm.dataset.remove] = null; selected = null; save(); renderBoard(); return; }
    const grip = e.target.closest("[data-grip]");
    if (grip) {
      const i = +grip.dataset.grip;
      selected = selected && selected.from === "slot" && selected.index === i ? null : { from: "slot", index: i };
      renderBoard(); return;
    }
    const slot = e.target.closest("[data-slot]");
    if (!slot || !selected) return;
    const i = +slot.dataset.slot;
    if (selected.from === "bank") place(selected.id, i);
    else swap(selected.index, i);
  });
  board.addEventListener("keydown", (e) => {
    const grip = e.target.closest("[data-grip]");
    if (!grip) return;
    const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[e.key];
    if (d === undefined) return;
    e.preventDefault();
    const i = +grip.dataset.grip, to = i + d;
    if (to < 0 || to > 8) return;
    swap(i, to);
    $(`[data-grip="${to}"]`)?.focus();
  });

  // Drag and drop (mouse and touch).
  chips.addEventListener("pointerdown", (e) => {
    const c = e.target.closest("[data-chip]");
    if (!c || c.getAttribute("aria-disabled") === "true") return;
    startPress(e, { from: "bank", id: c.dataset.chip, el: c });
  });
  board.addEventListener("pointerdown", (e) => {
    const grip = e.target.closest("[data-grip]");
    if (!grip) return;
    startPress(e, { from: "slot", index: +grip.dataset.grip, el: grip.closest(".slot") });
  });

  $("#fillBtn").addEventListener("click", () => {
    const onBoard = new Set(ev.board.filter(Boolean));
    const pool = GAMES.filter((g) => fits(g) && !onBoard.has(g.id));
    ev.board = ev.board.map((id) => id || (pool.shift()?.id ?? null));
    selected = null; save(); renderBoard();
  });
  $("#clearBtn").addEventListener("click", () => {
    confirmDialog("Clear the board?", "This removes all 9 games from the board. The game bank keeps them.", "Clear board", () => {
      ev.board = Array(9).fill(null); selected = null; save(); renderBoard();
    });
  });
  $("#lockBtn").addEventListener("click", () => { if (filledCount() === 9) go("prep"); });
}

/* Press-then-drag: a press that moves more than a few pixels becomes a drag;
   otherwise the click handler above treats it as a tap. */
let press = null, drag = null, dragJustEnded = false;
function startPress(e, info) {
  if (drag) return;
  press = { ...info, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, pid: e.pointerId };
  // On a touchscreen, swiping the bank scrolls it; holding a game for a moment picks it up.
  if (e.pointerType === "touch" && info.from === "bank") {
    press.holdOnly = true;
    press.timer = setTimeout(() => { if (press && !drag) beginDrag({ clientX: press.lx, clientY: press.ly }); }, 220);
  }
  window.addEventListener("pointermove", onPressMove);
  window.addEventListener("pointerup", onPressEnd);
  window.addEventListener("pointercancel", onPressEnd);
}
function onPressMove(e) {
  if (!press || e.pointerId !== press.pid) return;
  press.lx = e.clientX; press.ly = e.clientY;
  if (!drag) {
    const moved = Math.hypot(e.clientX - press.x, e.clientY - press.y);
    if (press.holdOnly) { if (moved > 8) { clearTimeout(press.timer); press = null; } return; } // it's a scroll
    if (moved < 6) return;
    beginDrag(e);
  }
  e.preventDefault();
  if (!drag.touch) moveTo(e.clientX, e.clientY);
}
function moveTo(x, y) {
  drag.ghost.style.left = x + "px";
  drag.ghost.style.top = y + "px";
  const el = document.elementFromPoint(x, y);
  const slot = el && el.closest("[data-slot]");
  const over = slot ? +slot.dataset.slot : null;
  if (over !== drag.over) {
    $$(".slot.target").forEach((s) => s.classList.remove("target"));
    drag.over = over;
    if (slot && !(drag.from === "slot" && over === drag.index)) slot.classList.add("target");
  }
}
function beginDrag(e) {
  const name = drag_name(press);
  const ghost = document.createElement("div");
  ghost.className = "drag-ghost";
  ghost.innerHTML = `<div class="num">${press.from === "bank" ? "From the bank" : "Moving"}</div><div class="slot-name">${esc(name)}</div>`;
  const startRect = press.el.getBoundingClientRect();
  ghost.style.width = startRect.width + "px";
  ghost.style.height = startRect.height + "px";
  ghost.style.left = e.clientX + "px";
  ghost.style.top = e.clientY + "px";
  document.body.appendChild(ghost);
  // Grow from a bank bar into a full square so it reads as a game tile while it's held.
  const ref = $(".slot");
  if (ref) { void ghost.offsetWidth; ghost.style.width = ref.offsetWidth + "px"; ghost.style.height = ref.offsetHeight + "px"; }
  if (press.from === "slot") press.el.style.opacity = ".35";
  document.body.classList.add("dragging");
  drag = { ...press, ghost, over: null, touch: !!press.holdOnly };
}
const drag_name = (p) => gameById(p.from === "bank" ? p.id : ev.board[p.index]).name;
function onPressEnd(e) {
  if (press && e.pointerId !== press.pid) return;
  if (drag && drag.touch) return; // touch drags end on touchend (below)
  if (press) clearTimeout(press.timer);
  stopListening();
  if (drag) finishDrag(e.type === "pointerup");
  press = null;
}
function stopListening() {
  window.removeEventListener("pointermove", onPressMove);
  window.removeEventListener("pointerup", onPressEnd);
  window.removeEventListener("pointercancel", onPressEnd);
}
function finishDrag(drop) {
  const { from, id, index, over, ghost } = drag;
  ghost.remove();
  document.body.classList.remove("dragging");
  drag = null;
  press = null;
  dragJustEnded = true; setTimeout(() => { dragJustEnded = false; }, 0); // swallow the click that follows a drag
  if (drop && over !== null) {
    if (from === "bank") place(id, over);
    else swap(index, over);
  } else renderBoard();
}
// Touch drags are tracked with touch events, which can stop the page scrolling under the finger.
window.addEventListener("touchmove", (e) => {
  if (!drag || !drag.touch) return;
  e.preventDefault();
  const t = e.touches[0];
  if (t) moveTo(t.clientX, t.clientY);
}, { passive: false });
const endTouch = (e) => { if (drag && drag.touch) { stopListening(); finishDrag(e.type === "touchend"); } };
window.addEventListener("touchend", endTouch);
window.addEventListener("touchcancel", endTouch);

/* ---------- Step 3: prep sheet ---------- */
function renderPrep() {
  const games = ev.board.map(gameById);
  const ctx = { teams: ev.teams.length };
  const supplies = buildSupplyList(games, ctx);
  const title = ev.name.trim() || "Game Night";
  app.innerHTML = `
    <div class="prep-head">
      <div>
        <h1 class="screen-title">Prep sheet: ${esc(title)}</h1>
        <div class="team-pills">${ev.teams.map((t) => { const c = colorOf(t); return `<span class="pill" style="background:${c.hex};color:${c.ink}">${esc(t.name)}</span>`; }).join("")}</div>
      </div>
      <div class="actions no-print" style="margin-top:0">
        <button class="btn" id="printBtn">Print</button>
        <button class="btn" id="unlockBtn">Change games</button>
        <button class="btn primary" disabled title="Coming in a later update">Start game night</button>
      </div>
    </div>

    <section class="prep-section">
      <h2>What to bring</h2>
      <table class="supply-table">
        <thead><tr><th scope="col">Item</th><th scope="col">Used for</th><th scope="col" style="text-align:right">How many</th></tr></thead>
        <tbody>
          ${supplies.map((s) => `<tr><td>${esc(s.item)}${s.note ? `<span class="note">${esc(s.note)}</span>` : ""}</td><td>${esc(s.usedBy.join(", "))}</td><td class="qty">${s.qty}</td></tr>`).join("")}
        </tbody>
      </table>
    </section>

    <section class="prep-section">
      <h2>Game by game</h2>
      <div class="game-cards">
        ${games.map((g, i) => {
          const c = describeContent(g, ev.teams.length);
          return `<article class="game-card">
            <div><span class="num">Game ${i + 1}</span><h3>${esc(g.name)}</h3></div>
            <p class="muted">${esc(g.toWin)}</p>
            ${c ? `<div><h4>Prepare: ${esc(c.label)}</h4><p>${esc(c.amount)}</p><p class="muted">Keep it fair: ${esc(c.fairness)}</p>
              ${c.example?.length ? `<p class="muted">Example: ${c.example.map(esc).join("; ")}</p>` : ""}</div>` : `<div><h4>Prepare</h4><p>Nothing to write ahead of time.</p></div>`}
            <div><h4>MC notes</h4><ul>${g.mcNotes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>
          </article>`;
        }).join("")}
      </div>
      <p class="soon no-print">Coming next: the app will generate fair words, scenes and prompts for each team, and "Start game night" will open the scoreboard.</p>
    </section>`;

  $("#printBtn").addEventListener("click", () => window.print());
  $("#unlockBtn").addEventListener("click", () => confirmUnlock(() => go("board")));
}

/* ---------- Dialogs ---------- */
function confirmDialog(title, body, okLabel, onOk) {
  const m = $("#modal");
  m.innerHTML = `<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgTitle">
    <h2 id="dlgTitle">${esc(title)}</h2><p>${esc(body)}</p>
    <div class="actions" style="margin-top:0"><button class="btn" id="dlgNo">Cancel</button><button class="btn primary" id="dlgYes">${esc(okLabel)}</button></div></div>`;
  m.hidden = false;
  const close = () => { m.hidden = true; m.innerHTML = ""; };
  $("#dlgNo").addEventListener("click", close);
  $("#dlgYes").addEventListener("click", () => { close(); onOk(); });
  m.addEventListener("click", (e) => { if (e.target === m) close(); }, { once: true });
  $("#dlgYes").focus();
}
function confirmUnlock(onOk) {
  confirmDialog("Unlock the board?", "You can swap games again. You'll need to lock in a full board to get a new prep sheet.", "Unlock", onOk);
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#modal").hidden) { $("#modal").hidden = true; $("#modal").innerHTML = ""; }
  if (e.key === "Escape" && selected) { selected = null; if (ev.step === "board") renderBoard(); }
});

/* ---------- Render ---------- */
function render() {
  renderSteps();
  if (ev.step === "board") renderBoard();
  else if (ev.step === "prep" && filledCount() === 9) renderPrep();
  else if (ev.step === "prep") go("board");
  else renderSetup();
}
render();
