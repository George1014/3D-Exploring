import * as THREE from 'three';
import { Engine } from './engine/Engine';

function createFloor(engine: Engine) {
  const size = 40;
  const geometry = new THREE.PlaneGeometry(size, size);
  const material = new THREE.MeshStandardMaterial({
    color: 0x2a2a2a,
    roughness: 0.95,
    metalness: 0.0,
  });
  const floor = new THREE.Mesh(geometry, material);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;
  engine.scene.add(floor);
}

function createObjects(engine: Engine) {
  const cube = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.MeshStandardMaterial({ color: 0x4db6ff, roughness: 0.4, metalness: 0.1 })
  );
  cube.position.set(-3, 1, 0);
  cube.castShadow = true;

  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.2, 48, 48),
    new THREE.MeshStandardMaterial({ color: 0xff7ab6, roughness: 0.3, metalness: 0.2 })
  );
  sphere.position.set(3, 1.2, 0);
  sphere.castShadow = true;

  engine.scene.add(cube, sphere);

  engine.onUpdate((t) => {
    const s = 1 + Math.sin(t * 0.001) * 0.05;
    sphere.scale.setScalar(s);
    cube.rotation.y += 0.01;
    cube.rotation.x += 0.005;
  });
}

const container = document.getElementById('app') as HTMLDivElement;
const engine = new Engine(container);
engine.addDefaultLights();
createFloor(engine);
createObjects(engine);
engine.start();


