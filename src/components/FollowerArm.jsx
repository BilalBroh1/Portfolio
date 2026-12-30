import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function FollowerArm() {
  const canvas = useRef(null);
  const drag = useRef(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [requested, setRequested] = useState(false);
  const [viewer, setViewer] = useState(null);
  const [paused, setPaused] = useState(Boolean(reduced));

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setRequested(true);
    });
    observer.observe(canvas.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!requested) return;
    let disposed = false;
    let scene;
    const element = canvas.current;
    const context = element.getContext("webgl2", {
      alpha: true,
      antialias: true,
    });
    if (!context) return;
    import("./armScene")
      .then(({ createArmScene }) => (disposed ? null : createArmScene(context)))
      .then((result) => {
        if (!result) return;
        if (disposed) return result.dispose();
        scene = result;
        setViewer(result);
      })
      .catch(() => {
        // Leave the poster visible if the module or model fails to load.
      });
    return () => {
      disposed = true;
      scene?.dispose();
    };
  }, [requested]);

  useEffect(() => {
    viewer?.play(visible && !paused && drag.current === null);
  }, [viewer, visible, paused]);

  function start(event) {
    if (!viewer || !event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = event.clientX;
    viewer.play(false);
  }
  function move(event) {
    if (!event.isPrimary || drag.current === null) return;
    viewer.turn(
      ((event.clientX - drag.current) * Math.PI) /
        event.currentTarget.clientWidth,
    );
    drag.current = event.clientX;
  }
  function end() {
    drag.current = null;
    viewer?.play(visible && !paused);
  }
  function rotate(event) {
    if (!viewer || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    setPaused(true);
    viewer.turn(((event.key === "ArrowLeft" ? -1 : 1) * Math.PI) / 12);
  }

  return (
    <figure className="follower">
      <div className="follower-stage">
        {!viewer && (
          <img
            src="/models/so101.webp"
            loading="lazy"
            alt="SO-101 follower arm with its gripper open"
          />
        )}
        <canvas
          ref={canvas}
          tabIndex={viewer ? 0 : -1}
          aria-hidden={!viewer}
          role="img"
          aria-label="3D SO-101 follower arm. Drag or press the left and right arrow keys to rotate."
          onPointerDown={start}
          onPointerMove={move}
          onLostPointerCapture={end}
          onKeyDown={rotate}
        />
      </div>
      <figcaption className="row">
        <a
          href="https://github.com/TheRobotStudio/SO-ARM100/tree/main/Simulation/SO101"
          target="_blank"
          rel="noreferrer"
          className="external"
        >
          SO-101 follower
        </a>
        {viewer && (
          <button
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Start rotation" : "Pause rotation"}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d={paused ? "M4 2L14 8 4 14Z" : "M3 2h3v12H3zM10 2h3v12h-3z"}
              />
            </svg>
            {paused ? "Spin" : "Pause"}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
