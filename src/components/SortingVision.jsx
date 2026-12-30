import { useState } from "react";
import { captures } from "../data/so101";
import "./SortingVision.css";

const colors = { green: "#47d485", red: "#ff6a6b", blue: "#5b9bfe" };

export default function SortingVision() {
  const [frame, setFrame] = useState(0);
  const [color, setColor] = useState("");
  const [shape, setShape] = useState("");
  const { image, pieces } = captures[frame];
  const matches = pieces.filter(
    (p) => (!color || p.color === color) && (!shape || p.shape === shape),
  );
  const target = matches.length === 1 ? matches[0] : null;

  function togglePiece(piece) {
    const clear = target === piece;
    setColor(clear ? "" : piece.color);
    setShape(clear ? "" : piece.shape);
  }

  return (
    <div className="demo sorting">
      <div className="sorting-camera">
        <div className="sorting-board">
          <img
            src={image}
            alt="Overhead camera showing five pieces on a dot grid and the collection box below them"
            width="551"
            height="701"
          />
          {/* Fixed opening in rectified pixels from SO101Arm/sorter/geometry.py. */}
          <svg viewBox="0 0 551 701" aria-hidden="true">
            <path
              d="M201 458 250 430 314 532 265 558Z M247 494h21m-10 -10v20"
              fill="none"
              stroke="#2cdbf8"
              strokeWidth="4"
            />
          </svg>
          <span className="sorting-box">Collection box</span>
          {pieces.map((piece, i) => (
            <button
              key={i}
              className="sorting-pin"
              style={{
                left: (piece.x / 551) * 100 + "%",
                top: (piece.y / 701) * 100 + "%",
              }}
              data-match={matches.includes(piece)}
              aria-label={`Piece ${i + 1}, ${piece.color} ${piece.shape}`}
              aria-pressed={target === piece}
              onClick={() => togglePiece(piece)}
            >
              <span>{i + 1}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="sorting-panel">
        <div className="row sorting-caption">
          <span>
            Capture {frame + 1} / {captures.length}
          </span>
          <button onClick={() => setFrame((frame + 1) % captures.length)}>
            Switch capture ↻
          </button>
        </div>
        <div className="sorting-filters">
          <select
            aria-label="Color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          >
            <option value="">All colors</option>
            <option value="green">Green</option>
            <option value="red">Red</option>
            <option value="blue">Blue</option>
          </select>
          <select
            aria-label="Shape"
            value={shape}
            onChange={(e) => setShape(e.target.value)}
          >
            <option value="">All shapes</option>
            <option value="cylinder">Cylinder</option>
            <option value="cube">Cube</option>
            <option value="triangle">Triangle</option>
          </select>
        </div>
        <div className="sorting-list">
          <div className="sorting-line" aria-hidden="true">
            <span>ID</span>
            <span>Color</span>
            <span>Shape</span>
            <span>Fit</span>
          </div>
          {pieces.map((piece, i) => (
            <button
              key={i}
              className="sorting-line"
              data-match={matches.includes(piece)}
              aria-label={`Piece ${i + 1}, ${piece.color} ${piece.shape}, fit ${piece.fit.toFixed(2)}`}
              aria-pressed={target === piece}
              onClick={() => togglePiece(piece)}
            >
              <span>{i + 1}</span>
              <span>
                <i style={{ background: colors[piece.color] }} />
                {piece.color}
              </span>
              <span>{piece.shape}</span>
              <span>{piece.fit.toFixed(2)}</span>
            </button>
          ))}
        </div>
        <div className="row sorting-result">
          <span role="status">
            {target
              ? `X ${Math.round(target.x)} · Y ${Math.round(target.y)} mm`
              : `${matches.length} of ${pieces.length} matched`}
          </span>
          <button
            disabled={!color && !shape}
            onClick={() => {
              setColor("");
              setShape("");
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
