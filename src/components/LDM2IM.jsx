import { use, useLayoutEffect, useRef, useState } from "react";
import AlpineWorker from "../data/alpine.js?worker";

// Adapted from LDM2IM's gallery projection and the elevation ramp in src/view.js.
const stops = [
  "#8052ff",
  "#415aff",
  "#108aff",
  "#00d4fa",
  "#19ebc2",
  "#83ef69",
  "#ffe44a",
  "#ff922e",
  "#ff4845",
];
// Interpolate between the original nine stops for smoother elevation bands.
const ramp = Array.from({ length: 129 }, (_, i) => {
  const index = Math.min(7, Math.floor(i / 16));
  const fraction = i / 16 - index;
  const channels = [1, 3, 5].map((offset) => {
    const a = parseInt(stops[index].slice(offset, offset + 2), 16);
    const b = parseInt(stops[index + 1].slice(offset, offset + 2), 16);
    return Math.round(a + fraction * (b - a));
  });
  return "rgb(" + channels.join(",") + ")";
});
const initial = { yaw: Math.atan(0.44), pitch: 0.49 };
const top = { yaw: 0, pitch: Math.PI / 2 };
const clampPitch = (pitch) => Math.max(0.08, Math.min(top.pitch, pitch));

function loadScene() {
  return new Promise((resolve, reject) => {
    const worker = new AlpineWorker();
    worker.onerror = () => {
      worker.terminate();
      reject(new Error("Unable to generate Alpine Ridge"));
    };
    worker.onmessage = ({ data }) => {
      worker.terminate();
      const min = data[0].z,
        max = data.at(-1).z;
      for (const p of data) {
        const height = ((p.z - min) / (max - min)) ** 0.66;
        p.color = ramp[Math.round(height * (ramp.length - 1))];
      }
      resolve(data);
    };
  });
}

// Share the terrain when navigating between the homepage and project.
const terrain = loadScene().catch(() => null);

function draw(canvas, points, { yaw, pitch }, selected) {
  const ctx = canvas.getContext("2d");
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  const ratio = Math.min(2, window.devicePixelRatio);
  if (
    canvas.width !== Math.round(w * ratio) ||
    canvas.height !== Math.round(h * ratio)
  ) {
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const c = Math.cos(yaw),
    s = Math.sin(yaw);
  const up = Math.cos(pitch),
    back = Math.sin(pitch);
  let left = Infinity,
    right = -Infinity,
    bottom = Infinity,
    highest = -Infinity;
  for (const p of points) {
    p.u = p.x * c + p.y * s;
    p.v = (p.y * c - p.x * s) * back + p.z * up;
    left = Math.min(left, p.u);
    right = Math.max(right, p.u);
    bottom = Math.min(bottom, p.v);
    highest = Math.max(highest, p.v);
  }
  const scale = Math.min(
    (w - 32) / (right - left),
    (h - 32) / (highest - bottom),
  );
  const size = Math.max(1.25, scale * 0.63);
  let color;
  for (const p of points) {
    p.u = w / 2 + (p.u - (left + right) / 2) * scale;
    p.v = h / 2 - (p.v - (bottom + highest) / 2) * scale;
    if (color !== p.color) {
      color = p.color;
      ctx.fillStyle = color;
    }
    ctx.fillRect(p.u - size / 2, p.v - size / 2, size, size);
  }
  if (selected) {
    ctx.beginPath();
    ctx.arc(selected.u, selected.v, 6, 0, 2 * Math.PI);
    ctx.strokeStyle = "#101112";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

export default function LDM2IM() {
  const canvas = useRef(null);
  const drag = useRef(null);
  const points = use(terrain);
  const [selected, select] = useState(null);
  const [view, setView] = useState(initial);
  const [size, setSize] = useState(null);
  useLayoutEffect(() => {
    if (!points) return;
    const observer = new ResizeObserver(([entry]) =>
      setSize(entry.contentRect),
    );
    observer.observe(canvas.current);
    return () => observer.disconnect();
  }, [points]);

  useLayoutEffect(() => {
    if (points && size) draw(canvas.current, points, view, selected);
  }, [points, size, view, selected]);

  function start(e) {
    if (!e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, view };
  }
  function move(e) {
    const origin = drag.current;
    if (!e.isPrimary || !origin) return;
    const dx = e.clientX - origin.x,
      dy = e.clientY - origin.y;
    if (!origin.moved && Math.hypot(dx, dy) < 4) return;
    origin.moved = true;
    setView({
      yaw: origin.view.yaw - dx * 0.012,
      pitch: clampPitch(origin.view.pitch + dy * 0.012),
    });
  }
  function end(e) {
    if (!e.isPrimary || !drag.current) return;
    const tap = !drag.current.moved;
    drag.current = null;
    if (tap) {
      const { left, top } = e.currentTarget.getBoundingClientRect();
      let best = 14 * 14,
        nearest = null;
      for (const p of points) {
        const d = (p.u - e.clientX + left) ** 2 + (p.v - e.clientY + top) ** 2;
        if (d <= best) {
          nearest = p;
          best = d;
        }
      }
      select(nearest);
    }
  }
  function key(e) {
    const { yaw, pitch } = view;
    switch (e.key) {
      case "ArrowLeft":
        setView({ ...view, yaw: yaw - 0.2 });
        break;
      case "ArrowRight":
        setView({ ...view, yaw: yaw + 0.2 });
        break;
      case "ArrowDown":
        setView({ ...view, pitch: clampPitch(pitch - 0.1) });
        break;
      case "ArrowUp":
        setView({ ...view, pitch: clampPitch(pitch + 0.1) });
        break;
      case "Enter":
        select(points.at(-1));
        break;
      case "Escape":
        select(null);
        break;
      default:
        return;
    }
    e.preventDefault();
  }

  if (!points)
    return (
      <div className="demo" role="status">
        Couldn’t load the terrain. Try the demo video.
      </div>
    );
  return (
    <div className="demo ridge">
      <div className="ridge-scene">
        <canvas
          ref={canvas}
          tabIndex={0}
          aria-label="Alpine Ridge point cloud. Arrow keys rotate. Enter inspects the highest point. Escape clears it."
          onKeyDown={key}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
        />
        <span className="ridge-count">
          {points.length.toLocaleString("en-US")} pts
        </span>
        <span className="ridge-scale">
          {Math.floor(points[0].z)} m{" "}
          <i
            style={{
              background: "linear-gradient(90deg," + stops.join(",") + ")",
            }}
          />
          {Math.ceil(points.at(-1).z)} m
        </span>
      </div>
      <div className="row">
        <small role="status">
          {selected
            ? "Elevation " + selected.z.toFixed(2) + " m"
            : "Drag to orbit · Tap to inspect"}
        </small>
        <div className="choices">
          <button aria-pressed={view === top} onClick={() => setView(top)}>
            Top view
          </button>
          <button
            onClick={() => {
              setView(initial);
              select(null);
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
