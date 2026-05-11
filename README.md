# M3 3D Engine (Sphere + Cube, PBR Lights, Soft Shadows)

A minimal, professional Three.js setup tailored for Apple Silicon (MacBook Pro M3 Max). Renders a sphere and a cube over a floor with realistic lighting and soft shadows, ACES tone mapping, sRGB output, orbit controls, and responsive resizing.

![Preview](preview.gif)

## Prerequisites
- Node.js 18+ (recommended LTS)
- pnpm or npm (pnpm preferred)

## Install
```bash
pnpm install
# or
npm install
```

## Run (Development)
```bash
pnpm dev
# or
npm run dev
```

## Build
```bash
pnpm build
# or
npm run build
```

## Apple Silicon Notes (M3 Max)
- The renderer requests high-performance powerPreference and enables shadow maps.
- Pixel ratio is clamped to 2 to balance quality and battery.
- Uses ACESFilmic tone mapping and sRGB color space for accurate output.
- VSM shadows on WebGL2, falling back to PCF Soft shadows.

## Project Structure
```text
src/
  engine/Engine.ts   # Engine wrapper: scene, camera, renderer, controls, loop
  main.ts            # Scene setup: floor, sphere, cube, animations
  styles.css         # Global styles
index.html           # App shell
```

## Customizing
- Change light intensity/position in `Engine.addDefaultLights()`.
- Replace materials with `MeshStandardMaterial` or `MeshPhysicalMaterial`.
- Adjust fog and tone mapping in `Engine` constructor.

## License
MIT
