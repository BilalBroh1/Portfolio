import { lazy, Suspense, useEffect, useState } from "react";
import samples from "../data/battery.json";

const DduDemo = lazy(() => import("./DduDemo"));
const DigitReader = lazy(() => import("./DigitReader"));
const LDM2IM = lazy(() => import("./LDM2IM"));
const SortingVision = lazy(() => import("./SortingVision"));

function Folio() {
  const [number, setNumber] = useState("FS-104B");
  const [status, setStatus] = useState("review");
  const approved = status === "approved";
  function submit(e) {
    e.preventDefault();
    if (approved) {
      setNumber("FS-104B");
      setStatus("review");
    } else setStatus(number.trim() === "FS-1048" ? "approved" : "error");
  }
  return (
    <form className="demo" onSubmit={submit}>
      <p>Does the extracted number match the original?</p>
      <div className="row fields">
        <div className="paper">
          <strong>Forma Studio</strong>
          <br />
          Invoice # FS-1048
          <hr />
          Design services · $1,000
        </div>
        <label>
          Extracted number
          <input
            value={number}
            disabled={approved}
            onChange={(e) => {
              setNumber(e.target.value);
              setStatus("review");
            }}
          />
        </label>
      </div>
      <div className="row">
        <span role="status">
          {approved
            ? "Approved · FS-1048"
            : status === "error"
              ? "Check the last character."
              : "One field needs review"}
        </span>
        <button className="action">{approved ? "Reset" : "Approve"}</button>
      </div>
    </form>
  );
}

function Chart({ values, threshold, label }) {
  const points = values
    .map((v, i) => (i * 600) / (values.length - 1) + "," + (140 - v * 140))
    .join(" ");
  return (
    <svg
      className="chart"
      viewBox="0 0 600 140"
      preserveAspectRatio="none"
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient id="fade" x2="0" y2="1">
          <stop stopColor="var(--accent)" stopOpacity=".18" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {threshold && (
        <path d="M0 70H600" stroke="var(--line)" strokeDasharray="3 6" />
      )}
      <path d={"M0 140 L" + points + " L600 140Z"} fill="url(#fade)" />
      <polyline
        points={points}
        stroke="var(--accent)"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function probe(slow) {
  return Math.round(
    slow ? 860 + Math.random() * 160 : 110 + Math.random() * 110,
  );
}
function Pulse() {
  const [slow, setSlow] = useState(false);
  const [values, setValues] = useState(() =>
    Array.from({ length: 101 }, (_, i) => probe(i > 27 && i < 50)),
  );
  const [paused, pause] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      const sample = probe(slow);
      setValues((previous) => [...previous.slice(1), sample]);
    }, 400);
    return () => clearInterval(timer);
  }, [slow, paused]);
  const last = values.at(-1);
  const checking = last > 560 !== values.at(-2) > 560;
  return (
    <div className="demo">
      <div className="row">
        <span role="status" className={last > 560 ? "warning" : ""}>
          ● {checking ? "Checking…" : last > 560 ? "High latency" : "Healthy"}
        </span>
        <span className="metric">{last} ms</span>
      </div>
      <Chart
        values={values.map((v) => v / 1120)}
        threshold
        label="Simulated response times, with a threshold of 560 milliseconds"
      />
      <div className="row">
        <div className="tools">
          <button
            aria-label={paused ? "Resume chart" : "Pause chart"}
            onClick={() => pause(!paused)}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path
                fill="currentColor"
                d={paused ? "M3 1L13 7L3 13Z" : "M3 2h3v10H3zM8 2h3v10H8z"}
              />
            </svg>
          </button>
          <small>Two slow checks trigger an alert</small>
        </div>
        <button
          className="action"
          onClick={() => {
            setSlow(!slow);
            pause(false);
          }}
        >
          {slow ? "Restore service" : "Inject latency"}
        </button>
      </div>
    </div>
  );
}

function Relay() {
  const [count, setCount] = useState(0);
  const [reuse, setReuse] = useState(true);
  const running = count > 0 && count < 10;
  const keys = Array.from({ length: 10 }, (_, i) =>
    reuse ? "order-482" : "order-" + i,
  );
  const settled = new Set(keys.slice(0, count)).size;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setCount(count + 1), 140);
    return () => clearTimeout(timer);
  }, [count, running]);
  return (
    <div className="demo">
      <div className="row">
        <span>Operating → Payroll</span>
        <span className="metric">$125.00</span>
      </div>
      <label className="reuse">
        <input
          type="checkbox"
          checked={reuse}
          disabled={running}
          onChange={(e) => {
            setCount(0);
            setReuse(e.target.checked);
          }}
        />
        Reuse one payment key for all ten requests
      </label>
      <div className="requests">
        {keys.map((key, i) => (
          <span
            key={i}
            className={keys.indexOf(key) === i && i < count ? "paid" : ""}
          >
            {count === 0
              ? "Ready"
              : i >= count
                ? "Queued"
                : keys.indexOf(key) === i
                  ? "Paid"
                  : "Replay"}
          </span>
        ))}
      </div>
      <div className="row">
        <span role="status">
          {!count
            ? "Payment simulation"
            : running
              ? "Processing…"
              : settled +
                " settled · " +
                (count - settled) +
                " replays · $" +
                (125 * settled).toLocaleString("en-US") +
                " moved"}
        </span>
        <button
          className="action"
          disabled={running}
          onClick={() => setCount(1)}
        >
          {count === 10 ? "Run again" : "Run 10 requests"}
        </button>
      </div>
    </div>
  );
}

function Choices({ label, options, value, onChange }) {
  return (
    <div className="choices" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o} aria-pressed={o === value} onClick={() => onChange(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}

// Group 8, results/final/ladder_table.md. Each pair is [validation MAE, holiday MAE] in MW.
const errors = {
  "No weather": [
    [755, 1172.5],
    [889.6, 1341.3],
  ],
  Climatology: [
    [734.9, 1099.4],
    [927.5, 1429.4],
  ],
  Simulated: [
    [611.1, 831.2],
    [765.5, 1214.4],
  ],
  Perfect: [
    [523.4, 551],
    [592.5, 783.2],
  ],
};
function Gridsite() {
  const [weather, setWeather] = useState("Simulated");
  const [days, setDays] = useState("All days");
  const column = days === "All days" ? 0 : 1;
  return (
    <div className="demo">
      <Choices
        label="Weather information"
        options={Object.keys(errors)}
        value={weather}
        onChange={setWeather}
      />
      <div aria-live="polite">
        {errors[weather].map((values, i) => (
          <div className="bar" key={i}>
            <span>{i ? "LSTM" : "Ridge"}</span>
            <div style={{ width: values[column] / 15 + "%" }} />
            <strong>{values[column].toFixed(1)} MW</strong>
          </div>
        ))}
      </div>
      <div className="row">
        <small>Mean absolute error · 2023</small>
        <Choices
          label="Validation period"
          options={["All days", "Holidays"]}
          value={days}
          onChange={setDays}
        />
      </div>
    </div>
  );
}

function Battery() {
  const [pack, setPack] = useState(1);
  const [cutoff, setCutoff] = useState(70);
  const { voltages, predicted, actual } = samples[pack - 1];
  const low = Math.min(...voltages),
    high = Math.max(...voltages);
  return (
    <div className="demo">
      <div className="row">
        <span>Test pack</span>
        <Choices
          label="Test pack"
          options={[1, 2, 3]}
          value={pack}
          onChange={setPack}
        />
      </div>
      <Chart
        label="21 pulse-test voltages"
        values={voltages.map((v) => 0.1 + (0.8 * (v - low)) / (high - low))}
      />
      <div className="row">
        <small>
          Voltage range · {low.toFixed(2)}–{high.toFixed(2)} V
        </small>
        <small>Measured health · {actual}%</small>
      </div>
      <label>
        Health cutoff · {cutoff}%
        <input
          type="range"
          min="50"
          max="100"
          value={cutoff}
          onChange={(e) => setCutoff(Number(e.target.value))}
        />
      </label>
      <span role="status">
        Predicted health · {predicted}% ·{" "}
        {predicted >= cutoff ? "Healthy" : "Below cutoff"}
      </span>
    </div>
  );
}

function Caddie() {
  const [course, setCourse] = useState("Royal Ashburn");
  const [players, setPlayers] = useState(2);
  const [holes, setHoles] = useState(9);
  const [cart, setCart] = useState("Walk");
  const green = course === "Lyndebrook" ? 32 : holes === 9 ? 42 : 68;
  const perPlayer = green + (cart === "Cart" ? 18 : 0);
  return (
    <div className="demo">
      <Choices
        label="Course"
        options={["Royal Ashburn", "Lyndebrook"]}
        value={course}
        onChange={(choice) => {
          setCourse(choice);
          if (choice === "Lyndebrook") setHoles(9);
        }}
      />
      <div className="row">
        <span>Players</span>
        <Choices
          label="Players"
          options={[1, 2, 3, 4]}
          value={players}
          onChange={setPlayers}
        />
      </div>
      <div className="row">
        <span>Holes</span>
        <Choices
          label="Holes"
          options={course === "Lyndebrook" ? [9] : [9, 18]}
          value={holes}
          onChange={setHoles}
        />
      </div>
      <div className="row">
        <span>Transport</span>
        <Choices
          label="Transport"
          options={["Walk", "Cart"]}
          value={cart}
          onChange={setCart}
        />
      </div>
      <div className="row">
        <small>Demo price · CA${perPlayer} per player</small>
        <strong role="status">CA${players * perPlayer} total</strong>
      </div>
    </div>
  );
}

const demos = {
  folio: Folio,
  pulse: Pulse,
  relay: Relay,
  ldm2im: LDM2IM,
  so101: SortingVision,
  ddu: DduDemo,
  gridsite: Gridsite,
  caddie: Caddie,
  "digit-reader": DigitReader,
  "battery-pack-soh": Battery,
};
export default function Demo({ slug, displayRef }) {
  const Component = demos[slug];
  return (
    <Suspense
      fallback={
        slug === "ldm2im" ? (
          <div className="demo ridge-loading" role="status">
            Generating Alpine Ridge…
          </div>
        ) : (
          <p>Loading demo…</p>
        )
      }
    >
      <Component displayRef={displayRef} />
    </Suspense>
  );
}
