
export const person = {
  // Your name and the two-letter mark shown in the nav logo
  name: "Bilal Brohi",
  initials: "BB",
  role: "Software Engineering Student",
  // The big serif headline in the hero. Keep it short and human.
  // Wrap words in *asterisks* to render them in italic serif.
  headline: "I build practical software that turns ideas into usable products.",
  // One or two sentences under the headline
  intro:
    "I'm a third year software engineering student who cares about clean architecture, thoughtful interfaces, and shipping quality software.",
  location: "Toronto, Canada",
  email: "Bilalbrohi614@gmail.com",
  socials: [
    { label: "GitHub", url: "https://github.com/BilalBroh1" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/bilal-b-83b4b62a7/" },
    { label: "Resume", url: "/resume.pdf" },
  ],
};

export const about = {
  paragraphs: [
    "I’m a third-year Software Engineering student at Ontario Tech University, working toward my Bachelor of Engineering degree. I have experience building full-stack web applications, working with databases and APIs, and completing technical projects in areas such as artificial intelligence, operating systems, networking, and cloud technologies. I enjoy taking ideas from concept to implementation, focusing on both system design and user experience.",
    "Outside of coursework, I work on personal projects, experiment with electronics, computer vision and embedded systems, and design parts in Fusion 360. I’m currently seeking internship and opportunities where I can contribute to meaningful projects, learn from experienced engineers, and continue growing as a software engineer.",
  ],
  // Quick facts shown beside the about text
  facts: [
    { label: "Currently", value: "3rd year, B.Eng Software Engineering" },
    { label: "Focus", value: "Web development, Automation, AI, Computer Vision" },
    { label: "Looking for", value: "Fall 2026 internships" },
    { label: "Based in", value: "Toronto, Canada" },
  ],
};

// Shown in the "Toolkit" list in the About section
export const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "Java",
  "SQL",
  "Git",
  "REST APIs",
  "Tailwind CSS",
  "Docker",
  "Agile",
  "Pandas",
  "NumPy",
  "OpenCV",
  "TensorFlow",
  "PyTorch",
  "Flask",
  "AWS",
  "C++"
];


export const now = [
  {
    icon: "award",
    status: "Pursuing",
    title: "Machine Learning Specialization",
    note: "Working through **Stanford University**'s Machine Learning Specialization to deepen my ML fundamentals.",
  },
  {
    icon: "code",
    status: "Building",
    title: "GroupFlow",
    note: "Working with a team of engineers to change the way group work gets done.",
    link: "https://groupflow.ca/",
  },
  {
    icon: "briefcase",
    status: "Applying",
    title: "Fall 2026 internships",
    note: "Looking for a software engineering internship for Fall 2026 where I can ship real things.",
  },
];

/**
 * Your projects. The layout supports 1–4 of these.
 * Clicking a project opens its own page at /work/<slug>.
 *
 *  - `slug`      URL for the detail page (lowercase, no spaces)
 *  - `github`    link shown on the detail page's "View source" button
 *  - `video`     demo video for the detail page. Either a file you drop in
 *                the public folder (e.g. "/videos/coursely.mp4") or a
 *                YouTube / Vimeo link. Leave "" to show a coming-soon panel.
 *  - `overview`  paragraphs describing the project on its detail page
 *  - `highlights` bullet list of the best features / things you learned
 *  - `mockup`    placeholder artwork: "dashboard" | "mobile" | "editor" | "chart"
 */
export const projects = [
  {
    slug: "digit-reader",
    title: "DigitReader",
    description:
      "A convolutional neural network that reads handwritten digits, with a canvas web app for drawing a digit and getting a live prediction.",
    tags: ["Python", "PyTorch", "Flask", "NumPy"],
    type: "Computer Vision",
    year: "2026",
    github: "https://github.com/BilalBroh1",
    video: "/videos/digitreader.mp4",
    overview: [
      "DigitReader is a convolutional neural network trained on the MNIST dataset to recognize handwritten digits. The PyTorch model two convolutional layers with max pooling and dropout feeding a small classifier head is trained with Adam and cross-entropy loss, reaching 98%+ accuracy on the 10,000 image test set.",
      "A Flask web app wraps the trained model: you draw a digit on a canvas and the server crops the ink, scales it, and centres it by centre of mass to match how the original MNIST images were produced, then returns the prediction with per digit confidence scores.",
    ],
    highlights: [
      "Two layer CNN with dropout regularization trained end to end in PyTorch",
      "98%+ accuracy on MNIST's 10,000 held-out test images",
      "Canvas drawings preprocessed MNIST style cropped, rescaled, and centred by centre of mass for reliable real world input",
      "Flask REST endpoint returning a live per-digit probability breakdown",
    ],
    mockup: "dashboard",
  },
  {
    slug: "battery-pack-soh",
    title: "BatteryPackSOH",
    description:
      "Predicts the state of health of lithium ion battery packs from pulse test voltages, with an interactive console and battery assistant.",
    tags: ["Python", "scikit-learn", "Pandas", "Flask"],
    type: "Machine Learning",
    year: "2025",
    github: "https://github.com/BilalBroh1",
    video: "/videos/batterypacksoh.mp4",
    overview: [
      "BatteryPackSOH estimates how much usable life is left in retired lithium ion battery packs from a single pulse test. Trained on the PulseBat dataset, a regression model over 21 pulse voltages plus state of energy predicts each pack's state of health, reaching an R² of 0.95 on held out packs.",
      "A web console lets you enter pack voltages or load a real sample from the test split, classifies the pack as healthy or degraded against a configurable threshold, and pairs the result with a battery assistant that explains what the numbers mean.",
    ],
    highlights: [
      "R² of 0.95 and mean absolute error of ~0.014 SOH on the held out test split",
      "Pandas preprocessing pipeline over the PulseBat retired-pack dataset",
      "Configurable health threshold separating healthy packs from end of life ones",
      "Chat assistant that interprets each prediction and answers battery questions",
    ],
    mockup: "chart",
  },
  // ── Add up to two more projects here when they're ready ──
  // {
  //   slug: "project-three",
  //   title: "Project Three",
  //   description: "One sentence on what it does and why it's interesting.",
  //   tags: ["Tech", "Stack"],
  //   type: "Web App",
  //   year: "2026",
  //   github: "https://github.com/yourusername/project-three",
  //   video: "",
  //   overview: ["A paragraph about the project."],
  //   highlights: ["A standout feature"],
  //   mockup: "editor",
  // },
];
