/* shared helpers for the Lernzettel pages: chart frames, fit-to-screen, print */
window.LZ = (() => {
  function frame(svg, { U = 10, V = 10, x0 = 16, y0, w, h, xl = "", yl = "", axes = true } = {}) {
    const vb = svg.viewBox.baseVal; w ??= vb.width - x0 - 12; y0 ??= vb.height - 14; h ??= y0 - 10;
    const X = u => x0 + u / U * w, Y = v => y0 - v / V * h;
    let s = `<defs><marker id="m${svg.id}" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6z" fill="#15171a"/></marker></defs>`;
    if (axes) s += `<path d="M${x0} ${y0}H${x0 + w + 6}M${x0} ${y0}V${y0 - h - 6}" stroke="#15171a" stroke-width=".8" fill="none" marker-end="url(#m${svg.id})"/>` +
      `<text x="${x0 + w + 4}" y="${y0 + 11}" text-anchor="end">${xl}</text><text x="${x0 - 4}" y="${y0 - h - 3}" text-anchor="end">${yl}</text>`;
    const path = (f, a, b, n = 80) => { let d = ""; for (let i = 0; i <= n; i++) { const u = a + (b - a) * i / n, v = f(u); if (v < 0 || v > V * 1.02) continue; d += (d ? "L" : "M") + X(u).toFixed(1) + " " + Y(v).toFixed(1); } return d; };
    return { X, Y, path, m: `m${svg.id}`, s, add(t) { this.s += t; return this; }, done() { svg.innerHTML = this.s; } };
  }
  const dot = (X, Y, u, v, lab, dx = 4, dy = -4, col = "#15171a") => `<circle cx="${X(u)}" cy="${Y(v)}" r="2.6" fill="${col}"/>` + (lab ? `<text x="${X(u) + dx}" y="${Y(v) + dy}" style="font-weight:700;fill:${col}">${lab}</text>` : "");
  const $ = id => document.getElementById(id);
  const fit = () => { const k = Math.min(1, (innerWidth - 16) / 794); document.querySelectorAll(".page").forEach(p => p.style.zoom = k < 1 ? k : ""); };
  addEventListener("resize", fit); addEventListener("DOMContentLoaded", fit); fit();
  addEventListener("DOMContentLoaded", () => { const b = $("pr"); if (b && window.self === window.top) { b.hidden = false; b.onclick = () => window.print(); } });
  return { frame, dot, $ };
})();
