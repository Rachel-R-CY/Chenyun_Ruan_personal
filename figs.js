/* Pixel figures (80x50) shared by the home page and project pages.
   Call drawFigs() after canvas.fig elements are in the page. */
(() => {
/* ================= figures (80x50, pixel style) ================= */
function line(c, x0, y0, x1, y1, col, dash) {
  c.fillStyle = col; let dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, e = dx + dy, n = 0;
  for (;;) { if (!dash || (n++ % 4) < 2) c.fillRect(x0, y0, 1, 1); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const heatmap = [[40,70,160],[60,150,200],[120,200,140],[250,220,90],[245,140,60],[200,50,40]];
function hcol(t) {
  t = Math.min(1, Math.max(0, t)) * (heatmap.length - 1);
  const i = Math.min(heatmap.length - 2, Math.floor(t)), f = t - i, a = heatmap[i], b = heatmap[i + 1];
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(',')})`;
}

const figs = {
  beads(c) {
    const art = ['................','..rrrr....rrrr..','.rpprrr..rrrrrr.','.rprrrrrrrrrrrr.','.rrrrrrrrrrrrrr.','..rrrrrrrrrrrr..','...rrrrrrrrrr...','.....rrrrrr.....','.......rr.......','................'];
    const col = {r:'#e0453a', p:'#ff9a8a', '.':'#f2e6c8'}, dark = {r:'#a92f26', p:'#d9776a', '.':'#cfc2a2'};
    c.fillStyle = '#2a2f40'; c.fillRect(0, 0, 80, 50);
    art.forEach((row, j) => [...row].forEach((ch, i) => {
      const x = i * 5, y = j * 5;
      if (i < 8) {
        c.fillStyle = col[ch]; c.fillRect(x + 1, y, 2, 1); c.fillRect(x, y + 1, 1, 2); c.fillRect(x + 3, y + 1, 1, 2);
        c.fillStyle = dark[ch]; c.fillRect(x + 1, y + 3, 2, 1);
      } else {
        c.fillStyle = col[ch]; c.fillRect(x, y, 5, 5);
        c.fillStyle = dark[ch]; c.fillRect(x + 2, y + 2, 1, 1);
      }
    }));
    c.fillStyle = '#ffffff'; c.fillRect(40, 0, 1, 50);
  },
  heat(c) {
    seed = 5; const blobs = Array.from({length: 7}, () => [rnd() * 80, rnd() * 50, 6 + rnd() * 8]);
    const cells = Array.from({length: 26}, () => [rnd() * 80, rnd() * 50]);
    for (let y = 0; y < 50; y += 2) for (let x = 0; x < 80; x += 2) {
      let best = 0, bd = 1e9; cells.forEach(([cx, cy], k) => { const d = (x - cx) ** 2 + (y - cy) ** 2; if (d < bd) { bd = d; best = k; } });
      const [cx, cy] = cells[best];
      let v = 0.55 + 0.35 * (cx / 80) - 0.15 * (cy / 50);
      blobs.forEach(([bx, by, r]) => { v -= 0.45 * Math.exp(-((cx - bx) ** 2 + (cy - by) ** 2) / (r * r)); });
      c.fillStyle = hcol(v); c.fillRect(x, y, 2, 2);
    }
    blobs.forEach(([bx, by]) => { c.fillStyle = '#2f7a35'; c.fillRect(Math.round(bx) - 1, Math.round(by) - 1, 3, 2); c.fillStyle = '#4caf50'; c.fillRect(Math.round(bx), Math.round(by) - 2, 1, 1); });
  },
  stock(c) {
    c.fillStyle = '#0f1424'; c.fillRect(0, 0, 80, 50);
    for (let y = 8; y < 40; y += 8) line(c, 2, y, 77, y, '#1f2742');
    seed = 21; let p = 30; const ys = [];
    for (let x = 2; x < 78; x++) { p += (rnd() - 0.42) * 2.4; p = Math.max(8, Math.min(36, p)); ys.push(Math.round(50 - p - 8)); }
    ys.forEach((y, i) => { c.fillStyle = '#16304a'; c.fillRect(i + 2, y, 1, 38 - y); });
    ys.forEach((y, i) => { if (i) line(c, i + 1, ys[i - 1], i + 2, y, '#7fd0ff'); });
    for (let i = 0; i < 76; i += 3) { const h = 2 + Math.round(rnd() * 6); c.fillStyle = '#3a4675'; c.fillRect(i + 2, 49 - h, 2, h); }
    [[14, '#5fd068', 1], [33, '#ff6a5c', -1], [52, '#5fd068', 1], [68, '#ff6a5c', -1]].forEach(([i, col, d]) => {
      const x = i + 2, y = ys[i] + (d > 0 ? 4 : -6);
      c.fillStyle = col; if (d > 0) { c.fillRect(x, y, 1, 1); c.fillRect(x - 1, y + 1, 3, 1); c.fillRect(x - 2, y + 2, 5, 1); } else { c.fillRect(x - 2, y, 5, 1); c.fillRect(x - 1, y + 1, 3, 1); c.fillRect(x, y + 2, 1, 1); }
    });
  },
  sound(c) {
    c.fillStyle = '#0f1424'; c.fillRect(0, 0, 80, 50);
    const R = (col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    const rows = [[1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [0, 0, 0, 0, 0]];
    rows.forEach((hint, r) => {
      const y = 6 + r * 15, alpha = ['#e6e9f5', '#b8bdd6', '#7d84a8'][r];
      let x = 5;
      [9, 6, 10, 7, 8].forEach((w, k) => {
        R('#7fd0ff', x, y + 6, w, 2);
        if (hint[k]) R(k === 1 || k === 4 ? '#ff6a5c' : alpha, x, y + (r ? 2 : 0), w, r ? 1 : 3);
        x += w + 3;
      });
      for (let i = 0; i < 12; i++) { const h = 1 + Math.round(4 * Math.abs(Math.sin(i * 1.7 + r))); R('#5fd068', 60 + i, y + 8 - h, 1, h); }
    });
  },
  rocket(c) {
    c.fillStyle = '#0f1424'; c.fillRect(0, 0, 80, 50);
    const ox = 40, oy = 25, s = 6;
    line(c, 2, oy, 77, oy, '#3a4675'); line(c, ox, 2, ox, 47, '#3a4675');
    const P = (x, y, col) => { const X = Math.round(ox + x * s), Y = Math.round(oy - y * s); if (X >= 0 && X < 80 && Y >= 0 && Y < 50) { c.fillStyle = col; c.fillRect(X, Y, 1, 1); } };
    for (let v = -3.6; v <= 3.6; v += 0.02) P(v > 0 ? -v * v / 2 : v * v / 2, v, '#ffd27a');
    [[-1.5, 2.5], [4, 1], [2.5, -2.6], [-4.5, -0.5]].forEach(([x0, v0]) => {
      const a = x0 > -v0 * Math.abs(v0) / 2 ? -1 : 1;
      const vs = a < 0 ? -Math.sqrt(x0 + v0 * v0 / 2) : Math.sqrt(v0 * v0 / 2 - x0);
      for (let v = v0; a < 0 ? v >= vs : v <= vs; v += a * 0.01) P(x0 + (v * v - v0 * v0) / (2 * a), v, '#7fd0ff');
      c.fillStyle = '#ff6a5c'; c.fillRect(Math.round(ox + x0 * s) - 1, Math.round(oy - v0 * s) - 1, 3, 3);
    });
    c.fillStyle = '#5fd068'; c.fillRect(ox - 1, oy - 1, 3, 3);
  },
  music(c) {
    c.fillStyle = '#0f1424'; c.fillRect(0, 0, 80, 50);
    const R = (col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) if (x * x + y * y <= 85) R('#f3c6a5', 16 + x, 25 + y, 1, 1);
    R('#2a1d1a', 12, 21, 2, 3); R('#2a1d1a', 19, 21, 2, 3);
    R('#2a1d1a', 11, 28, 1, 1); R('#2a1d1a', 12, 29, 1, 1); R('#2a1d1a', 13, 30, 7, 1); R('#2a1d1a', 20, 29, 1, 1); R('#2a1d1a', 21, 28, 1, 1);
    [[4, 12, 25, 1], [4, 12, 1, 26], [28, 12, 1, 26], [4, 37, 25, 1]].forEach(([x, y, w, h]) => R('#5fd068', x, y, w, h));
    R('#e6e9f5', 32, 24, 8, 1); R('#e6e9f5', 38, 22, 1, 5); R('#e6e9f5', 39, 23, 1, 3);
    const hs = [10, 18, 26, 20, 30, 22, 14, 24, 16, 8];
    hs.forEach((h, i) => { for (let k = 0; k < h; k += 2) R(k > 20 ? '#ff6a5c' : k > 12 ? '#ffb35c' : '#c08bff', 44 + i * 3, 42 - k, 2, 1); });
  }
};

window.drawFigs = () => document.querySelectorAll('canvas.fig').forEach(cv => { const f = figs[cv.dataset.f]; if (f) f(cv.getContext('2d')); });
})();
