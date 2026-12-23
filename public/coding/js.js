/* JavaScript lessons for learn.freenetsave.com/coding/js/
   Your code runs in a sealed preview box on this page (sandbox: scripts only, no access to this site).
   Nothing is saved or sent. (c) freenetsave.com */
(function () {
  "use strict";
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var BASE = '<style>body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;margin:12px;line-height:1.45;color:#111}button{font:inherit;padding:6px 12px;border-radius:8px;border:1px solid #94a3b8;background:#f1f5f9;cursor:pointer}input{font:inherit;padding:5px 8px}</style>';

  /* runs inside the preview: sends console output and errors to this page, and runs the checks */
  var AGENT = "<script>(function(){var P=parent,L=[];function S(o){o.fnsjs=1;try{P.postMessage(o,'*')}catch(e){}}" +
    "function F(v){if(typeof v==='string')return v;try{if(Array.isArray(v))return '['+v.map(function(x){return typeof x==='string'?JSON.stringify(x):F(x)}).join(', ')+']';if(v&&typeof v==='object')return JSON.stringify(v);}catch(e){}return String(v)}" +
    "function lg(k){return function(){var t=[].map.call(arguments,F).join(' ');L.push(t);if(L.length>300){if(L.length===301)S({t:'warn',a:'… more lines were printed, but only the first 300 are shown'});return}S({t:k,a:t})}}console.log=lg('log');console.info=lg('log');console.warn=lg('warn');console.error=lg('err');" +
    "window.alert=function(m){console.log(m)};window.prompt=function(){return null};" +
    "window.onerror=function(m,u,l){S({t:'err',a:String(m),l:l});return true};" +
    "function T(c){try{" +
    "if(c.log&&!new RegExp(c.log,'i').test(L.join('\\n')))return false;" +
    "if(c.logn&&L.length<c.logn)return false;" +
    "if(c.src&&!new RegExp(c.src,'i').test(window.__fnsCode||''))return false;" +
    "if(!c.s)return true;var all=[].slice.call(document.querySelectorAll(c.s));" +
    "var k=all.filter(function(x){if(c.k&&x.children.length<c.k)return false;" +
    "if(c.t&&!new RegExp(c.t,'i').test((x.textContent||'').replace(/\\s+/g,' ').trim()))return false;" +
    "if(c.css){var cs=getComputedStyle(x);for(var p in c.css){var w=c.css[p],g=String(cs.getPropertyValue(p)).replace(/\\s+/g,' ').trim().toLowerCase(),n=w.charAt(0)==='!';var li=(n?w.slice(1):w).split('|');var h=li.some(function(z){z=z.toLowerCase();return z.charAt(0)==='~'?g.indexOf(z.slice(1))>=0:g===z});if(n?h:!h)return false}}" +
    "return true});return k.length>=(c.n||1)}catch(e){return false}}" +
    "function A(a){var e=document.querySelector(a[1]);if(!e)return;if(a[0]==='click')e.click();else if(a[0]==='fill'){e.value=a[2];e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}}" +
    "window.addEventListener('message',function(ev){var d=ev.data;if(!d||!d.fnscheck)return;var cs=d.fnscheck,i=0;" +
    "(function nx(){if(i>=cs.length){S({t:'res',ok:true});return}var c=cs[i];(c.act||[]).forEach(A);" +
    "setTimeout(function(){if(!T(c)){S({t:'res',ok:false,h:c.h});return}i++;nx()},c.wait||(c.act?120:0))})()});" +
    "})()<\/script>";

  /* stops loops that never end: each loop may repeat a lot, but not forever */
  function guard(code) {
    return code.replace(/<script>([\s\S]*?)<\/script>/gi, function (m, js) {
      var g = js.replace(/\b(for|while)\s*\(((?:[^()]|\([^()]*\))*)\)\s*\{/g, function (mm, kw, cond) {
        return kw + "(" + cond + "){if(++window.__fnsG>200000)throw new Error('LOOP');";
      });
      return "<script>window.__fnsG=0;" + g + "<\/script>";
    });
  }
  function friendly(msg) {
    var m;
    if (/LOOP/.test(msg)) return "Your loop ran too many times, so it was stopped. Check that the loop can end: the counter must change each time.";
    if ((m = /(\w+) is not defined/.exec(msg))) return "JavaScript doesn't know <b>" + m[1] + "</b>. Check the spelling, capital letters, and that you made it with let or const first.";
    if ((m = /Cannot read propert(?:y|ies) of null/.exec(msg))) return "Something you looked for with querySelector wasn't found, so it is null. Check the selector, like <code>#out</code> needs <code>id=\"out\"</code> in the HTML.";
    if (/is not a function/.test(msg)) return "You called something that isn't a function. Check the spelling, like <code>addEventListener</code> or <code>textContent</code> (not a function, no ( ) ).";
    if (/Unexpected end of input/.test(msg)) return "Something isn't closed. Count your <code>{ }</code>, <code>( )</code> and quotes.";
    if (/Unexpected token|Invalid or unexpected token|missing \) after/.test(msg)) return "JavaScript can't read this line. Look for a missing <code>)</code>, <code>}</code>, quote or comma.";
    if (/Assignment to constant/.test(msg)) return "You changed a <b>const</b>. Use <b>let</b> for things that change.";
    if (/already been declared/.test(msg)) return "You made the same name twice with let or const. Make it once, then just change it.";
    return "";
  }

  var boxes = [];
  window.addEventListener("message", function (ev) {
    var d = ev.data; if (!d || !d.fnsjs) return;
    boxes.forEach(function (b) { if (b.frame.contentWindow === ev.source) b.msg(d); });
  });

  function Box(host) {
    var start = host.getAttribute("data-start") || "", self = this;
    var bar = el("div", "cb-bar"), lab = el("span", "cb-lab", "Your code"), rst = el("button", "cb-rst", "↺ Reset"); rst.type = "button";
    var ta = el("textarea", "cb-ed");
    ["spellcheck", "autocapitalize", "autocomplete", "autocorrect"].forEach(function (a) { ta.setAttribute(a, a === "spellcheck" ? "false" : "off"); });
    ta.setAttribute("aria-label", "Your HTML and JavaScript code"); ta.value = start;
    var run = el("button", "cb-run", "▶ Run"); run.type = "button";
    var vlab = el("div", "wb-lab", "Your page"), frame = el("iframe", "wb-view");
    frame.setAttribute("sandbox", "allow-scripts"); frame.setAttribute("title", "Your page running");
    var out = el("pre", "cb-out js-con");
    bar.appendChild(lab); bar.appendChild(rst);
    [bar, ta, run, vlab, frame, out].forEach(function (x) { host.appendChild(x); });
    this.frame = frame;
    var checking = null;
    function grow() { ta.style.height = "auto"; ta.style.height = Math.max(130, ta.scrollHeight + 4) + "px"; }
    function line(t, cls, html) { var s = el("div", cls); if (html) s.innerHTML = t; else s.textContent = t; out.appendChild(s); }
    this.msg = function (d) {
      if (d.t === "log" || d.t === "warn") { if (out.querySelector(".js-empty")) out.innerHTML = ""; line(d.a, d.t === "warn" ? "js-warn" : ""); }
      else if (d.t === "err") {
        if (out.querySelector(".js-empty")) out.innerHTML = "";
        var f = friendly(d.a);
        line("⚠️ " + (d.a === "Error: LOOP" || /LOOP/.test(d.a) ? "Loop stopped" : d.a) + (d.l && !/LOOP/.test(d.a) ? "  (line " + d.l + ")" : ""), "js-err");
        if (f) line("💡 " + f, "js-tip", true);
      } else if (d.t === "res" && checking) { var cb = checking; checking = null; cb(d); }
    };
    function go(checks, done) {
      out.innerHTML = ""; line("(nothing printed yet)", "js-empty");
      var code = ta.value;
      frame.onload = function () {
        if (!checks) return;
        setTimeout(function () {
          checking = done;
          try { frame.contentWindow.postMessage({ fnscheck: checks }, "*"); } catch (x) {}
          setTimeout(function () { if (checking === done) { checking = null; done({ ok: false, h: "Your page didn't answer. Maybe a loop never ends, or there is an error in the console." }); } }, 4000);
        }, 250);
      };
      frame.srcdoc = BASE + AGENT + "<script>window.__fnsCode=" + JSON.stringify(code).replace(/</g, "\\u003c") + "<\/script>" + guard(code);
      setTimeout(function () { try { var h = frame.contentDocument; } catch (x) {} }, 0);
    }
    this.run = go;
    ta.addEventListener("input", grow);
    ta.addEventListener("keydown", function (e) {
      if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); var s = ta.selectionStart; ta.value = ta.value.slice(0, s) + "  " + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 2; }
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run.click(); }
    });
    run.onclick = function () { host.dispatchEvent(new CustomEvent("runreq")); };
    rst.onclick = function () { ta.value = start; grow(); go(null); };
    this.set = function (code) { ta.value = code; grow(); go(null); host.scrollIntoView({ behavior: "smooth", block: "center" }); };
    host._box = this; boxes.push(this);
    host.addEventListener("runreq", function () { if (!host.closest(".cc")) go(null); });
    setTimeout(function () { grow(); go(null); }, 0);
  }

  function Challenge(c) {
    var host = c.querySelector(".jbox"), res = el("div", "cc-res"); c.appendChild(res);
    var checks = []; try { checks = JSON.parse(c.getAttribute("data-checks") || "[]"); } catch (x) {}
    host.addEventListener("runreq", function () {
      res.className = "cc-res"; res.innerHTML = "⏳ Checking…";
      host._box.run(checks, function (d) {
        var ok = d.ok;
        res.className = "cc-res " + (ok ? "ok" : "no");
        res.innerHTML = ok ? "✅ <b>Well done!</b> Challenge complete." : "❌ <b>Not yet.</b> " + (d.h || "");
        if (ok) { c.classList.add("cc-ok"); try { var k = "fns_code_done", s = JSON.parse(localStorage.getItem(k) || "{}"); s[location.pathname + "#" + c.id] = 1; localStorage.setItem(k, JSON.stringify(s)); } catch (x) {} }
      });
    });
    var h = c.querySelector(".cc-hint");
    if (h) { var b = el("button", "cc-hb", "💡 Show a hint"); b.type = "button"; h.hidden = true; h.parentNode.insertBefore(b, h); b.onclick = function () { h.hidden = !h.hidden; b.textContent = h.hidden ? "💡 Show a hint" : "Hide the hint"; }; }
    try { var s = JSON.parse(localStorage.getItem("fns_code_done") || "{}"); if (s[location.pathname + "#" + c.id]) { c.classList.add("cc-ok"); res.className = "cc-res ok"; res.innerHTML = "✅ You finished this one before. Try it again if you like."; } } catch (x) {}
  }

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

  document.querySelectorAll(".jbox").forEach(function (h) { new Box(h); });
  document.querySelectorAll(".jx [data-try]").forEach(function (b) {
    b.onclick = function () { var code = b.closest(".jx").querySelector(".cx-code").textContent, t = document.querySelector("#try .jbox"); if (t && t._box) t._box.set(code); };
  });
  document.querySelectorAll(".cc").forEach(Challenge);
  document.querySelectorAll(".qz").forEach(Quiz);
})();
