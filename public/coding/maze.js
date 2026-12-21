/* freenetsave coding basics: guide the fox through a maze with blocks. Runs on this device; nothing is saved or sent.
   Level format in the page: <div class="mz" data-map="#######|#F..*G#|#######" data-dir="E" data-blocks="fwd,left,right,repeat,ifwall,until" data-max="8" data-title="..."></div>
   F fox · G goal (carrot) · * star to collect · # wall · . path.  (c) freenetsave.com */
(function () {
  "use strict";
  var DIRS = { N: [0, -1], E: [1, 0], S: [0, 1], W: [-1, 0] }, ORDER = ["N", "E", "S", "W"], ROT = { N: 0, E: 90, S: 180, W: 270 };
  var NAMES = {
    fwd: ["⬆️", "Move forward"], left: ["↩️", "Turn left"], right: ["↪️", "Turn right"],
    rep: ["🔁", "Repeat"], end: ["⏹️", "End repeat"], ifwall: ["🧱", "If wall ahead, turn right"], ifwallL: ["🧱", "If wall ahead, turn left"],
    until: ["🎯", "Repeat until the carrot"], uend: ["⏹️", "End"]
  };
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }

  function Maze(host, idx) {
    var rows = host.getAttribute("data-map").split("|"), H = rows.length, Wd = rows[0].length;
    var allow = (host.getAttribute("data-blocks") || "fwd,left,right").split(","), max = +host.getAttribute("data-max") || 0;
    var start = null, goal = null, stars0 = [];
    for (var y = 0; y < H; y++) for (var x = 0; x < Wd; x++) { var ch = rows[y][x]; if (ch === "F") start = [x, y]; if (ch === "G") goal = [x, y]; if (ch === "*") stars0.push(x + "," + y); }
    var dir0 = host.getAttribute("data-dir") || "E";
    var prog = [], running = false, key = "fns_maze_" + location.pathname + "_" + idx, repN = 3;
    host.innerHTML = "";
    var head = el("div", "mz-head", "<b>" + (host.getAttribute("data-title") || "Level " + (idx + 1)) + "</b><span></span>");
    var board = el("div", "mz-board"); board.style.gridTemplateColumns = "repeat(" + Wd + ",1fr)"; board.style.aspectRatio = Wd + "/" + H;
    var cells = [];
    for (y = 0; y < H; y++) for (x = 0; x < Wd; x++) { var c = el("div", "mz-c" + (rows[y][x] === "#" ? " wall" : "")); cells.push(c); board.appendChild(c); }
    var fox = el("div", "mz-fox", '<span class="mz-f">🦊</span><span class="mz-a">➤</span>'), car = el("div", "mz-goal", "🥕");
    board.appendChild(car); board.appendChild(fox);
    var pal = el("div", "mz-pal"), list = el("ol", "mz-prog"), ctrl = el("div", "mz-ctrl"), msg = el("div", "mz-msg");
    var runB = el("button", "mz-run", "▶ Run"), undoB = el("button", "mz-btn", "⌫ Undo"), clrB = el("button", "mz-btn", "Clear");
    runB.type = undoB.type = clrB.type = "button";
    allow.forEach(function (k) {
      if (k === "repeat") {
        var wrap = el("span", "mz-repw"), minus = el("button", "mz-n", "−"), lab = el("span", "mz-nl", "×" + repN), plus = el("button", "mz-n", "+"), b = el("button", "mz-blk rep", "🔁 Repeat");
        minus.type = plus.type = b.type = "button";
        minus.onclick = function () { repN = Math.max(2, repN - 1); lab.textContent = "×" + repN; };
        plus.onclick = function () { repN = Math.min(9, repN + 1); lab.textContent = "×" + repN; };
        b.onclick = function () { add({ k: "rep", n: repN }); };
        wrap.appendChild(b); wrap.appendChild(minus); wrap.appendChild(lab); wrap.appendChild(plus); pal.appendChild(wrap);
        var e = el("button", "mz-blk end", "⏹️ End repeat"); e.type = "button"; e.onclick = function () { add({ k: "end" }); }; pal.appendChild(e);
      } else if (k === "until") {
        var u = el("button", "mz-blk rep", "🎯 Repeat until the carrot"); u.type = "button"; u.onclick = function () { add({ k: "until" }); }; pal.appendChild(u);
        var ue = el("button", "mz-blk end", "⏹️ End"); ue.type = "button"; ue.onclick = function () { add({ k: "uend" }); }; pal.appendChild(ue);
      } else {
        var bb = el("button", "mz-blk " + k, NAMES[k][0] + " " + NAMES[k][1]); bb.type = "button"; bb.onclick = function () { add({ k: k }); }; pal.appendChild(bb);
      }
    });
    ctrl.appendChild(runB); ctrl.appendChild(undoB); ctrl.appendChild(clrB);
    var left = el("div", "mz-l"), right = el("div", "mz-r");
    left.appendChild(board); right.appendChild(el("p", "mz-lab", "Tap blocks to build your program:")); right.appendChild(pal);
    right.appendChild(el("p", "mz-lab", "Your program:")); right.appendChild(list); right.appendChild(ctrl); right.appendChild(msg);
    var body = el("div", "mz-body"); body.appendChild(left); body.appendChild(right);
    host.appendChild(head); host.appendChild(body);
    var py = el("details", "mz-py", "<summary>See this program in Python</summary><pre></pre>"); host.appendChild(py);

    var state;
    function reset() { state = { x: start[0], y: start[1], d: dir0, stars: stars0.slice(), steps: 0 }; place(true); drawStars(); }
    function drawStars() { cells.forEach(function (c, i) { var sx = i % Wd, sy = Math.floor(i / Wd); c.classList.toggle("star", state.stars.indexOf(sx + "," + sy) >= 0); c.textContent = state.stars.indexOf(sx + "," + sy) >= 0 ? "⭐" : ""; }); }
    function place(now) {
      var w = 100 / Wd, h = 100 / H;
      fox.style.transition = now ? "none" : "";
      fox.style.left = state.x * w + "%"; fox.style.top = state.y * h + "%"; fox.style.width = w + "%"; fox.style.height = h + "%";
      fox.querySelector(".mz-a").style.transform = "rotate(" + (ROT[state.d] - 90) + "deg)";
      car.style.left = goal[0] * w + "%"; car.style.top = goal[1] * h + "%"; car.style.width = w + "%"; car.style.height = h + "%";
    }
    function depth(upto) { var d = 0; for (var i = 0; i < upto; i++) { if (prog[i].k === "rep" || prog[i].k === "until") d++; if (prog[i].k === "end" || prog[i].k === "uend") d--; } return d; }
    function count() { return prog.filter(function (p) { return p.k !== "end" && p.k !== "uend"; }).length; }
    function add(p) { if (running) return; if (prog.length >= 40) return; prog.push(p); draw(); }
    function draw() {
      list.innerHTML = "";
      if (!prog.length) list.appendChild(el("li", "mz-empty", "Empty. Tap a block above."));
      prog.forEach(function (p, i) {
        var d = depth(i) - ((p.k === "end" || p.k === "uend") ? 1 : 0);
        var li = el("li", "mz-pi " + p.k, NAMES[p.k][0] + " " + (p.k === "rep" ? "Repeat " + p.n + " times" : NAMES[p.k][1]));
        li.style.marginLeft = (d * 22) + "px"; li.title = "Tap to remove"; li.onclick = function () { if (running) return; prog.splice(i, 1); draw(); };
        list.appendChild(li);
      });
      var n = count();
      head.querySelector("span").textContent = max ? "Blocks used: " + n + " · ⭐⭐⭐ with " + max + " or fewer" : "Blocks used: " + n;
      py.querySelector("pre").textContent = toPy();
    }
    function toPy() {
      var out = [], ind = 0, sp = function () { return new Array(ind + 1).join("    "); };
      prog.forEach(function (p) {
        if (p.k === "fwd") out.push(sp() + "move_forward()");
        else if (p.k === "left") out.push(sp() + "turn_left()");
        else if (p.k === "right") out.push(sp() + "turn_right()");
        else if (p.k === "ifwall") { out.push(sp() + "if wall_ahead():"); out.push(sp() + "    turn_right()"); }
        else if (p.k === "ifwallL") { out.push(sp() + "if wall_ahead():"); out.push(sp() + "    turn_left()"); }
        else if (p.k === "rep") { out.push(sp() + "for i in range(" + p.n + "):"); ind++; }
        else if (p.k === "until") { out.push(sp() + "while not at_carrot():"); ind++; }
        else if ((p.k === "end" || p.k === "uend") && ind > 0) ind--;
      });
      return out.length ? out.join("\n") : "# Add blocks to see the Python code";
    }
    /* turn the block list into steps */
    function compile() {
      var stack = [{ body: [] }];
      for (var i = 0; i < prog.length; i++) {
        var p = prog[i];
        if (p.k === "rep" || p.k === "until") { var b = { k: p.k, n: p.n, body: [] }; stack[stack.length - 1].body.push(b); stack.push(b); }
        else if (p.k === "end" || p.k === "uend") { if (stack.length < 2) return { err: "There is an End block without a Repeat above it." }; var top = stack.pop(); if ((p.k === "end") !== (top.k === "rep")) return { err: "Each Repeat needs its own End block. Check which End goes with which Repeat." }; }
        else stack[stack.length - 1].body.push({ k: p.k });
      }
      if (stack.length > 1) return { err: "A Repeat block has no End. Add an End block after the blocks you want to repeat." };
      return { body: stack[0].body };
    }
    function wallAt(x, y) { return x < 0 || y < 0 || x >= Wd || y >= H || rows[y][x] === "#"; }
    function sayMsg(h, cls) { msg.className = "mz-msg " + (cls || ""); msg.innerHTML = h; }
    runB.onclick = function () {
      if (running) return;
      var c = compile(); if (c.err) { sayMsg("⚠️ " + c.err, "no"); return; }
      if (!prog.length) { sayMsg("Add some blocks first.", "no"); return; }
      reset(); running = true; runB.disabled = true; sayMsg("Running…", "");
      var acts = [], guard = 0, fail = null;
      /* simulate first, then animate */
      var s = { x: state.x, y: state.y, d: state.d, stars: state.stars.slice() };
      function step(k) {
        if (fail || guard++ > 400) { if (!fail) fail = "The fox walked too long. Is there a Repeat that never ends?"; return; }
        if (k === "fwd") { var v = DIRS[s.d], nx = s.x + v[0], ny = s.y + v[1]; if (wallAt(nx, ny)) { acts.push({ t: "bump" }); fail = "Bonk! The fox walked into a wall."; return; } s.x = nx; s.y = ny; var si = s.stars.indexOf(nx + "," + ny); if (si >= 0) s.stars.splice(si, 1); acts.push({ t: "move", x: nx, y: ny, d: s.d, stars: s.stars.slice() }); }
        else if (k === "left" || k === "right") { var o = ORDER.indexOf(s.d); s.d = ORDER[(o + (k === "left" ? 3 : 1)) % 4]; acts.push({ t: "turn", x: s.x, y: s.y, d: s.d, stars: s.stars.slice() }); }
        else if (k === "ifwall" || k === "ifwallL") { var w = DIRS[s.d]; if (wallAt(s.x + w[0], s.y + w[1])) step(k === "ifwall" ? "right" : "left"); }
      }
      function runList(body) {
        for (var i = 0; i < body.length && !fail; i++) {
          var b = body[i];
          if (b.k === "rep") { for (var r = 0; r < b.n && !fail; r++) runList(b.body); }
          else if (b.k === "until") { var g = 0; while (!(s.x === goal[0] && s.y === goal[1]) && !fail) { runList(b.body); if (++g > 60) { fail = "The fox walked too long without reaching the carrot."; } } }
          else step(b.k);
        }
      }
      runList(c.body);
      var i = 0;
      (function next() {
        if (i < acts.length) {
          var a = acts[i++];
          if (a.t === "bump") { fox.classList.add("bump"); setTimeout(function () { fox.classList.remove("bump"); next(); }, 450); return; }
          state.x = a.x; state.y = a.y; state.d = a.d; state.stars = a.stars; place(false); drawStars();
          setTimeout(next, 330); return;
        }
        running = false; runB.disabled = false;
        var atGoal = s.x === goal[0] && s.y === goal[1];
        if (fail) { sayMsg("❌ " + fail + " Change your blocks and try again.", "no"); return; }
        if (!atGoal) { sayMsg("❌ The fox stopped before the carrot. Add more blocks.", "no"); return; }
        if (s.stars.length) { sayMsg("⭐ The fox reached the carrot, but missed " + s.stars.length + " star" + (s.stars.length > 1 ? "s" : "") + ". Collect them all.", "no"); return; }
        var n = count(), st = !max || n <= max ? 3 : n <= max + 2 ? 2 : 1;
        sayMsg("✅ <b>You did it!</b> " + "⭐⭐⭐".slice(0, st * 1) + (st < 3 ? " Can you do it with " + max + " blocks or fewer?" : " Perfect."), "ok");
        host.classList.add("mz-ok");
        try { var sv = JSON.parse(localStorage.getItem("fns_maze") || "{}"); sv[key] = Math.max(sv[key] || 0, st); localStorage.setItem("fns_maze", JSON.stringify(sv)); } catch (x) {}
      })();
    };
    undoB.onclick = function () { if (running) return; prog.pop(); draw(); };
    clrB.onclick = function () { if (running) return; prog = []; draw(); reset(); sayMsg("", ""); };
    /* a program to start with (used by "Fix the bug"): f l r w v, rN( ... ), u( ... ) */
    var pre = host.getAttribute("data-start");
    if (pre) {
      var st = [];
      for (var i = 0; i < pre.length; i++) {
        var ch = pre[i];
        if (ch === "r" && /\d/.test(pre[i + 1] || "")) { var j = i + 1; while (/\d/.test(pre[j])) j++; prog.push({ k: "rep", n: +pre.slice(i + 1, j) }); st.push("end"); i = j; }
        else if (ch === "u") { prog.push({ k: "until" }); st.push("uend"); i++; }
        else if (ch === ")") prog.push({ k: st.pop() });
        else prog.push({ k: { f: "fwd", l: "left", r: "right", w: "ifwall", v: "ifwallL" }[ch] });
      }
    }
    reset(); draw();
    try { var sv = JSON.parse(localStorage.getItem("fns_maze") || "{}"); if (sv[key]) { host.classList.add("mz-ok"); sayMsg("✅ You finished this level before (" + "⭐⭐⭐".slice(0, sv[key]) + "). Play again if you like.", "ok"); } } catch (x) {}
  }
  document.querySelectorAll(".mz").forEach(function (h, i) { new Maze(h, i); });
})();
