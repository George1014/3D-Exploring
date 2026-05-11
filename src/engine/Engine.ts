import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export class Engine {
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly renderer: THREE.WebGLRenderer;
  public readonly controls: OrbitControls;

  private container: HTMLElement;
  private animationHandle: number | null = null;
  private updateCallbacks: Array<(timeMs: number, deltaMs: number) => void> = [];
  private lastTimeMs = 0;

  constructor(container: HTMLElement) {
    this.container = container;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b0e13);
    this.scene.fog = new THREE.Fog(0x0b0e13, 40, 80);

    const { width, height } = this.container.getBoundingClientRect();
    this.camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 200);
    this.camera.position.set(8, 6, 12);
    this.camera.lookAt(0, 1, 0);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
      depth: true,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
      failIfMajorPerformanceCaveat: false,
    });

    // color and tone mapping
    this.renderer.useLegacyLights = false;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;

    // shadows
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = (this.renderer.capabilities.isWebGL2 ? THREE.VSMShadowMap : THREE.PCFSoftShadowMap);

    // M3 Max: push pixel ratio high but clamp to maintain perf
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height, false);
    this.container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.target.set(0, 1, 0);
    this.controls.update();

    window.addEventListener('resize', this.handleResize, { passive: true });
  }

  addDefaultLights(): void {
    const hemi = new THREE.HemisphereLight(0xffffff, 0x121214, 0.5);
    hemi.color.setHSL(0.6, 0.6, 0.9);
    hemi.groundColor.setHSL(0.07, 0.4, 0.2);
    this.scene.add(hemi);

    const dir = new THREE.DirectionalLight(0xffffff, 2.0);
    dir.position.set(10, 20, 10);
    dir.castShadow = true;
    dir.shadow.mapSize.set(2048, 2048);
    dir.shadow.camera.near = 1;
    dir.shadow.camera.far = 60;
    dir.shadow.camera.left = -20;
    dir.shadow.camera.right = 20;
    dir.shadow.camera.top = 20;
    dir.shadow.camera.bottom = -20;
    dir.shadow.bias = -0.0005;
    dir.shadow.normalBias = 0.02;
    this.scene.add(dir);
  }

  onUpdate(cb: (timeMs: number, deltaMs: number) => void): void {
    this.updateCallbacks.push(cb);
  }

  start(): void {
    if (this.animationHandle !== null) return;
    this.lastTimeMs = performance.now();
    const loop = (time: number) => {
      const delta = time - this.lastTimeMs;
      this.lastTimeMs = time;

      for (let i = 0; i < this.updateCallbacks.length; i++) {
        this.updateCallbacks[i](time, delta);
      }

      this.controls.update();
      this.renderer.render(this.scene, this.camera);
      this.animationHandle = requestAnimationFrame(loop);
    };

    requestAnimationFrame(loop);
  }

  stop(): void {
    if (this.animationHandle === null) return;
    cancelAnimationFrame(this.animationHandle);
    this.animationHandle = null;
  }

  private handleResize = (): void => {
    const { width, height } = this.container.getBoundingClientRect();
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
  };
}


