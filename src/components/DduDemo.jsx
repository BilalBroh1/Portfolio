import "../ddu/display.js";

export default function DduDemo({ displayRef }) {
  return (
    <div className="demo">
      <race-display ref={displayRef} />
    </div>
  );
}
