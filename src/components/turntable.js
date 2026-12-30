import {
  DirectionalLight,
  HemisphereLight,
  OrthographicCamera,
  Scene,
  WebGLRenderer,
} from "three";

export function createTurntable(
  context,
  turntable,
  { radius, angle, display, face },
) {
  const renderer = new WebGLRenderer({
    canvas: context.canvas,
    context,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(2.5, Math.max(1.5, window.devicePixelRatio)));
  renderer.setSize(360, 360, false);
  const scene = new Scene();
  const camera = new OrthographicCamera(
    -radius,
    radius,
    radius,
    -radius,
    0.01,
    4,
  );
  camera.position.set(0, 0.215, 1);
  camera.lookAt(0, 0, 0);
  turntable.rotation.y = angle;
  scene.add(turntable, new HemisphereLight(0xe7f0ff, 0xffeddc, 1.32));
  const light = (color, intensity, x, y, z) => {
    const lamp = new DirectionalLight(color, intensity);
    lamp.position.set(x, y, z);
    scene.add(lamp);
  };
  light(0xfff6e4, 3.5, 3, 5, 3);
  light(0xc9ddff, 1.8, -4, 1, 2);
  light(0xf3f8ff, 5.2, -2, 3, -4);

  let frame, last;
  const render = () => renderer.render(scene, camera);
  function refreshDisplay() {
    face.needsUpdate = true;
    render();
  }
  display?.addEventListener("telemetry", refreshDisplay);
  function spin(time) {
    const elapsed = Math.min(80, time - last);
    if (elapsed >= 1000 / 30) {
      turntable.rotation.y += (elapsed * Math.PI) / 10000;
      last = time;
      render();
    }
    frame = requestAnimationFrame(spin);
  }
  render();
  return {
    play(running) {
      cancelAnimationFrame(frame);
      if (running) {
        last = performance.now();
        frame = requestAnimationFrame(spin);
      }
    },
    turn(radians) {
      turntable.rotation.y += radians;
      render();
    },
    dispose() {
      display?.removeEventListener("telemetry", refreshDisplay);
      cancelAnimationFrame(frame);
      turntable.traverse((obj) => {
        if (!obj.isMesh) return;
        obj.geometry.dispose();
        obj.material.map?.dispose();
        obj.material.dispose();
      });
      renderer.dispose();
    },
  };
}
