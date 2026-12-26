/* openings.js: the openings trainer.
 *
 * Mounts on every [data-openings] element (layouts/_shortcodes/openings.html) and reads
 * its lines from #openings-lines, the JSON block that layouts/_partials/extend-head.html
 * writes from assets/data/openings/lines.json. Nothing is fetched except the drawings of
 * the pieces, and nothing is sent: how much of each line is known by heart is kept in the
 * reader's own browser (localStorage, key `openings-by-heart-1`).
 *
 * A line is a list of moves as [san, uci]. The page never judges chess: a move is right
 * when it is the next one of the line. scripts/openings/check.py checks that every line is
 * legal and written as it should be.
 */
(() => {
  const KEY = "openings-by-heart-1";
  const FILES = "abcdefgh";
  const NAMES = { k: "king", q: "queen", r: "rook", b: "bishop", n: "knight", p: "pawn" };
  const START = {};
  "rnbqkbnr".split("").forEach((p, i) => {
    START[FILES[i] + 8] = "b" + p;
    START[FILES[i] + 7] = "bp";
    START[FILES[i] + 2] = "wp";
    START[FILES[i] + 1] = "w" + p;
  });

  // The rook's trip when the king castles.
  const ROOK = { e1g1: "h1f1", e1c1: "a1d1", e8g8: "h8f8", e8c8: "a8d8" };
  const castles = (san) => san.startsWith("O-O");

  function play(board, [san, uci]) {
    const next = { ...board };
    const from = uci.slice(0, 2), to = uci.slice(2, 4);
    // En passant: a pawn that changes file onto an empty square takes the one beside it.
    if (next[from][1] === "p" && from[0] !== to[0] && !next[to]) delete next[to[0] + from[1]];
    next[to] = next[from];
    delete next[from];
    if (castles(san)) {
      const r = ROOK[uci];
      next[r.slice(2)] = next[r.slice(0, 2)];
      delete next[r.slice(0, 2)];
    }
    return next;
  }

  const make = (tag, props = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k in el && k !== "role") el[k] = v;
      else el.setAttribute(k, v);
    }
    el.append(...kids);
    return el;
  };

  function mount(root, lines) {
    const sprite = root.dataset.pieces || "";
    lines.forEach((l) => {
      l.boards = [START];
      l.moves.forEach((m) => l.boards.push(play(l.boards[l.boards.length - 1], m)));
      l.total = l.moves.filter((_, p) => (p % 2 === 0) === (l.side === "white")).length;
    });

    let mem = {};
    try { mem = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* private mode */ }
    const known = (l) => Math.min(mem[l.code] || 0, l.total);

    // ply: moves on the board. queue: the missed moves still to be played again, or null.
    const st = { line: 0, ply: 0, mode: "walk", missed: [], wrong: 0, right: 0, queue: null, letters: false, done: false };
    let sel = "", focus = "", timer = 0, shown = null, drag = null, dropped = null;

    const line = () => lines[st.line];
    const mine = (p) => (p % 2 === 0) === (line().side === "white");
    const count = (p) => (p >> 1) + 1 + (p % 2 ? "..." : ".");
    const label = (p) => count(p) + line().moves[p][0];
    const flipped = () => line().side === "black";

    /* The page */
    const button = (text, fn, cls = "") => make("button", { type: "button", className: "ob-btn " + cls, textContent: text, onclick: fn });
    const name = make("h3", { className: "ob-name" });
    const base = make("p", { className: "ob-base" });
    const plan = make("p", { className: "ob-plan" });
    const board = make("div", { className: "ob-board", role: "group" });
    const track = make("div", { className: "ob-track", "aria-hidden": "true" }, make("i"));
    const say = make("p", { className: "ob-say", role: "status" });
    const heard = make("p", { className: "ob-sr", role: "status" });
    const back = button("Back", () => go(st.ply - 1));
    const next = button("Next", () => go(st.ply + 1));
    const start = button("", () => (st.mode === "walk" ? begin() : (reset("walk"), draw())), "ob-go");
    const other = button("Next line", () => pick((st.line + 1) % lines.length));
    const look = button("Letters", () => { st.letters = !st.letters; draw(say.textContent, say.className.includes("bad")); }, "ob-look");
    const moves = make("div", { className: "ob-moves", role: "group", "aria-label": "Moves of the line" });
    const tally = make("p", { className: "ob-tally" });
    const list = make("div", { className: "ob-list", role: "group", "aria-label": "Lines" });
    root.replaceChildren(
      make("div", { className: "ob-app" },
        make("div", { className: "ob-main" }, name, base, plan, board, track, heard, say,
          make("div", { className: "ob-bar" }, back, next, start, other, look), moves),
        make("div", { className: "ob-side" }, make("p", { className: "ob-h" }, "Pick a line"), tally, list)));

    const squares = {};
    for (let i = 0; i < 64; i++) {
      const b = make("button", { type: "button", className: "ob-sq" });
      board.append(b);
    }

    /* Drawing */
    function lay() {
      // Which square each of the 64 buttons is, from the reader's side of the board.
      if (shown === flipped()) return;
      shown = flipped();
      [...board.children].forEach((b, i) => {
        const r = shown ? (i >> 3) + 1 : 8 - (i >> 3), c = shown ? 7 - (i % 8) : i % 8, s = FILES[c] + r;
        squares[s] = b;
        b.dataset.sq = s;
        b.dataset.rank = i % 8 ? "" : r;
        b.dataset.file = i > 55 ? FILES[c] : "";
        b.classList.toggle("ob-dark", (c + r) % 2 === 1);
      });
      board.setAttribute("aria-label", `Board, seen from ${line().side === "white" ? "White" : "Black"}'s side. Arrow keys move between squares.`);
    }

    function draw(msg, bad) {
      const l = line(), pos = l.boards[st.ply], walk = st.mode === "walk";
      lay();
      const last = st.ply ? l.moves[st.ply - 1][1] : "";
      const hint = !walk && st.wrong > 1 ? l.moves[st.ply][1].slice(0, 2) : "";
      const turn = !walk && mine(st.ply) && st.ply < l.moves.length;
      if (!focus || !squares[focus]) focus = shown ? "e7" : "e2";
      board.classList.toggle("ob-letters", st.letters);
      for (const [s, b] of Object.entries(squares)) {
        const x = pos[s], key = x ? x + st.letters : "" + st.letters;
        b.classList.toggle("ob-last", !!last && (last.slice(0, 2) === s || last.slice(2, 4) === s));
        b.classList.toggle("ob-sel", sel === s);
        b.classList.toggle("ob-hint", hint === s);
        b.classList.toggle("ob-own", turn && !!x && x[0] === l.side[0]);
        b.tabIndex = s === focus ? 0 : -1;
        b.setAttribute("aria-label", s + (x ? `, ${x[0] === "w" ? "white" : "black"} ${NAMES[x[1]]}` : ", empty") + (sel === s ? ", selected" : hint === s ? ", move this piece" : ""));
        if (b.dataset.has === key) continue;
        b.dataset.has = key;
        b.innerHTML = st.letters
          ? `<span class="ob-x">${x ? (x[0] === "w" ? x[1].toUpperCase() : x[1]) : "·"}</span>`
          : x ? `<svg class="ob-x" viewBox="0 0 45 45" aria-hidden="true"><use href="${sprite}#ob-${x}"/></svg>` : "";
      }

      name.replaceChildren(make("span", { className: "ob-code" }, l.code), " " + l.name);
      base.replaceChildren(make("strong", {}, "Everything starts from " + written(0, l.base.plies) + ". "), l.base.text);
      plan.textContent = "The plan: " + l.plan[0].toLowerCase() + l.plan.slice(1);
      track.firstChild.style.width = (100 * st.ply) / l.moves.length + "%";
      const text = msg ?? note();
      if (say.textContent !== text) say.textContent = text;
      say.className = "ob-say" + (bad ? " ob-bad" : st.done === "all" ? " ob-won" : "");

      // Walking through the line, each move is said aloud to a screen reader.
      const spoken = walk && st.ply && !st.done ? `${label(st.ply - 1)}, ${NAMES[pos[last.slice(2, 4)][1]]} to ${last.slice(2, 4)}` : "";
      if (heard.textContent !== spoken) heard.textContent = spoken;

      const ended = walk && st.ply === l.moves.length;
      back.hidden = next.hidden = !walk || !!st.done;
      back.disabled = !st.ply;
      next.disabled = ended;
      other.hidden = !st.done;
      start.textContent = !walk ? "Stop" : st.done ? "Play again" : "Play from memory";
      look.textContent = st.letters ? "Pieces" : "Letters";
      look.setAttribute("aria-label", st.letters ? "Show pieces on the board" : "Show letters on the board");

      const upto = walk ? l.moves.length : st.queue ? 0 : st.ply;
      const onMove = moves.contains(document.activeElement);
      moves.replaceChildren();
      for (let p = 0; p < upto; p++) {
        if (p === l.base.plies) moves.append(make("span", { className: "ob-cut", title: "The opening ends here and the variation begins" }));
        if (p % 2 === 0) moves.append(make("span", { className: "ob-n" }, (p >> 1) + 1 + "."));
        const b = make("button", { type: "button", className: "ob-move", textContent: l.moves[p][0], disabled: !walk, onclick: () => go(p + 1) });
        b.setAttribute("aria-label", label(p));
        if (st.ply === p + 1) b.setAttribute("aria-current", "true");
        moves.append(b);
        if (onMove && st.ply === p + 1) b.focus({ preventScroll: true });
      }

      const learnt = lines.filter((x) => known(x) === x.total).length;
      tally.textContent = learnt === lines.length ? `All ${lines.length} by heart.` : `${learnt} of ${lines.length} by heart.`;
      if (!list.children.length) lines.forEach((x, i) => list.append(make("button", { type: "button", className: "ob-line", onclick: () => pick(i) })));
      lines.forEach((x, i) => {
        const b = list.children[i], k = known(x);
        b.replaceChildren(
          make("b", {}, x.code),
          make("span", { className: "ob-t" }, x.name, ...(x.extra ? [make("small", {}, "Extra")] : [])),
          make("span", { className: "ob-k" }, x.code in mem ? (k === x.total ? "By heart" : `${k} of ${x.total}`) : "New"),
          make("i", { style: `width:${(100 * k) / x.total}%` }));
        if (i === st.line) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
      });
    }

    const written = (a, z) => line().moves.slice(a, z).map((m, i) => ((a + i) % 2 ? "" : (a + i) / 2 + 1 + ".") + m[0]).join(" ");

    function note() {
      const l = line();
      if (!st.ply) return `You play ${l.side === "white" ? "White" : "Black"}. Press Next to walk through the line, then play it from memory.`;
      if (st.ply === l.moves.length) return l.after;
      let t = "";
      for (const k in l.notes) if (+k <= st.ply) t = l.notes[k];
      return t || "The first moves are the opening itself. The variation begins after them.";
    }

    /* A piece slides from where it was to where it is, unless the device asks for less motion. */
    function slide(from, to) {
      const a = squares[from], b = squares[to], x = b && b.querySelector(".ob-x");
      if (!x || !x.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const p = a.getBoundingClientRect(), q = b.getBoundingClientRect();
      b.classList.add("ob-top");
      const an = x.animate([{ transform: `translate(${p.left - q.left}px,${p.top - q.top}px)` }, { transform: "none" }], { duration: 190, easing: "ease-out" });
      an.onfinish = an.oncancel = () => b.classList.remove("ob-top");
    }
    function slideMove(p, reverse) {
      const [san, uci] = line().moves[p];
      for (const m of castles(san) ? [uci, ROOK[uci]] : [uci]) {
        const a = m.slice(0, 2), b = m.slice(2, 4);
        if (reverse) slide(b, a); else slide(a, b);
      }
    }

    /* Walking */
    function reset(mode) {
      clearTimeout(timer);
      sel = "";
      Object.assign(st, { ply: 0, mode, missed: [], wrong: 0, right: 0, queue: null, done: false });
    }
    function pick(i) {
      st.line = i;
      focus = "";
      reset("walk");
      draw();
      const top = root.getBoundingClientRect().top;
      if (top < 0 || root.querySelector(".ob-side").getBoundingClientRect().top > board.getBoundingClientRect().bottom)
        root.scrollIntoView({ block: "start" });
    }
    function go(p) {
      if (st.mode !== "walk" || p < 0 || p > line().moves.length) return;
      const from = st.ply;
      st.ply = p;
      st.done = false;
      // A button that is about to be disabled would drop the keyboard's place.
      const had = document.activeElement;
      draw();
      if (p === from + 1) slideMove(from); else if (p === from - 1) slideMove(p, true);
      if (had === next && next.disabled) start.focus(); else if (had === back && back.disabled) next.focus();
    }

    /* Playing from memory */
    function begin() { reset("play"); step(); }
    function ask() {
      sel = "";
      const them = line().side === "white" ? "Black" : "White";
      draw((st.queue ? `Move ${(st.ply >> 1) + 1} again. ` : st.ply ? `${them} played ${label(st.ply - 1)}. ` : "") +
        "Your move." + (st.ply < 2 ? " Tap or drag the piece to its square." : ""));
    }
    function step() {
      clearTimeout(timer);
      if (st.ply >= line().moves.length) return finish();
      if (mine(st.ply)) return ask();
      draw("...");
      timer = setTimeout(() => {
        const p = st.ply++;
        if (st.ply >= line().moves.length) finish(); else step();
        if (st.ply === p + 1) slideMove(p);
      }, 420);
    }
    function finish() {
      const l = line();
      mem[l.code] = Math.max(mem[l.code] || 0, st.right);
      try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* private mode */ }
      if (st.missed.length) {
        const n = st.missed.length;
        st.queue = st.missed;
        st.missed = [];
        st.wrong = 0;
        st.ply = st.queue.shift();
        return draw(`${st.right} of ${l.total} from memory. Now the ${n === 1 ? "move" : n + " moves"} you missed, starting with move ${(st.ply >> 1) + 1}.`);
      }
      end("all", `By heart: all ${l.total} moves from memory. ${l.after}`);
    }
    function end(how, msg) {
      const p = st.ply;
      reset("walk");
      st.ply = p;
      st.done = how;
      draw(msg);
      if (root.contains(document.activeElement)) start.focus({ preventScroll: true });
    }
    function right(quiet) {
      const p = st.ply;
      if (st.queue) {
        if (st.wrong) st.queue.push(p);
        st.wrong = 0;
        if (!st.queue.length) {
          st.ply = p + 1;
          end("some", "Good, you have them all now. Play it again to raise your count.");
          if (!quiet) slideMove(p);
          return;
        }
        st.ply = st.queue.shift();
        return ask();
      }
      if (!st.wrong) st.right++;
      st.wrong = 0;
      st.ply++;
      step();
      if (!quiet && st.ply === p + 1) slideMove(p);
    }
    function tap(s, quiet) {
      if (st.mode !== "play" || !mine(st.ply) || st.ply >= line().moves.length) return;
      const [san, uci] = line().moves[st.ply], x = line().boards[st.ply][s];
      const own = x && x[0] === line().side[0];
      // Castling can also be played by putting the king on its own rook.
      const rook = own && x[1] === "r" && sel && line().boards[st.ply][sel][1] === "k";
      if (!sel || (own && !rook)) {
        if (!own) return;
        sel = sel === s ? "" : s;
        return draw(say.textContent, say.className.includes("bad"));
      }
      const to = rook && castles(san) && ROOK[uci].startsWith(s) ? uci.slice(2) : s, ok = sel + to === uci;
      sel = "";
      if (ok) return right(quiet);
      if (!st.wrong && !st.queue) st.missed.push(st.ply);
      st.wrong++;
      draw(st.wrong > 2 ? `It is ${label(st.ply)}. Play it to go on.` : st.wrong === 2 ? "Not this one. The piece to move is marked." : "Not this one. Try again.", true);
    }

    /* Hands: a tap, a drag or the keyboard */
    const at = (x, y) => {
      const r = board.getBoundingClientRect(), c = Math.floor((8 * (x - r.left)) / r.width), w = Math.floor((8 * (y - r.top)) / r.height);
      return c >= 0 && c < 8 && w >= 0 && w < 8 ? board.children[w * 8 + c].dataset.sq : "";
    };
    board.addEventListener("click", (e) => {
      const b = e.target.closest(".ob-sq");
      if (!b) return;
      // A finger that wobbles ends a short drag and is then reported as a click as well.
      if (dropped && dropped.s === b.dataset.sq && Date.now() - dropped.at < 350) { dropped = null; return; }
      focus = b.dataset.sq;
      tap(focus);
    });
    board.addEventListener("pointerdown", (e) => {
      const b = e.target.closest(".ob-own");
      if (b && !e.button && e.isPrimary !== false) drag = { b, s: b.dataset.sq, x: e.clientX, y: e.clientY, on: false };
    });
    addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) {
        if (Math.hypot(dx, dy) < 6) return;
        drag.on = true;
        if (sel !== drag.s) { sel = ""; tap(drag.s); }
        drag.b.classList.add("ob-top", "ob-drag");
      }
      const x = drag.b.querySelector(".ob-x");
      if (x) x.style.transform = `translate(${dx}px,${dy}px)`;
    });
    const drop = (e) => {
      if (!drag) return;
      const d = drag;
      drag = null;
      if (!d.on) return;
      const x = d.b.querySelector(".ob-x");
      if (x) x.style.transform = "";
      d.b.classList.remove("ob-top", "ob-drag");
      dropped = { s: d.s, at: Date.now() };
      const s = e.type === "pointerup" ? at(e.clientX, e.clientY) : "";
      if (s && s !== d.s) { focus = s; tap(s, true); }
    };
    addEventListener("pointerup", drop);
    addEventListener("pointercancel", drop);

    board.addEventListener("keydown", (e) => {
      const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[e.key];
      if (e.key === "Escape" && sel) { sel = ""; draw(say.textContent); }
      if (!d || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      const i = [...board.children].indexOf(document.activeElement), j = i + d;
      if (i < 0 || j < 0 || j > 63 || (Math.abs(d) === 1 && i >> 3 !== j >> 3)) return;
      board.children[i].tabIndex = -1;
      board.children[j].tabIndex = 0;
      focus = board.children[j].dataset.sq;
      board.children[j].focus();
    });
    root.addEventListener("keydown", (e) => {
      if (st.mode !== "walk" || e.altKey || e.ctrlKey || e.metaKey || board.contains(e.target)) return;
      const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (d) { e.preventDefault(); go(st.ply + d); }
    });

    draw();
  }

  const boot = () => {
    const data = document.getElementById("openings-lines");
    if (!data) return;
    document.querySelectorAll("[data-openings]").forEach((root) => mount(root, JSON.parse(data.textContent)));
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
