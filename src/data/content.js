export const person = {
  name: "Bilal Brohi",
  initials: "BB",
  email: "Bilalbrohi614@gmail.com",
  github: "https://github.com/BilalBroh1",
  linkedin: "https://www.linkedin.com/in/bilal-b-83b4b62a7/",
};

export const projects = [
  {
    slug: "folio",
    featured: true,
    title: "Folio",
    type: "Document review",
    demo: "Review an invoice",
    description:
      "Turn receipts and invoices into searchable records, with a review step for uncertain fields.",
    tags: ["FastAPI", "React", "PostgreSQL", "Docker"],
    github: person.github + "/Folio",
    overview:
      "A misread invoice number can make a payment hard to trace. Folio keeps the original document beside seven extracted fields so a reviewer can check a questionable value before approving it.",
    implementation:
      "A FastAPI service validates the extracted fields and checks totals. PostgreSQL stores the documents, corrections and benchmark runs. The workspace supports Gemini and OpenAI for extraction, plus a local text parser.",
    result:
      "The local parser matched 1,690 of 1,750 fields across 250 synthetic text documents and flagged all 80 deliberately mismatched totals.",
    instruction:
      "Compare the extracted number with the invoice, correct the last character and approve the record.",
  },
  {
    slug: "pulse",
    featured: true,
    title: "Pulse",
    type: "API monitoring",
    demo: "Payments API",
    description:
      "Track response times across three simulated services and follow an incident from detection through recovery.",
    tags: ["FastAPI", "React", "PostgreSQL", "Prometheus", "Grafana"],
    github: person.github + "/Pulse",
    overview:
      "An API can return successful responses and still keep customers waiting. Pulse tracks uptime, errors and 95th-percentile latency separately so slow requests surface even when uptime looks fine.",
    implementation:
      "The monitoring service checks each API every two seconds. Two consecutive unhealthy checks open an incident. The dashboard shows its history, and Prometheus and Grafana expose the underlying metrics.",
    result:
      "In a local test, Pulse detected all 12 injected faults with no duplicate incidents. Median detection time was 3.9 seconds.",
    instruction:
      "Inject latency to trigger an alert, then restore the service. This simulation speeds up the checks.",
  },
  {
    slug: "relay",
    featured: true,
    title: "Relay",
    type: "Payment simulator",
    demo: "Payment retries",
    description:
      "See what happens when ten requests try to move the same $125 at once.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker"],
    github: person.github + "/Relay",
    overview:
      "When a payment request times out, a client may retry it before it knows whether the first transfer succeeded. Relay simulates this race across three API workers using fictional balances.",
    implementation:
      "A unique idempotency key ties retries to one transfer. PostgreSQL locks accounts in a consistent order and commits the debit and credit together. A reconciliation check compares balances with ledger entries.",
    result:
      "In a local benchmark with 25 concurrent requests, Relay settled 3,000 transfers without a reconciliation failure. Median throughput across three runs was 227 transfers per second.",
    instruction:
      "Run the batch with one shared payment key. Then uncheck the box and compare the amount that moves when each request has a different key.",
  },
  {
    slug: "ldm2im",
    featured: true,
    demoLabel: "Project",
    title: "LDM2IM",
    type: "LiDAR point cloud viewer",
    demo: "Alpine Ridge",
    description:
      "Explore a LiDAR scan in 3D, inspect individual measurements and export the points you want to keep.",
    tags: ["JavaScript", "Three.js", "WebGL", "Vite"],
    github: person.github + "/LDM2IM",
    overview:
      "LDM2IM stands for LiDAR Dot Map to Interactive Model. It turns a scanner’s distance readings into a 3D map. You can orbit a scene, look straight down to see a floor plan or select a single point to check its coordinates. Scans stay on your device.",
    implementation:
      "For an ESP32 scan, the viewer uses each reading’s pan angle, tilt angle and distance to calculate its 3D position. Three.js draws the points individually so gaps in the scan stay visible. Color can show elevation, distance or signal strength.",
    result:
      "The full viewer supports files with up to two million points. You can filter out weak readings and duplicates, then export the remaining points as CSV or PLY.",
    instruction:
      "Drag to orbit the generated landscape. Tap a point to check its elevation, or switch to the top view to trace the river.",
  },
  {
    slug: "so101",
    featured: true,
    demoLabel: "Camera captures",
    title: "SO-101",
    type: "Robotic sorting arm",
    demo: "Sorting vision",
    description:
      "Pick out a green cylinder among five pieces and watch the SO-101 arm move it into the collection box.",
    tags: ["Python", "OpenCV", "NumPy", "LeRobot"],
    github: person.github + "/SO101Arm",
    instruction:
      "Select a piece in the photo or filter by color and shape. Switch captures to see where the same target appears on the board.",
    overview:
      "I built this sorting arm with an electrical engineer. The vision system needs to distinguish a green cylinder from a green cube and a green triangular prism. An overhead camera gives the vision dashboard a view of the pieces and the collection box.",
    implementation:
      "OpenCV uses a grid of dots spaced 50 mm apart to correct the camera perspective. The software separates regions by color and compares their outlines with projected shapes. The fit score measures how closely the outlines overlap. A fixed outline marks the box opening.",
    result:
      "In both camera captures, three pieces match green. Adding the cylinder filter narrows the selection to one piece, even after the pieces change places. The pickup video shows the physical arm gripping the cylinder and releasing it into the box.",
    videos: [
      {
        title: "Sorting dashboard",
        description:
          "The camera view labels each piece. The panel shows its color and shape, and an outline marks the collection box.",
        src: "/videos/so101-ui.mp4",
      },
      {
        title: "Green cylinder pickup",
        description:
          "The green cylinder moves after the pickup command. The arm grabs it at its new position and drops it into the collection box.",
        src: "/videos/so101-pickup.mp4",
      },
    ],
  },
  {
    slug: "ddu",
    title: "DDU",
    featured: true,
    type: "Sim racing display",
    demo: "296 GT3 dash",
    description:
      "A replica of the Bosch driver display unit in the Ferrari 296 GT3, built for a sim racing rig.",
    tags: ["CAD", "3D printing", "PETG", "Acrylic"],
    instruction:
      "Move the RPM slider to light the LEDs, then shift up or down. The demo simulates six forward gears and neutral. Speed is in km/h.",
    overview:
      "I worked with an electrical engineer to build a display that sits just above the steering wheel. The selected gear fills the center of the screen, with speed and engine data on either side. A row of LEDs tells the driver when to shift.",
    implementation:
      "A three-piece printed enclosure holds the display and 1.5 mm acrylic light diffusers. A slotted bridge connects the housing to a Simagic Alpha EVO Pro wheelbase and lets the driver adjust its height.",
    result:
      "Early prototypes had misaligned edges, tight diffuser pockets and obstructions along the cable path. Revised plates made room for the wiring and acrylic. After checking the fit with two full-size test gauges, we mounted the display above the wheel and tested it on the rig.",
    photo: {
      src: "/images/ddu-mounted.webp",
      alt: "The finished DDU mounted above the Simagic wheel, showing its Bosch startup screen",
    },
    videos: [
      {
        title: "On the rig",
        description:
          "The mounted display at startup and in use. Watch the shift lights build as the engine revs, then drop as the driver shifts into second.",
        src: "/videos/ddu.mp4",
      },
    ],
  },
  {
    slug: "gridsite",
    title: "Gridsite",
    type: "Energy forecasting",
    demo: "Ontario electricity demand",
    description:
      "How much does a better weather forecast improve a week of electricity demand predictions?",
    tags: ["Python", "PyTorch", "scikit-learn", "Pandas"],
    overview:
      "Our team used four weeks of hourly demand to predict Ontario’s next 168 hours. We paired IESO demand data with weather observations from Toronto Pearson and compared a last-week baseline, Ridge regression, an LSTM and a Transformer.",
    implementation:
      "I built the last-week and Ridge baselines, tuned Ridge regularization and varied the weather forecast error. I also analyzed errors by day, hour, month and holiday and checked the web demo against the prediction script.",
    result:
      "On the 2023 validation set, adding a simulated weather forecast reduced Ridge’s mean absolute error from 755.0 to 611.1 MW. Perfect weather information served as an upper bound on what the forecasts could offer.",
    instruction:
      "Compare weather inputs for Ridge and the revised LSTM. Values are mean absolute errors from three validation runs. Lower is better.",
  },
  {
    slug: "caddie",
    title: "Caddie",
    type: "Conversational booking",
    demo: "Plan a round",
    description:
      "Book a tee time through a conversation using speech, typed answers or quick replies.",
    tags: ["JavaScript", "Web Speech API", "CSS", "Node.js"],
    github: "https://github.com/Huzaifa-Farhan/caddie-golf-avatar",
    overview:
      "Caddie guides golfers through a demo booking at two Durham Region courses. A running summary shows the selected time, group size, equipment and estimated price as the conversation progresses.",
    implementation:
      "The team prototype accepts several details in one reply and asks for clarification when an answer is ambiguous. Changing a course clears incompatible choices while preserving answers that still apply.",
    result:
      "The entire booking flow works without a microphone. Golfers can edit an answer, review a spoken or written recap and export the confirmed demo booking to a calendar.",
    instruction:
      "Choose a course and group size to estimate green fees in Canadian dollars before tax. This preview makes no reservation.",
  },
  {
    slug: "digit-reader",
    title: "DigitReader",
    type: "Computer vision",
    demo: "Draw a digit",
    description:
      "Sketch a number and see how a neural network interprets your handwriting.",
    tags: ["Python", "PyTorch", "Flask", "NumPy"],
    github: person.github + "/handwritten-digit-recognizer",
    overview:
      "DigitReader turns freehand strokes into a prediction from zero to nine. The original Flask application crops the ink, resizes it and centers it before passing it to a two-layer convolutional network.",
    implementation:
      "I trained the PyTorch classifier on MNIST using dropout, Adam and cross-entropy loss. The API returns probabilities for all ten classes so the interface can show close calls.",
    result:
      "The original CNN exceeded 98% accuracy on 10,000 MNIST test images. This page uses a separate lightweight model trained on downsampled MNIST digits for local inference.",
    instruction:
      "Draw a single digit with your mouse or finger. Release to compare the top predictions. Nothing leaves your browser.",
  },
  {
    slug: "battery-pack-soh",
    title: "BatteryPackSOH",
    type: "Battery diagnostics",
    demo: "Pack health",
    description:
      "Explore how pulse-test voltages help estimate a retired lithium-ion battery’s state of health.",
    tags: ["Python", "scikit-learn", "Pandas", "Flask"],
    github: person.github + "/BatteryPackSOH",
    overview:
      "The application estimates how much of a pack’s original capacity remains after use. A reviewer can load pulse-test data, compare an estimate with a known measurement and set a threshold for the classification.",
    implementation:
      "A linear regression model learns from 21 voltage readings and the pack’s state of energy in the PulseBat dataset. The original Flask console also includes an assistant to explain the prediction.",
    result:
      "The model achieved an R² of 0.95 on the held-out split. The samples below use predictions from the same training procedure and split.",
    instruction:
      "Switch between test packs, then move the cutoff to see how the same prediction can lead to a different classification.",
  },
].map((project) => ({
  ...project,
  videos: project.videos ?? [
    {
      title: "Demo video",
      description:
        project.slug === "gridsite"
          ? "Walkthrough of the validation results explorer."
          : project.type + " walkthrough.",
      src: "/videos/" + project.slug.replaceAll("-", "") + ".mp4",
    },
  ],
}));
