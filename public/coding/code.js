/* freenetsave coding lessons: code boxes with Run, examples, challenges with checks, quick quiz.
   Everything runs on this device. Nothing you type is saved or sent. (c) freenetsave.com */
(function () {
  "use strict";
  var W = null, busy = false, ready = false, timer = null, cur = null;

  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }

  /* friendly words for common Python errors */
  function friendly(msg) {
    var lines = String(msg).trim().split("\n"), last = lines[lines.length - 1] || "", ln = null;
    for (var i = 0; i < lines.length; i++) { var m = lines[i].match(/File "your_code\.py", line (\d+)/); if (m) ln = +m[1]; }
    var tip = "";
    if (/NameError: name '([^']+)' is not defined/.test(last)) tip = "Python does not know the word <b>" + esc(RegExp.$1) + "</b>. If it is text, put it in quotes, like \"" + esc(RegExp.$1) + "\". Check the spelling too.";
    else if (/unterminated string|EOL while scanning|unterminated triple/.test(last)) tip = "A quote is missing. Text needs a quote at the start and at the end.";
    else if (/was never closed|unexpected EOF|'\(' was never closed/.test(last)) tip = "A bracket is not closed. Every ( needs a ).";
    else if (/IndentationError|unexpected indent/.test(last)) tip = "The spaces at the start of a line are wrong. Lines in the same block need the same spaces.";
    else if (/invalid syntax/.test(last)) tip = "Python could not read this line. Check quotes, brackets and commas.";
    else if (/TypeError: can only concatenate str/.test(last)) tip = "You tried to join text and a number with +. Use a comma in print(), or str(number).";
    else if (/ZeroDivisionError/.test(last)) tip = "You divided by zero. That is not allowed.";
    else if (/EOFError/.test(last)) tip = "Your program asked for input(). Type the answers in the input box, one per line.";
    return { line: ln, last: last, tip: tip };
  }

  function worker() {
    if (W) return W;
    W = new Worker("/coding/py-worker.js?v=2", { type: "module" });
    W.onmessage = function (e) {
      var d = e.data, c = cur;
      if (!c) return;
      if (d.t === "status" && d.m === "loading") c.say("Starting Python… the first time takes a few seconds.");
      else if (d.t === "status" && d.m === "ready") ready = true;
      else if (d.t === "start") { c.say(""); startTimer(); }
      else if (d.t === "out") c.add(d.raw ? d.m : d.m + "\n", "");
      else if (d.t === "echo") c.add(d.m, "echo");
      else if (d.t === "err") c.add(d.m + "\n", "err");
      else if (d.t === "error") c.error(d.m);
      else if (d.t === "done") finish();
    };
    W.onerror = function () { if (cur) cur.error("Python could not start on this device. Try another browser, like Chrome or Safari."); finish(); };
    return W;
  }
  function startTimer() { clearTimeout(timer); timer = setTimeout(function () { stop("Your program ran for more than 10 seconds, so it was stopped. A loop that never ends is the usual reason."); }, 10000); }
  function stop(why) { if (W) { W.terminate(); W = null; ready = false; } if (cur && why) cur.error(why, true); finish(); }
  function finish() { clearTimeout(timer); busy = false; var c = cur; cur = null; if (c) c.done(); }

  /* one code box */
  function Box(host) {
    var start = host.getAttribute("data-start") || "", given = host.getAttribute("data-input"), self = this;
    host.innerHTML = "";
    var bar = el("div", "cb-bar"), run = el("button", "cb-run", "▶ Run"), rst = el("button", "cb-rst", "Reset");
    run.type = rst.type = "button";
    var ta = el("textarea", "cb-ed");
    ta.value = start; ta.spellcheck = false; ta.setAttribute("autocapitalize", "off"); ta.setAttribute("autocomplete", "off"); ta.setAttribute("autocorrect", "off");
    ta.setAttribute("aria-label", "Your Python code");
    var inp = el("div", "cb-in"); inp.hidden = true;
    inp.innerHTML = '<label>Input for your program <span>(one answer per line)</span><textarea class="cb-inp" rows="2" spellcheck="false" autocapitalize="off"></textarea></label>';
    var out = el("pre", "cb-out"); out.setAttribute("aria-live", "polite");
    var msg = el("div", "cb-msg");
    bar.appendChild(run); bar.appendChild(rst);
    host.appendChild(ta); host.appendChild(inp); host.appendChild(bar); host.appendChild(msg); host.appendChild(out);
    var inpTa = inp.querySelector("textarea"); if (given != null) inpTa.value = given;
    function grow() { ta.style.height = "auto"; ta.style.height = Math.max(110, ta.scrollHeight + 4) + "px"; inp.hidden = given == null && !/\binput\s*\(/.test(ta.value); inpTa.rows = Math.min(6, Math.max(2, inpTa.value.split("\n").length)); }
    ta.addEventListener("input", grow);
    ta.addEventListener("keydown", function (e) {
      if (e.key === "Tab") { e.preventDefault(); var s = ta.selectionStart; ta.setRangeText("    ", s, ta.selectionEnd, "end"); grow(); }
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run.click(); }
    });
    this.text = ""; this.errText = "";
    this.say = function (t) { msg.textContent = t; msg.className = "cb-msg" + (t ? " on" : ""); };
    this.add = function (t, cls) { if (cls) { var s = el("span", cls); s.textContent = t; out.appendChild(s); if (cls === "echo") self.text += t; } else { out.appendChild(document.createTextNode(t)); self.text += t; } out.hidden = false; };
    this.error = function (m, plain) {
      self.errText = m;
      var f = plain ? { last: m, tip: "", line: null } : friendly(m);
      var box = el("div", "cb-err", "<b>⚠️ " + (f.line ? "Problem on line " + f.line : "Problem") + "</b><code>" + esc(f.last) + "</code>" + (f.tip ? "<span>💡 " + f.tip + "</span>" : ""));
      out.appendChild(box); out.hidden = false;
    };
    this.done = function () { run.textContent = "▶ Run"; run.classList.remove("stop"); if (!self.text && !self.errText && !out.textContent) { out.textContent = "(Your program ran, but it printed nothing.)"; } host.dispatchEvent(new CustomEvent("ran", { detail: { out: self.text, err: self.errText, code: ta.value } })); };
    run.onclick = function () {
      if (busy && cur === self) { stop("Stopped."); return; }
      if (busy) return;
      busy = true; cur = self; self.text = ""; self.errText = ""; out.innerHTML = ""; out.hidden = true;
      run.textContent = "■ Stop"; run.classList.add("stop");
      worker().postMessage({ code: ta.value, input: (inp.querySelector("textarea") || {}).value || "" });
    };
    rst.onclick = function () { ta.value = start; if (given != null) inpTa.value = given; out.innerHTML = ""; out.hidden = true; self.say(""); grow(); };
    this.set = function (code, input) { ta.value = code; if (input != null) { inpTa.value = input; } grow(); if (input) inp.hidden = false; out.innerHTML = ""; out.hidden = true; ta.focus(); host.scrollIntoView({ behavior: "smooth", block: "center" }); };
    out.hidden = true; grow();
    host._box = this;
  }

  /* challenges: check the output and the code */
  function Challenge(c) {
    var host = c.querySelector(".cbox"), res = el("div", "cc-res");
    c.appendChild(res);
    host.addEventListener("ran", function (e) {
      var d = e.detail, out = d.out.replace(/\s+$/, ""), code = d.code, ok = true, why = "";
      var lines = out ? out.split("\n").map(function (s) { return s.replace(/\s+$/, ""); }) : [];
      if (d.err) { ok = false; why = "Fix the problem first, then run it again."; }
      var exp = c.getAttribute("data-out");
      if (ok && exp != null && out !== exp) { ok = false; why = "The output is not quite right. It should be exactly:<code>" + esc(exp) + "</code>"; }
      var has = c.getAttribute("data-has");
      if (ok && has) has.split("||").forEach(function (h) { if (ok && out.indexOf(h) < 0) { ok = false; why = "The output should show <code>" + esc(h) + "</code>"; } });
      var ore = c.getAttribute("data-out-re");
      if (ok && ore && !new RegExp(ore).test(out)) { ok = false; why = "The output is not what this challenge asks for."; }
      var n = c.getAttribute("data-lines");
      if (ok && n && lines.length !== +n) { ok = false; why = "Your program should print " + n + " line" + (+n === 1 ? "" : "s") + ". It printed " + lines.length + "."; }
      [].forEach.call(c.attributes, function (a) {
        var m = a.name.match(/^data-line(\d+)$/);
        if (ok && m && (lines[+m[1] - 1] || "") !== a.value) { ok = false; why = "Line " + m[1] + " should be <code>" + esc(a.value) + "</code>"; }
      });
      var cre = c.getAttribute("data-code-re");
      if (ok && cre && !new RegExp(cre).test(code)) { ok = false; why = c.getAttribute("data-code-hint") || "Your code does not use what this challenge asks for."; }
      var not = c.getAttribute("data-code-not");
      if (ok && not && new RegExp(not).test(code)) { ok = false; why = c.getAttribute("data-not-hint") || "Let Python work it out. Don't type the answer yourself."; }
      res.className = "cc-res " + (ok ? "ok" : "no");
      res.innerHTML = ok ? "✅ <b>Well done!</b> Challenge complete." : "❌ <b>Not yet.</b> " + why;
      if (ok) { c.classList.add("cc-ok"); try { var k = "fns_code_done", s = JSON.parse(localStorage.getItem(k) || "{}"); s[location.pathname + "#" + c.id] = 1; localStorage.setItem(k, JSON.stringify(s)); } catch (x) {} }
    });
    var h = c.querySelector(".cc-hint");
    if (h) { var b = el("button", "cc-hb", "💡 Show a hint"); b.type = "button"; h.hidden = true; h.parentNode.insertBefore(b, h); b.onclick = function () { h.hidden = !h.hidden; b.textContent = h.hidden ? "💡 Show a hint" : "Hide the hint"; }; }
    try { var s = JSON.parse(localStorage.getItem("fns_code_done") || "{}"); if (s[location.pathname + "#" + c.id]) { c.classList.add("cc-ok"); res.className = "cc-res ok"; res.innerHTML = "✅ You finished this one before. Try it again if you like."; } } catch (x) {}
  }

  /* quick quiz */
  function Quiz(q) {
    var opts = q.querySelectorAll("button"), fb = q.querySelector(".qz-fb");
    [].forEach.call(opts, function (b) {
      b.type = "button";
      b.onclick = function () {
        if (q.classList.contains("answered")) return;
        q.classList.add("answered");
        var right = b.hasAttribute("data-ok");
        b.classList.add(right ? "right" : "wrong");
        [].forEach.call(opts, function (o) { if (o.hasAttribute("data-ok")) o.classList.add("right"); });
        if (fb) { fb.hidden = false; fb.insertAdjacentHTML("afterbegin", right ? "<b>✅ Correct.</b> " : "<b>❌ Not quite.</b> "); }
        var all = document.querySelectorAll(".qz"), done = document.querySelectorAll(".qz.answered"), good = document.querySelectorAll(".qz button.right.wrong, .qz.answered button.right:not(.wrong)");
        if (done.length === all.length) {
          var score = 0; [].forEach.call(all, function (z) { var p = z.querySelector("button.right"); if (z.querySelector("button.wrong") == null) score++; });
          var s = document.getElementById("qz-score"); if (s) { s.hidden = false; s.innerHTML = "Your score: <b>" + score + " / " + all.length + "</b>" + (score === all.length ? " 🎉 Perfect!" : " · Read the Learn part again and try the challenges."); }
        }
      };
    });
  }

  document.querySelectorAll(".cbox").forEach(function (h) { new Box(h); });
  document.querySelectorAll(".cc").forEach(Challenge);
  document.querySelectorAll(".qz").forEach(Quiz);
  /* "Try this" buttons copy an example into the main code box */
  document.querySelectorAll("[data-try]").forEach(function (b) {
    b.type = "button";
    b.onclick = function () { var ex = b.closest(".cx"), code = ex.querySelector("pre.cx-code").textContent, t = document.querySelector("#try .cbox"); if (t && t._box) t._box.set(code, ex.getAttribute("data-input")); };
  });
})();
