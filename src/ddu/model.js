import {
  BoxGeometry,
  CanvasTexture,
  CircleGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  RingGeometry,
  Shape,
  SRGBColorSpace,
} from "three";

import { createTurntable } from "../components/turntable";

// A display model reconstructed from enclosure measurements in millimetres.
// The front, spacer and rear shell have separate rounded edges and seams.
export function createScene(context, display) {
  const body = new Group();
  const profile = new Shape();
  profile.moveTo(-97, 46);
  profile.quadraticCurveTo(-97, 49, -94, 50.5);
  profile.quadraticCurveTo(0, 82.8, 94, 50.5);
  profile.quadraticCurveTo(97, 49, 97, 46);
  profile.lineTo(97, -34);
  profile.lineTo(85, -64);
  profile.quadraticCurveTo(84, -66.6, 81, -66.6);
  profile.lineTo(-81, -66.6);
  profile.quadraticCurveTo(-84, -66.6, -85, -64);
  profile.lineTo(-97, -34);
  profile.closePath();

  function add(geometry, material, x, y, z) {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    body.add(mesh);
    return mesh;
  }
  const housing = new MeshStandardMaterial({
    color: 0x37393e,
    roughness: 0.55,
  });
  const spacer = new MeshStandardMaterial({ color: 0x25272b, roughness: 0.68 });
  for (const [z, depth, material] of [
    [8, 8, housing],
    [-11, 19, spacer],
    [-16, 5, housing],
  ]) {
    const layer = new ExtrudeGeometry(profile, {
      depth: depth - 1.6,
      bevelThickness: 0.75,
      bevelSize: 0.75,
      bevelSegments: 3,
    });
    add(layer, material, 0, 0, z + 0.8);
  }
  const face = new CanvasTexture(display.screen);
  face.colorSpace = SRGBColorSpace;
  face.anisotropy = 4;
  const faceplate = new MeshBasicMaterial({ map: face, alphaTest: 0.5 });
  add(new PlaneGeometry(194, 134), faceplate, 0, 0, 16);

  const brass = new MeshStandardMaterial({
    color: 0xeeba69,
    metalness: 0.55,
    roughness: 0.45,
  });
  const steel = new MeshStandardMaterial({ color: 0x9ca2aa, metalness: 0.5 });
  const black = new MeshStandardMaterial({ color: 0x090a0d });
  for (const sign of [-1, 1]) {
    for (const y of [-5, 25]) {
      add(
        new RingGeometry(1.8, 2.65, 32),
        brass,
        25 * sign,
        y,
        -16.1,
      ).rotation.y = Math.PI;
      add(new CircleGeometry(1.8, 24), black, 25 * sign, y, -16.1).rotation.y =
        Math.PI;
    }
    for (const y of [-52, 47]) {
      add(new CircleGeometry(3.1, 32), steel, 74 * sign, y, -16.1).rotation.y =
        Math.PI;
      add(new CircleGeometry(1.6, 6), black, 74 * sign, y, -16.2).rotation.y =
        Math.PI;
    }
  }
  for (const [y, height] of [
    [26, 11],
    [4, 16],
    [-17, 11],
  ]) {
    add(new BoxGeometry(1, height, 9), black, 97.6, y, -1);
    add(new BoxGeometry(1, height - 3, 3), steel, 97.8, y, -1);
  }
  body.scale.setScalar(0.001);
  return createTurntable(context, body, {
    radius: 0.111,
    angle: -0.37,
    display,
    face,
  });
}
