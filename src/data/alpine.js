// Adapted from BilalBroh1/LDM2IM src/demo.js with a coarser sample grid for the portfolio.
export function alpine() {
  let seed = 2718;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const { sin, cos, abs, hypot, max, min } = Math;
  const noise = new Float32Array(65536).map(() => rand() * 2 - 1);
  function n(x, y) {
    const i = Math.floor(x),
      j = Math.floor(y);
    let u = x - i,
      v = y - j;
    u *= u * (3 - 2 * u);
    v *= v * (3 - 2 * v);
    const at = (k) => noise[k & 65535] * (1 - u) + noise[(k + 1) & 65535] * u;
    return at(i + j * 256) * (1 - v) + at(i + (j + 1) * 256) * v;
  }
  const points = [];
  function add(x, y, z) {
    points.push({ x, y, z, signal: Math.round(60 + rand() * 180) });
  }
  const peaks = [
    [-33, 26, 45],
    [-50, 16, 33],
    [-12, 35, 35],
    [9, 39, 26],
    [44, 28, 38],
    [61, 12, 30],
    [48, -12, 20],
    [-66, -10, 21],
    [-48, -27, 16],
  ];
  function terrain(x, y) {
    const river = x - (8 * sin(y * 0.128) + y * 0.28 + 6 * sin(y * 0.22 + 1));
    const u = x + 2 * n(x / 12, y / 13),
      v = y + 2 * n(x / 16 + 6, y / 15);
    let rock = 0;
    for (const [a, b, h] of peaks) {
      const dx = u - a,
        dy = v - b;
      rock = max(
        rock,
        h -
          Math.sqrt(dx * dx + dy * dy) *
            (1.07 +
              0.22 * sin(Math.atan2(dy, dx) * 6 + h) +
              0.11 * cos(Math.atan2(dy, dx) * 15)) +
          0.95 * n(0.3 * dx, 0.3 * dy),
      );
    }
    const hill = abs(river) * 0.115 + 2.7 * n(x / 19 + 12, y / 14) + 2;
    const water = (y + 48) * 0.055;
    let z =
      water +
      max(rock, hill) +
      min(rock * 0.22 + 1, 4) * (abs(n(u * 0.16, v * 0.12)) - 0.4) +
      0.7 * n(0.4 * x, 0.5 * y) +
      0.34 * n(x, y) +
      0.15 * n(1.9 * x, 2.4 * y);
    const d = abs(river) - 2.1 - n(x / 4, y / 5);
    z = water + max(0.1, (z - water) * min(1, max(0, d * 0.1)));
    return { z, d };
  }
  function pine(x, y, z, h) {
    for (let i = 0; i < h * 14; i++) {
      const t = rand(),
        r = (1 - t) * h * (0.08 + rand() * 0.125) * (0.69 + 0.31 * cos(t * 38)),
        a = rand() * 6.283;
      add(
        x + r * cos(a),
        y + r * sin(a),
        z + h * (0.13 + 0.87 * t) + rand() * 0.3,
      );
    }
  }
  for (let y = -49; y < 49; y += 0.56) {
    for (let x = -69; x < 69; x += 0.56) {
      const a = x + rand() * 0.17,
        b = y + rand() * 0.18;
      const edge =
        max(abs(x) - 65, abs(y) - 44) +
        2.5 * n(x * 0.19, y * 0.15) +
        rand() * 3.5;
      if (edge > 0 || rand() < 0.12) continue;
      const { z, d } = terrain(a, b);
      if (d < 0 && rand() < 0.84) continue;
      add(a, b, z + rand() * 0.16);
      if (d > 3 && z < 15 && rand() < 0.014 && n(x * 0.13, y * 0.14) > 0.02)
        pine(a, b, z, 2.4 + rand() * 4.6);
    }
  }
  return points;
}

// Generate away from the UI thread. Low points draw first so ridges cover the
// valley floor when the camera is tilted down.
const points = alpine().sort((a, b) => a.z - b.z);
postMessage(points);
