// A standalone, browser-only simulation. Loaded as a classic script or via Vite.
(() => {
  // Approximate km/h per 1,000 rpm. Shifting between forward gears preserves
  // road speed unless the engine hits the idle or rev limit.
  const ratios = [0, 13.6, 19.1, 24.2, 29, 34, 39.5];
  const idle = 1000,
    limit = 8000;
  const clamp = (rpm) => Math.min(limit, Math.max(idle, Math.round(rpm)));

  function paint(canvas, rpm, gear) {
    const ctx = canvas.getContext("2d");
    const speed = Math.round((rpm * ratios[gear]) / 1000);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(1.5, 1.5);

    // The enclosure is 194 mm wide with a curved top and tapered lower edges.
    const shell = new Path2D(
      "M1 85Q1 70 16 65Q388 -63 760 65Q775 70 775 85V404Q775 411 772 420L729 522Q725 533 714 533H62Q51 533 47 522L4 420Q1 411 1 404Z",
    );
    const graphite = ctx.createLinearGradient(0, 0, 80, 535);
    graphite.addColorStop(0, "#373c44");
    graphite.addColorStop(0.34, "#1a1d23");
    graphite.addColorStop(1, "#101215");
    ctx.fillStyle = graphite;
    ctx.fill(shell);
    ctx.strokeStyle = "#555b62";
    ctx.lineWidth = 2;
    ctx.stroke(shell);
    function rect(x, y, w, h, r, fill) {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.fillStyle = fill;
      ctx.fill();
    }
    function lamp(x, y, active, ink) {
      rect(x - 14, y - 8, 28, 16, 5, "#0b0e12");
      ctx.shadowColor = ink;
      ctx.shadowBlur = active ? 22 : 0;
      rect(x - 11, y - 5, 22, 10, 3, active ? ink : "#30353c");
      ctx.shadowBlur = 0;
    }
    const xs = [-45.5, -37, -17.2, -10.4, -3.4, 3.4, 10.4, 17.2, 37, 45.5];
    xs.forEach((x, i) =>
      lamp(
        388 + x * 4,
        Math.abs(x) > 25 ? 57 : 43,
        rpm >= 3000 + i * 500,
        i < 4 ? "#55ff71" : i < 7 ? "#ffdb38" : "#ff4348",
      ),
    );
    for (const x of [38, 738]) {
      for (let i = 0; i < 5; i++) lamp(x, 137 + i * 28, rpm >= 7600, "#51bcff");
    }

    rect(90, 122, 596, 339, 10, "#080a0f");
    rect(98, 132, 580, 318, 3, "#0e1826");
    const white = "#f3f6ff";
    const blue = "#55d4ff";
    function text(value, x, y, size, ink = white, weight = 700) {
      ctx.fillStyle = ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = weight + " " + size + "px Arial, sans-serif";
      ctx.fillText(value, x, y);
    }
    rect(124, 170, 528, 13, 1, "#344452");
    rect(124, 170, (528 * rpm) / limit, 13, 1, rpm >= 7400 ? "#ff5359" : blue);
    for (let i = 0; i <= 8; i++) {
      text(i, 124 + i * 66, 151, 18);
      rect(123 + i * 66, 163, 2, 23, 0, white);
    }
    function cell(x, y, w, h, label, value, size = 29, ink = "#c8d7e8") {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, h);
      ctx.font = "bold 17px Arial, sans-serif";
      const width = ctx.measureText(label).width + 9;
      rect(x + (w - width) / 2, y - 9, width, 18, 0, "#0e1826");
      text(label, x + w / 2, y, 17, ink);
      text(value, x + w / 2, y + h / 2 + 5, size);
    }
    cell(124, 206, 87, 52, "T Water", "81");
    cell(220, 206, 88, 52, "V Batt", "14.2");
    cell(124, 274, 87, 52, "T Oil", "91");
    cell(220, 274, 88, 52, "T Gear", "116");
    cell(124, 342, 184, 52, "Lap time", "00:00:00", 28);
    cell(318, 206, 139, 52, "Lap diff", "0.00");
    cell(
      318,
      274,
      139,
      120,
      "Gear",
      gear || "N",
      98,
      rpm >= 7400 ? "#ff5359" : white,
    );
    cell(467, 206, 185, 52, "Speed", speed, 38);
    cell(467, 274, 55, 52, "ABS", 8, 28, "#f5d66c");
    cell(532, 274, 55, 52, "TC", 7, 28, blue);
    cell(597, 274, 55, 52, "MAP", 1, 28, "#ffab5e");
    cell(467, 342, 185, 52, "Fuel", "52.7", 32);
    const shift = rpm >= 7400;
    rect(123, 406, 530, 32, 2, shift ? "#da283a" : "#25384f");
    text(shift ? "SHIFT" : rpm + " RPM", 388, 423, 23);
  }

  class RaceDisplay extends HTMLElement {
    get screen() {
      return this.shadowRoot.querySelector("canvas");
    }
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `
        <style>
          :host{display:block;container-type:inline-size;font:14px Arial,sans-serif;color:var(--ink,#eee)}
          canvas{width:min(100%, 458px);height:auto;display:block;margin:0 auto 18px;filter:drop-shadow(0 5px 5px #0002)}
          .controls{display:flex;align-items:center;gap:18px}
          .engine{flex:1;min-width:0}
          label{display:flex;justify-content:space-between;align-items:center;font-weight:600;font-variant-numeric:tabular-nums}
          input{display:block;width:100%;margin:4px 0 0;cursor:pointer;accent-color:var(--accent,#bbef79)}
          button{background:var(--surface,#24272b);border:1px solid var(--line,#40444a);color:inherit;font:inherit;padding:11px 14px;min-height:42px;border-radius:7px;cursor:pointer}
          button:hover:enabled{background:var(--accent,#bbef79);color:var(--bg,#101112)}
          button:disabled{opacity:.45;cursor:default}
          :focus-visible{outline:2px solid var(--accent,#bbef79);outline-offset:3px}
          .gears{display:flex;align-items:center;justify-content:space-between;gap:8px}
          output{font:600 21px Arial,sans-serif;text-align:center;min-width:28px}
          @container(max-width:490px){.controls{display:grid;gap:11px}.gears{display:grid;grid-template-columns:1fr auto 1fr}button{padding:9px 6px}}
        </style>
        <canvas width="1164" height="804" role="img"></canvas>
        <div class="controls">
          <div class="engine">
            <label for="rpm">RPM <span></span></label>
            <input id="rpm" type="range" min="${idle}" max="${limit}" step="1" aria-label="Engine RPM"/>
          </div>
          <div class="gears">
            <button type="button" id="down">− Shift down</button>
            <output aria-label="Gear"></output>
            <button type="button" id="up">Shift up +</button>
          </div>
        </div>`;
      const get = (selector) => root.querySelector(selector);
      const slider = get("input"),
        up = get("#up"),
        down = get("#down"),
        canvas = get("canvas");
      let rpm = 6200,
        gear = 3;
      const update = () => {
        slider.value = rpm;
        get("label span").textContent = rpm.toLocaleString("en-US");
        get("output").textContent = gear || "N";
        up.disabled = gear === ratios.length - 1;
        down.disabled = gear === 0;
        canvas.setAttribute(
          "aria-label",
          `Gear ${gear || "neutral"}, ${rpm} RPM, ${Math.round((rpm * ratios[gear]) / 1000)} km/h${rpm >= 7400 ? ", shift lights on" : ""}`,
        );
        paint(canvas, rpm, gear);
        this.dispatchEvent(new Event("telemetry"));
      };
      function shift(dir) {
        const next = gear + dir;
        if (gear && next) rpm = clamp((rpm * ratios[gear]) / ratios[next]);
        gear = next;
        update();
      }
      up.onclick = () => shift(1);
      down.onclick = () => shift(-1);
      slider.oninput = () => {
        rpm = slider.valueAsNumber;
        update();
      };
      update();
    }
  }
  if (!customElements.get("race-display"))
    customElements.define("race-display", RaceDisplay);
})();
