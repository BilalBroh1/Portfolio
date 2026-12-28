import { useRef, useState } from "react";
import layers from "../data/digit.json";

// Crop the ink, preserve its aspect ratio and center it in the 14×14 input.
function classify(canvas) {
  const { width: w } = canvas;
  const pixels = canvas.getContext("2d").getImageData(0, 0, w, w).data;
  let left = w,
    top = w,
    right = 0,
    bottom = 0;
  for (let i = 0; i < w * w; i++) {
    if (!pixels[4 * i + 3]) continue;
    const x = i % w,
      y = Math.floor(i / w);
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
  }
  if (right <= left || bottom <= top) return [];
  const size = Math.max(right - left, bottom - top);
  const small = document.createElement("canvas");
  small.width = small.height = 14;
  const ctx = small.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(
    canvas,
    (left + right - size) / 2,
    (top + bottom - size) / 2,
    size,
    size,
    2,
    2,
    10,
    10,
  );
  const data = ctx.getImageData(0, 0, 14, 14).data;
  let inputs = Array.from({ length: 196 }, (_, i) => data[i * 4 + 3] / 255);
  for (const [index, layer] of layers.entries()) {
    inputs = layer.map((weights) => {
      const sum = inputs.reduce(
        (n, value, i) => n + value * weights[i],
        weights.at(-1),
      );
      return index === 0 ? Math.max(0, sum) : sum;
    });
  }
  const exp = inputs.map((v) => Math.exp(v - Math.max(...inputs)));
  const total = exp.reduce((a, b) => a + b);
  return exp
    .map((n, digit) => ({ digit, score: Math.round((n * 100) / total) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}
export default function DigitReader() {
  const canvas = useRef(null);
  const [scores, setScores] = useState([]);
  function draw(e) {
    const target = e.currentTarget;
    if (!target.hasPointerCapture(e.pointerId)) return;
    const rect = target.getBoundingClientRect();
    const ctx = target.getContext("2d");
    ctx.lineWidth = 16;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#bbee79";
    ctx.lineTo(
      ((e.clientX - rect.left) * target.width) / rect.width,
      ((e.clientY - rect.top) * target.height) / rect.height,
    );
    ctx.stroke();
  }
  return (
    <div className="demo drawing">
      <canvas
        ref={canvas}
        width="224"
        height="224"
        aria-label="Handwriting canvas"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.getContext("2d").beginPath();
          draw(e);
        }}
        onPointerMove={draw}
        onLostPointerCapture={() => setScores(classify(canvas.current))}
      />
      <div>
        <div aria-live="polite">
          {scores.length ? (
            scores.map(({ digit, score }) => (
              <div className="row prediction" key={digit}>
                <strong>{digit}</strong>
                <span>{score}%</span>
              </div>
            ))
          ) : (
            <p>Draw a number from 0 to 9.</p>
          )}
        </div>
        <button
          className="action"
          onClick={() => {
            canvas.current.getContext("2d").clearRect(0, 0, 224, 224);
            setScores([]);
          }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
