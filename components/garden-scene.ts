import * as THREE from "three";

// Geometry, palette, camera and lighting preserved from the original Framer garden.
export function createGarden(container: HTMLDivElement) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor("#102f32", 0);
  renderer.domElement.setAttribute("aria-hidden", "true");
  container.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, .1, 50);
  camera.position.set(6, 3.8, 7); camera.lookAt(0, .2, 0);
  scene.add(new THREE.HemisphereLight("#f4e3bc", "#102f32", 2.3));
  const light = new THREE.DirectionalLight("#f4e3bc", 3);
  light.position.set(-3, 7, 5); scene.add(light);
  const tree = new THREE.Group(); scene.add(tree);
  const materials = ["#f4e3bc", "#ef927e", "#6f8c83", "#102f32"].map(color => new THREE.MeshStandardMaterial({ color, roughness: .88, flatShading: true }));
  const geometries = new Set<THREE.BufferGeometry>();
  const mesh = (geometry: THREE.BufferGeometry, material: number, position: number[], scale = [1, 1, 1]) => {
    geometries.add(geometry);
    const object = new THREE.Mesh(geometry, materials[material]);
    object.position.set(position[0], position[1], position[2]);
    object.scale.set(scale[0], scale[1], scale[2]); tree.add(object); return object;
  };
  mesh(new THREE.CylinderGeometry(2.25, 1.65, .65, 9), 2, [0, -1.55, 0]).rotation.y = .15;
  mesh(new THREE.CylinderGeometry(2.12, 2.16, .08, 9), 0, [0, -1.2, 0]);
  const branch = (from: number[], to: number[], size: number) => {
    const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to), direction = b.clone().sub(a);
    mesh(new THREE.CylinderGeometry(size * .58, size, direction.length(), 7), 0, a.clone().add(b).multiplyScalar(.5).toArray())
      .quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  };
  branch([0, -1.15, 0], [.1, .4, 0], .16);
  branch([.1, .4, 0], [-.1, 1.45, .05], .1);
  const branches = [
    { from: [.02, -.25, 0], to: [-1.1, .55, .15], size: .59 },
    { from: [.07, .1, 0], to: [1, .87, -.15], size: .61 },
    { from: [.08, .35, 0], to: [.4, .85, .92], size: .5 },
    { from: [.02, .75, .02], to: [-.75, 1.36, -.5], size: .48 },
    { from: [-.02, 1, .04], to: [.62, 1.65, .25], size: .47 },
    { from: [-.08, 1.25, .04], to: [-.2, 2, .02], size: .52 },
  ];
  branches.forEach((item, i) => {
    branch(item.from, item.to, .07);
    mesh(new THREE.SphereGeometry(.12, 10, 8), 1, item.to);
    mesh(new THREE.IcosahedronGeometry(item.size, 1), i % 2 === 0 ? 2 : 1,
      [item.to[0], item.to[1] + .14, item.to[2]], [1.2, .55, .75]).rotation.y = i * 1.2;
  });
  for (const [x, z, tilt] of [[-1.15, .8, -.5], [1.1, .6, .6], [.3, -1.1, .2]]) {
    mesh(new THREE.SphereGeometry(.35, 8, 5), 2, [x, -1.02, z], [.38, 1, .6]).rotation.z = tilt;
    mesh(new THREE.SphereGeometry(.07, 8, 6), 1, [x + .15, -.95, z + .15]);
  }
  let yaw = -.3, pitch = 0, hoverX = 0, hoverY = 0;
  const render = () => { tree.rotation.set(pitch + hoverY * .14, yaw + hoverX * .48, 0); renderer.render(scene, camera); };
  const resize = () => {
    const width = container.clientWidth, height = container.clientHeight;
    if (!width || !height) return;
    const ratio = width / height;
    camera.left = -3.1 * ratio; camera.right = 3.1 * ratio;
    camera.top = 3.1; camera.bottom = -3.1; camera.updateProjectionMatrix();
    renderer.setSize(width, height); render();
  };
  const observer = new ResizeObserver(resize); observer.observe(container); resize();
  return {
    turn(x: number, y: number) { yaw += x; pitch = Math.max(-.3, Math.min(.3, pitch + y)); render(); },
    hover(x: number, y: number) { hoverX = x; hoverY = y; render(); },
    syncHover(x: number, y: number) { yaw += (hoverX - x) * .48; pitch = Math.max(-.3, Math.min(.3, pitch + (hoverY - y) * .14)); hoverX = x; hoverY = y; },
    reset() { yaw = -.3; pitch = 0; hoverX = 0; hoverY = 0; render(); },
    dispose() { observer.disconnect(); geometries.forEach(g => g.dispose()); materials.forEach(m => m.dispose()); renderer.dispose(); renderer.domElement.remove(); },
  };
}
