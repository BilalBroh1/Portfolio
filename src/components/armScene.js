import {
  DirectionalLight,
  HemisphereLight,
  OrthographicCamera,
  Scene,
  WebGLRenderer,
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  CanvasTexture,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

// A soft contact shadow attached to the base stays on the floor as the arm turns.
function baseShadow() {
  const surface = document.createElement("canvas");
  surface.width = surface.height = 128;
  const ctx = surface.getContext("2d");
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(0,0,0,.48)");
  gradient.addColorStop(0.45, "rgba(0,0,0,.24)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const mesh = new Mesh(
    new PlaneGeometry(0.159, 0.185),
    new MeshBasicMaterial({
      map: new CanvasTexture(surface),
      transparent: true,
      depthWrite: false,
    }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(-0.098, -0.149, 0);
  return mesh;
}

export async function createArmScene(context) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const model = await loader.loadAsync("/models/so101.glb");
  const renderer = new WebGLRenderer({
    canvas: context.canvas,
    context,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(2.5, Math.max(1.5, window.devicePixelRatio)));
  renderer.setSize(360, 360, false);
  const scene = new Scene();
  const camera = new OrthographicCamera(-0.184, 0.184, 0.184, -0.184, 0.01, 4);
  camera.position.set(0, 0.215, 1);
  camera.lookAt(0, 0, 0);
  const arm = new Group();
  arm.rotation.y = -0.56;
  arm.add(model.scene, baseShadow());
  scene.add(arm, new HemisphereLight(0xe7f0ff, 0xffeddc, 1.32));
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
  function spin(time) {
    const elapsed = Math.min(80, time - last);
    if (elapsed >= 1000 / 30) {
      arm.rotation.y += (elapsed * Math.PI) / 10000;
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
      arm.rotation.y += radians;
      render();
    },
    dispose() {
      cancelAnimationFrame(frame);
      arm.traverse((obj) => {
        if (!obj.isMesh) return;
        obj.geometry.dispose();
        obj.material.map?.dispose();
        obj.material.dispose();
      });
      renderer.dispose();
    },
  };
}
