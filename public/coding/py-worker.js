/* freenetsave coding: runs the student's Python in a separate worker so a long loop can be stopped.
   Python (Pyodide) is loaded from this site; nothing is sent anywhere. */
import { loadPyodide } from "/pyodide/pyodide.mjs";
let py = null;
self.onmessage = async (e) => {
  const { code, input } = e.data;
  try {
    if (!py) {
      postMessage({ t: "status", m: "loading" });
      py = await loadPyodide({ indexURL: "/pyodide/" });
      postMessage({ t: "status", m: "ready" });
    }
    const lines = (input || "").split("\n");
    let i = 0;
    let buf = "";
    const flush = () => { if (buf) { postMessage({ t: "out", m: buf, raw: 1 }); buf = ""; } };
    py.setStdout({ raw: (c) => { buf += String.fromCharCode(c); if (c === 10 || buf.length > 2000) flush(); } });
    py.setStderr({ batched: (s) => postMessage({ t: "err", m: s }) });
    py.setStdin({ stdin: () => {
      flush();
      if (i < lines.length && !(i === lines.length - 1 && lines[i] === "")) { const v = lines[i++]; postMessage({ t: "echo", m: v + "\n" }); return v; }
      return undefined;
    } });
    const g = py.globals.get("dict")();
    postMessage({ t: "start" });
    try { await py.runPythonAsync(code, { globals: g, filename: "your_code.py" }); } finally { flush(); }
    g.destroy();
    postMessage({ t: "done" });
  } catch (err) {
    postMessage({ t: "error", m: String((err && err.message) || err) });
    postMessage({ t: "done" });
  }
};
