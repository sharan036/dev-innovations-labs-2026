import * as THREE from 'three';
import type { Theme } from '@/lib/theme';

type MotionState = Readonly<{ angle: number; running: boolean; theme: Theme }>;

/** Original procedural sculpture; no downloaded models, textures, shaders, or third-party assets. */
export function mountParticleCore(host: HTMLDivElement, stage: HTMLDivElement, getState: () => MotionState): { dispose: () => void; refresh: () => void } {
  let renderer: THREE.WebGLRenderer;
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
    if (!context) return { dispose: () => {}, refresh: () => {} };
    renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch { return { dispose: () => {}, refresh: () => {} }; }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, stage.clientWidth < 500 ? 1 : 1.25));
  host.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 50);
  camera.position.set(0, 1.15, 8.8);
  camera.lookAt(0, -.05, 0);
  const core = new THREE.Group();
  core.position.y = .28;
  scene.add(core);

  // The knot surface is sampled into a fine particle mesh (roughly 7,000 vertices).
  const small = stage.clientWidth < 500;
  const form = new THREE.TorusKnotGeometry(1.19, .36, small ? 192 : 288, small ? 16 : 24, 2, 3);
  const positions = form.getAttribute('position');
  const colors = new Float32Array(positions.count * 3);
  const color = new THREE.Color();
  for (let i = 0; i < positions.count; i++) {
    const shade = (Math.sin(i * 0.62) + 1) / 2;
    color.setRGB(.17 + .62 * shade, .63 + .33 * shade, .83 + .17 * shade);
    colors.set([color.r, color.g, color.b], i * 3);
  }
  form.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const daylight = { value: 0 };
  const material = new THREE.ShaderMaterial({
    uniforms: { pixelRatio: { value: renderer.getPixelRatio() }, daylight },
    vertexShader: `attribute vec3 color; varying vec3 vColor; uniform float pixelRatio;
      void main(){ vColor=color; vec4 mv = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * mv;
      gl_PointSize=clamp(14.5*pixelRatio/-mv.z,1.,4.2); }`,
    fragmentShader: `varying vec3 vColor; uniform float daylight; void main(){ float d=length(gl_PointCoord-vec2(.5));
      if(d>.5) discard; float a=1.-smoothstep(.16,.5,d);
      vec3 dayInk = vec3(.02,.12,.22) + vColor * vec3(.16,.45,.48);
      gl_FragColor=vec4(mix(vColor,dayInk,daylight),a*.87); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const particleShape = new THREE.Points(form, material);
  particleShape.rotation.set(.72, .13, -.55);
  core.add(particleShape);

  const base = new THREE.Group();
  base.position.y = -1.94;
  scene.add(base);
  const metal = new THREE.MeshStandardMaterial({ color: 0x153442, metalness: .67, roughness: .37, emissive: 0x071f2c });
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.02, .88, .22, 72), metal);
  base.add(pedestal);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x64dfff, transparent: true, opacity: .57 });
  for (const [radius, thickness, height] of [[1.03, .012, .12], [1.15, .008, .08], [1.39, .006, .03]] as const) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, thickness, 6, 100), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = height;
    base.add(ring);
  }
  const light = new THREE.PointLight(0x59dfff, 15, 8); light.position.set(0, -.8, 2.5); scene.add(light);
  scene.add(new THREE.AmbientLight(0x9cbad0, 1.55));
  const spot = new THREE.DirectionalLight(0xbaeaff, 2.5); spot.position.set(-4, 6, 3); scene.add(spot);

  // A sparse constellation around the core, seeded by a deterministic arithmetic sequence.
  const dustPositions = new Float32Array(280 * 3);
  for (let i = 0; i < 280; i++) {
    const t = i * 2.399963;
    const radius = 2.05 + (i % 19) * .045;
    dustPositions.set([Math.cos(t) * radius, Math.sin(t * .719) * 2.07, Math.sin(t) * radius], i * 3);
  }
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dustMat = new THREE.PointsMaterial({ color: 0x70cce6, size: .015, transparent: true, opacity: .35, depthWrite: false });
  const dust = new THREE.Points(dustGeo, dustMat); scene.add(dust);

  let frame = 0;
  let last = 0;
  let automaticAngle = 0;
  let onscreen = true;
  let stopped = false;
  let lastAngle: number | undefined;
  let lastRunning: boolean | undefined;
  let lastTheme: Theme | undefined;
  const applyPalette = (theme: Theme) => {
    if (lastTheme === theme) return;
    const lightTheme = theme === 'light';
    daylight.value = lightTheme ? 1 : 0;
    material.blending = lightTheme ? THREE.NormalBlending : THREE.AdditiveBlending;
    metal.color.setHex(lightTheme ? 0x9abac9 : 0x153442);
    metal.emissive.setHex(lightTheme ? 0x10252e : 0x071f2c);
    ringMat.color.setHex(lightTheme ? 0x006e94 : 0x64dfff);
    dustMat.color.setHex(lightTheme ? 0x167b9b : 0x70cce6);
    lastTheme = theme;
    stage.dataset.palette = theme;
  };
  const cancel = () => { if (frame) cancelAnimationFrame(frame); frame = 0; last = 0; };
  const canRender = () => !stopped && onscreen && !document.hidden;
  const draw = (time: number) => {
    frame = 0;
    if (!canRender()) return;
    const { running, angle, theme } = getState();
    const elapsed = last ? time - last : 33;
    const changed = lastAngle !== angle || lastRunning !== running || lastTheme !== theme;
    if (changed || (running && elapsed >= 48)) {
      if (running) automaticAngle += Math.min(elapsed, 50) * .00018;
      core.rotation.y = automaticAngle + angle * .36;
      core.position.y = .28 + (running ? Math.sin(automaticAngle * 3) * .10 : 0);
      dust.rotation.y = automaticAngle * .23;
      applyPalette(theme);
      try { renderer.render(scene, camera); }
      catch { stopped = true; stage.dataset.renderer = 'fallback'; cancel(); return; }
      lastAngle = angle; lastRunning = running; last = time;
    }
    if (running) frame = requestAnimationFrame(draw);
  };
  const refresh = () => {
    if (!canRender()) { cancel(); return; }
    if (!frame) frame = requestAnimationFrame(draw);
  };
  const resize = () => {
    const width = host.clientWidth, height = host.clientHeight;
    if (!width || !height || stopped) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = width / height < .95 ? 47 : 39;
    camera.updateProjectionMatrix();
    lastAngle = undefined;
    refresh();
  };
  const ro = new ResizeObserver(resize); ro.observe(host);
  const io = new IntersectionObserver(entries => {
    onscreen = entries[0]?.isIntersecting ?? false;
    if (!onscreen) cancel(); else refresh();
  }); io.observe(stage);
  const visibility = () => { if (document.hidden) cancel(); else refresh(); };
  document.addEventListener('visibilitychange', visibility);
  const loseContext = (event: Event) => { event.preventDefault(); stopped = true; stage.dataset.renderer = 'fallback'; cancel(); };
  renderer.domElement.addEventListener('webglcontextlost', loseContext);
  try { resize(); stage.dataset.renderer = 'webgl'; refresh(); }
  catch { stage.dataset.renderer = 'fallback'; stopped = true; cancel(); }

  const dispose = () => {
    stopped = true; cancel(); ro.disconnect(); io.disconnect();
    document.removeEventListener('visibilitychange', visibility);
    renderer.domElement.removeEventListener('webglcontextlost', loseContext);
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    scene.traverse(object => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
        geometries.add(object.geometry);
        for (const item of Array.isArray(object.material) ? object.material : [object.material]) materials.add(item);
      }
    });
    geometries.forEach(geometry => geometry.dispose()); materials.forEach(item => item.dispose());
    renderer.dispose(); renderer.domElement.remove(); stage.dataset.renderer = 'fallback';
  };
  return { dispose, refresh };
}
