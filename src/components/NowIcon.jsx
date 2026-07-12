/**
 * Flat greyscale icons with dark outlines for the "Now" section,
 * drawn inline so no image assets are needed.
 */

const INK = "#1c1c30";

function Award(props) {
  const scallops = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    return [24 + 11.5 * Math.cos(angle), 19 + 11.5 * Math.sin(angle)];
  });
  return (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <path d="M17 28 10 43l8.5-3.5L22 45l5-12" fill="#b9b9b7" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M31 28l7 15-8.5-3.5L26 45l-5-12" fill="#9a9a98" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {scallops.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3.4" fill="#5c5c5a" stroke={INK} strokeWidth="2" />
      ))}
      <circle cx="24" cy="19" r="11.5" fill="#5c5c5a" stroke={INK} strokeWidth="2" />
      <circle cx="24" cy="19" r="8" fill="#e4e4e2" stroke={INK} strokeWidth="2" />
      <circle cx="24" cy="19" r="4.5" fill="none" stroke={INK} strokeWidth="2" />
    </svg>
  );
}

function Code(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <path d="M17 8l4 4-10 12 10 12-4 4L3 24z" fill="#b9b9b7" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M31 8l-4 4 10 12-10 12 4 4 14-16z" fill="#9a9a98" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <circle className="now-code-dot" style={{ animationDelay: "0s" }} cx="16.5" cy="24" r="3" fill="#d0d0ce" stroke={INK} strokeWidth="2" />
      <circle className="now-code-dot" style={{ animationDelay: "0.16s" }} cx="24" cy="24" r="3" fill="#d0d0ce" stroke={INK} strokeWidth="2" />
      <circle className="now-code-dot" style={{ animationDelay: "0.32s" }} cx="31.5" cy="24" r="3" fill="#d0d0ce" stroke={INK} strokeWidth="2" />
    </svg>
  );
}

function Briefcase(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <path d="M18 15v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3" stroke={INK} strokeWidth="2.4" />
      <rect x="6" y="15" width="36" height="26" rx="5" fill="#c2c2c0" stroke={INK} strokeWidth="2" />
      <path d="M6 27h36v9a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="#9c9c9a" stroke={INK} strokeWidth="2" />
      <rect x="20" y="23.5" width="8" height="6.5" fill="#e8e8e6" stroke={INK} strokeWidth="2" />
    </svg>
  );
}

const icons = { award: Award, code: Code, briefcase: Briefcase };

// Continuous motion applied to the whole SVG (code's dots animate on their own)
const motion = { award: "now-award", briefcase: "now-briefcase" };

export default function NowIcon({ name, className = "" }) {
  const Icon = icons[name];
  if (!Icon) return null;
  const animClass = motion[name] ?? "";
  return <Icon className={`${className} ${animClass}`.trim()} aria-hidden />;
}
