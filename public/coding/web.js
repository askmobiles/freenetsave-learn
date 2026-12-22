/* HTML & CSS lessons for learn.freenetsave.com/coding/web/
   Your code is shown in a preview box on this page. Nothing is saved or sent.
   Scripts never run inside the preview (sandbox without allow-scripts).
   (c) freenetsave.com */
(function () {
  "use strict";
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var BASE = '<style>body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;margin:12px;line-height:1.45;color:#111}img{max-width:100%}</style>';

  function frame(cls) {
    var f = el("iframe", cls);
    f.setAttribute("sandbox", "allow-same-origin");
    f.setAttribute("title", "Preview of your web page");
    f.setAttribute("loading", "lazy");
    return f;
  }
  function show(f, code, done) {
    f.onload = function () {
      try { var d = f.contentDocument; var h = Math.max(90, Math.min(520, d.documentElement.scrollHeight + 4)); f.style.height = h + "px"; } catch (x) {}
      if (done) done();
    };
    f.srcdoc = BASE + code;
  }

  /* editor + live preview */
  function Box(host) {
    var start = host.getAttribute("data-start") || "", self = this;
    var bar = el("div", "cb-bar"), lab = el("span", "cb-lab", "Your HTML"), rst = el("button", "cb-rst", "↺ Reset");
    rst.type = "button";
    var ta = el("textarea", "cb-ed");
    ta.setAttribute("spellcheck", "false"); ta.setAttribute("autocapitalize", "off"); ta.setAttribute("autocomplete", "off"); ta.setAttribute("autocorrect", "off");
    ta.setAttribute("aria-label", "Your HTML and CSS code");
    ta.value = start;
    var run = el("button", "cb-run", "▶ Show my page"); run.type = "button";
    var vlab = el("div", "wb-lab", "Your page"), view = frame("wb-view");
    bar.appendChild(lab); bar.appendChild(rst);
    host.appendChild(bar); host.appendChild(ta); host.appendChild(run); host.appendChild(vlab); host.appendChild(view);
    function grow() { ta.style.height = "auto"; ta.style.height = Math.max(120, ta.scrollHeight + 4) + "px"; }
    var t = null;
    function render(check) {
      show(view, ta.value, function () { if (check) host.dispatchEvent(new CustomEvent("ran", { detail: { doc: view.contentDocument, code: ta.value } })); });
    }
    ta.addEventListener("input", function () { grow(); clearTimeout(t); t = setTimeout(function () { render(false); }, 500); });
    ta.addEventListener("keydown", function (e) {
      if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); var s = ta.selectionStart; ta.value = ta.value.slice(0, s) + "  " + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 2; }
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); render(true); }
    });
    run.onclick = function () { render(true); };
    rst.onclick = function () { ta.value = start; grow(); render(false); var r = host.parentNode.querySelector(".cc-res"); if (r && !host.closest(".cc-ok")) { r.innerHTML = ""; r.className = "cc-res"; } };
    this.set = function (code) { ta.value = code; grow(); render(false); host.scrollIntoView({ behavior: "smooth", block: "center" }); };
    this.code = function () { return ta.value; };
    host._box = this;
    setTimeout(function () { grow(); render(false); }, 0);
  }

  /* checks on the finished page.
     data-checks = JSON list. Each check: {s: CSS selector, n: how many at least (default 1),
     t: text the element must contain (regex, i), css: {property: value or "!value" (must not be)},
     attr: {name: regex}, k: at least this many child elements, src: regex the code must match, h: message when it fails} */
  function norm(v) { return String(v).replace(/\s+/g, " ").trim().toLowerCase(); }
  function test(doc, code, c) {
    if (c.src && !new RegExp(c.src, "i").test(code)) return false;
    if (!c.s) return true;
    var all = [].slice.call(doc.querySelectorAll(c.s));
    var keep = all.filter(function (x) {
      if (c.k && x.children.length < c.k) return false;
      if (c.t && !new RegExp(c.t, "i").test((x.textContent || "").replace(/\s+/g, " ").trim())) return false;
      if (c.attr) for (var a in c.attr) { var v = x.getAttribute(a); if (v == null || !new RegExp(c.attr[a], "i").test(v.trim())) return false; }
      if (c.css) {
        var cs = doc.defaultView.getComputedStyle(x);
        for (var p in c.css) {
          var want = c.css[p], got = norm(cs.getPropertyValue(p)), neg = want.charAt(0) === "!";
          var list = (neg ? want.slice(1) : want).split("|").map(norm);
          var hit = list.some(function (w) { return w.charAt(0) === "~" ? got.indexOf(w.slice(1)) >= 0 : got === w; });
          if (neg ? hit : !hit) return false;
        }
      }
      return true;
    });
    return keep.length >= (c.n || 1);
  }
  function Challenge(c) {
    var host = c.querySelector(".wbox"), res = el("div", "cc-res");
    c.appendChild(res);
    var checks = [];
    try { checks = JSON.parse(c.getAttribute("data-checks") || "[]"); } catch (x) {}
    host.addEventListener("ran", function (e) {
      var doc = e.detail.doc, code = e.detail.code, why = "";
      for (var i = 0; i < checks.length; i++) { if (!test(doc, code, checks[i])) { why = checks[i].h; break; } }
      var ok = !why;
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
        var all = document.querySelectorAll(".qz"), done = document.querySelectorAll(".qz.answered");
        if (done.length === all.length) {
          var score = 0; [].forEach.call(all, function (z) { if (z.querySelector("button.wrong") == null) score++; });
          var s = document.getElementById("qz-score"); if (s) { s.hidden = false; s.innerHTML = "Your score: <b>" + score + " / " + all.length + "</b>" + (score === all.length ? " 🎉 Perfect!" : " · Read the Learn part again and try the challenges."); }
        }
      };
    });
  }

  /* examples: show the result under the code */
  document.querySelectorAll(".wx").forEach(function (x) {
    var code = x.querySelector(".cx-code").textContent, f = frame("wx-view");
    var lab = el("div", "wb-lab", "Result");
    x.appendChild(lab); x.appendChild(f);
    show(f, code);
    var b = x.querySelector("[data-try]");
    if (b) b.onclick = function () { var t = document.querySelector("#try .wbox"); if (t && t._box) t._box.set(code); };
  });
  document.querySelectorAll(".wbox").forEach(function (h) { new Box(h); });
  document.querySelectorAll(".cc").forEach(Challenge);
  document.querySelectorAll(".qz").forEach(Quiz);
})();
