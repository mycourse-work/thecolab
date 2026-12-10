// Optional Three.js layer for a scene (r186, vendored in lib/three). Render with: node tools/render.mjs <scene> --gl swiftshader
// Determinism rules (proven on DroneTrust Lift + motion-studio, see skill threejs-video):
//   antialias:false + 2x supersample (MSAA differs between pages), preserveDrawingBuffer:true,
//   gl.finish() before the 2D copy (else half-drawn frames), compileAsync + one throwaway render in warm(),
//   frustumCulled=false, and NO clocks or Math.random: set every position/uniform from t.
// Usage (in a scene module):
//   import { layer, THREE } from '../lib/gl3d.js';
//   const L = layer({ x: 120, y: 330, w: 1680, h: 620 });   // where it lands on the 1920x1080 page
//   build(L.scene); await L.warm();                          // before window.__ready = true
//   renderAt(t): S.begin(); ...; L.camera.position.set(...); L.draw(ctx); ...2D text on top
import * as THREE from './three/three.module.js';
export { THREE };

export function layer(o = {}) {
	const w = o.w ?? 1920, h = o.h ?? 1080, ss = o.ss ?? 2;
	const canvas = document.createElement('canvas');
	const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, alpha: o.alpha ?? true });
	renderer.setPixelRatio(ss);
	renderer.setSize(w, h, false);
	renderer.outputColorSpace = THREE.SRGBColorSpace;
	renderer.toneMapping = o.toneMapping ?? THREE.AgXToneMapping;
	renderer.toneMappingExposure = o.exposure ?? 1;
	renderer.setClearColor(0x000000, 0);
	const gl = renderer.getContext();
	const scene = new THREE.Scene();
	const camera = new THREE.PerspectiveCamera(o.fov ?? 35, w / h, o.near ?? 0.1, o.far ?? 500);
	// render the scene as it is now and paint it into the 2D page canvas at (x, y)
	function draw(ctx, alpha = 1) {
		camera.updateProjectionMatrix();
		renderer.render(scene, camera);
		gl.finish();
		ctx.save();
		ctx.globalAlpha = alpha;
		ctx.imageSmoothingEnabled = true;
		ctx.imageSmoothingQuality = 'high';
		ctx.drawImage(canvas, o.x ?? 0, o.y ?? 0, w, h);
		ctx.restore();
	}
	async function warm() {
		scene.traverse((m) => (m.frustumCulled = false));
		await renderer.compileAsync(scene, camera);
		renderer.render(scene, camera);
		gl.finish();
	}
	// world point -> page px (pin 2D labels to 3D things; 3D text looks bad, keep type in 2D)
	function project(v) {
		const p = new THREE.Vector3(...v).project(camera);
		return { x: (o.x ?? 0) + ((p.x + 1) / 2) * w, y: (o.y ?? 0) + ((1 - p.y) / 2) * h, vis: p.z > -1 && p.z < 1 };
	}
	return { THREE, renderer, gl, scene, camera, draw, warm, project, lost: () => gl.isContextLost() };
}

// seeded PRNG (mulberry32): the only randomness allowed in a scene
export function rng(seed = 1) {
	return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
