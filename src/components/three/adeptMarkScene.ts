import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { A_PATH, C_PATH } from "./adeptMarkPaths";

export type AdeptMarkOptions = {
  accent?: string;
  reducedMotion?: boolean;
  /** Seconds between automatic breaks. 0 turns them off. */
  breakEvery?: number;
};

const CX = 892;
const CY = 1061;
const S = 1 / 400; // logo units → scene units (~2 units tall)

/** Parses the logo path data into a Three.js shape. */
function toShape(d: string) {
  const shape = new THREE.Shape();
  const tokens = d.match(/[MCVHLZ]|-?\d*\.?\d+/g) ?? [];
  let i = 0;
  let cmd: string | null = null;
  let x = 0;
  let y = 0;
  const n = () => parseFloat(tokens[i++]);
  const X = (v: number) => (v - CX) * S;
  const Y = (v: number) => -(v - CY) * S;
  while (i < tokens.length) {
    if (/[MCVHLZ]/.test(tokens[i])) cmd = tokens[i++];
    if (cmd === "M") {
      x = n();
      y = n();
      shape.moveTo(X(x), Y(y));
      cmd = "L";
    } else if (cmd === "L") {
      x = n();
      y = n();
      shape.lineTo(X(x), Y(y));
    } else if (cmd === "H") {
      x = n();
      shape.lineTo(X(x), Y(y));
    } else if (cmd === "V") {
      y = n();
      shape.lineTo(X(x), Y(y));
    } else if (cmd === "C") {
      const x1 = n(), y1 = n(), x2 = n(), y2 = n();
      x = n();
      y = n();
      shape.bezierCurveTo(X(x1), Y(y1), X(x2), Y(y2), X(x), Y(y));
    } else if (cmd === "Z") {
      shape.closePath();
      cmd = null;
    } else {
      i++;
    }
  }
  return shape;
}

type Seed = { p: THREE.Vector3; d: THREE.Vector3; a: THREE.Vector3; r: number };

function makeSeeds(count: number, depth: number): Seed[] {
  const seeds: Seed[] = [];
  for (let i = 0; i < count; i++) {
    const p = new THREE.Vector3((Math.random() - 0.5) * 2.2, (Math.random() - 0.5) * 2.3, Math.random() * depth);
    const d = new THREE.Vector3(p.x, p.y, 0).normalize().multiplyScalar(0.8 + Math.random() * 1.6);
    d.x += (Math.random() - 0.5) * 1.2;
    d.y += (Math.random() - 0.3) * 1.0;
    d.z = (Math.random() - 0.2) * 3.0;
    const a = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
    seeds.push({ p, d, a, r: Math.random() });
  }
  return seeds;
}

/** Groups triangles into chunks (nearest seed) so they can fly apart and come back together. */
function shatterable(source: THREE.BufferGeometry, seeds: Seed[]) {
  const geo = source.index ? source.toNonIndexed() : source;
  geo.computeVertexNormals();
  const pos = geo.attributes.position;
  const count = pos.count;
  const pivot = new Float32Array(count * 3);
  const dir = new Float32Array(count * 3);
  const rnd = new Float32Array(count * 4);
  for (let t = 0; t < count; t += 3) {
    const cx = (pos.getX(t) + pos.getX(t + 1) + pos.getX(t + 2)) / 3;
    const cy = (pos.getY(t) + pos.getY(t + 1) + pos.getY(t + 2)) / 3;
    const cz = (pos.getZ(t) + pos.getZ(t + 1) + pos.getZ(t + 2)) / 3;
    let best = 0;
    let bd = Infinity;
    for (let s = 0; s < seeds.length; s++) {
      const dx = seeds[s].p.x - cx;
      const dy = seeds[s].p.y - cy;
      const dz = (seeds[s].p.z - cz) * 0.3;
      const dd = dx * dx + dy * dy + dz * dz;
      if (dd < bd) {
        bd = dd;
        best = s;
      }
    }
    const sd = seeds[best];
    for (let k = 0; k < 3; k++) {
      const v = t + k;
      pivot.set([sd.p.x, sd.p.y, sd.p.z], v * 3);
      dir.set([sd.d.x, sd.d.y, sd.d.z], v * 3);
      rnd.set([sd.a.x, sd.a.y, sd.a.z, sd.r], v * 4);
    }
  }
  geo.setAttribute("aPivot", new THREE.BufferAttribute(pivot, 3));
  geo.setAttribute("aDir", new THREE.BufferAttribute(dir, 3));
  geo.setAttribute("aRnd", new THREE.BufferAttribute(rnd, 4));
  return geo;
}

function ease(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** 0–4.2 whole · 4.2–5.0 break · 5.0–6.0 drift · 6.0–7.6 re-form. */
function breakCurve(t: number) {
  if (t < 4.2) return 0;
  if (t < 5.0) return 1 - Math.pow(1 - (t - 4.2) / 0.8, 3);
  if (t < 6.0) return 1 + (t - 5.0) * 0.12;
  if (t < 7.6) return 1.12 * (1 - ease((t - 6.0) / 1.6));
  return 0;
}

/** Mounts the 3D Adept mark on a canvas. Returns a cleanup function. */
export function mountAdeptMark(canvas: HTMLCanvasElement, opts: AdeptMarkOptions = {}) {
  const accent = opts.accent ?? "#ff7500";
  const reduced = !!opts.reducedMotion;
  const breakEvery = opts.breakEvery ?? 10;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 8.4);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;

  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(3, 4, 5);
  scene.add(key);
  const rim = new THREE.PointLight(new THREE.Color(accent), 14, 12, 2);
  rim.position.set(-3, -1, -2);
  scene.add(rim);

  const uniforms = { uExplode: { value: 0 } };
  const patch = (mat: THREE.MeshPhysicalMaterial) => {
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uExplode = uniforms.uExplode;
      sh.vertexShader = sh.vertexShader
        .replace(
          "#include <common>",
          "#include <common>\nattribute vec3 aPivot; attribute vec3 aDir; attribute vec4 aRnd; uniform float uExplode;\n" +
            "vec3 rotAx(vec3 v, vec3 a, float g){ float c=cos(g), s=sin(g); return v*c + cross(a,v)*s + a*dot(a,v)*(1.0-c); }",
        )
        .replace(
          "#include <beginnormal_vertex>",
          "#include <beginnormal_vertex>\nfloat eN = uExplode*(0.55+0.9*aRnd.w);\nobjectNormal = rotAx(objectNormal, normalize(aRnd.xyz), eN*1.8);",
        )
        .replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nfloat e = uExplode*(0.55+0.9*aRnd.w);\nvec3 local = rotAx(position - aPivot, normalize(aRnd.xyz), e*1.8) * (1.0 - 0.12*e);\n" +
            "transformed = aPivot + local + aDir*e*0.42 + vec3(0.0, -e*e*0.12, 0.0);",
        );
    };
    return mat;
  };

  const depth = 0.42;
  const ext = { depth, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.045, bevelSegments: 6, curveSegments: 64 };
  const seeds = makeSeeds(110, depth);
  const aGeo = shatterable(new THREE.ExtrudeGeometry(toShape(A_PATH), ext), seeds);
  const cGeo = shatterable(new THREE.ExtrudeGeometry(toShape(C_PATH), { ...ext, depth: depth * 0.8 }), seeds);

  const aMat = patch(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(accent),
      roughness: 0.22,
      clearcoat: 0.6,
      clearcoatRoughness: 0.12,
      envMapIntensity: 0.35,
      side: THREE.DoubleSide,
    }),
  );
  const cMat = patch(
    new THREE.MeshPhysicalMaterial({
      color: 0xe9ebef,
      roughness: 0.3,
      clearcoat: 1,
      clearcoatRoughness: 0.2,
      envMapIntensity: 0.8,
      side: THREE.DoubleSide,
    }),
  );

  const group = new THREE.Group();
  const aMesh = new THREE.Mesh(aGeo, aMat);
  const cMesh = new THREE.Mesh(cGeo, cMat);
  aMesh.position.z = -depth / 2;
  cMesh.position.z = -depth / 2 + 0.05;
  group.add(aMesh, cMesh);
  scene.add(group);

  // Dust that bursts out with the shards.
  const N = 1400;
  const pp = new Float32Array(N * 3);
  const pd = new Float32Array(N * 3);
  const pr = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 0.6 + Math.random() * 0.6;
    pp.set([Math.cos(a) * r, Math.sin(a) * r * 1.1, (Math.random() - 0.5) * 0.5], i * 3);
    pd.set([Math.cos(a) * (1 + Math.random() * 3.5), Math.sin(a) * (0.6 + Math.random() * 2.5) - 0.3, (Math.random() - 0.3) * 3], i * 3);
    pr[i] = Math.random();
  }
  const dGeo = new THREE.BufferGeometry();
  dGeo.setAttribute("position", new THREE.BufferAttribute(pp, 3));
  dGeo.setAttribute("aDir", new THREE.BufferAttribute(pd, 3));
  dGeo.setAttribute("aR", new THREE.BufferAttribute(pr, 1));
  const dMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uExplode: uniforms.uExplode, uColor: { value: new THREE.Color(0xffe2c4) }, uPx: { value: renderer.getPixelRatio() } },
    vertexShader:
      "attribute vec3 aDir; attribute float aR; uniform float uExplode; uniform float uPx; varying float vA;\n" +
      "void main(){ float e = uExplode*(0.5+aR); vec3 p = position + aDir*e*0.9 + vec3(0.0,-e*e*0.3,0.0);\n" +
      "vec4 mv = modelViewMatrix*vec4(p,1.0); gl_Position = projectionMatrix*mv; gl_PointSize = (2.0+aR*4.0)*uPx*(6.0/-mv.z);\n" +
      "vA = smoothstep(0.0,0.15,uExplode)*(1.0-smoothstep(0.7,1.4,e))*(0.35+aR*0.65); }",
    fragmentShader:
      "uniform vec3 uColor; varying float vA; void main(){ float d = length(gl_PointCoord-0.5); if(d>0.5) discard; gl_FragColor = vec4(uColor, vA*(1.0-d*2.0)); }",
  });
  group.add(new THREE.Points(dGeo, dMat));

  // Interaction.
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (ev: PointerEvent) => {
    mouse.tx = (ev.clientX / window.innerWidth - 0.5) * 2;
    mouse.ty = (ev.clientY / window.innerHeight - 0.5) * 2;
  };
  let clock = 0;
  let manual = -1;
  const onClick = () => {
    manual = clock;
  };
  window.addEventListener("pointermove", onMove);
  canvas.addEventListener("click", onClick);

  let baseY = 0.55;
  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const size = renderer.getSize(new THREE.Vector2());
    if (size.x !== w || size.y !== h) {
      renderer.setSize(w, h, false);
      const aspect = w / h;
      camera.aspect = aspect;
      // Keep the mark about 40% of the screen height on wide screens and 45% of the width on phones.
      const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      camera.position.z = Math.max(2.1 / (0.36 * 2 * tanHalf), 1.6 / (0.45 * aspect * 2 * tanHalf));
      const visibleH = 2 * camera.position.z * tanHalf;
      baseY = visibleH * (aspect < 1 ? 0.24 : 0.14);
      camera.updateProjectionMatrix();
    }
  };

  let visible = true;
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  io.observe(canvas);

  let last = performance.now();
  let raf = 0;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!visible) return;
    clock += dt;
    resize();
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;

    let ex = 0;
    if (!reduced) {
      if (manual >= 0) {
        const mt = clock - manual + 4.2;
        ex = breakCurve(mt);
        if (mt > 7.6) manual = -1;
      } else if (breakEvery > 0) {
        ex = breakCurve(clock % breakEvery);
      }
    }
    uniforms.uExplode.value = ex;
    group.rotation.y = (reduced ? 0.35 : Math.sin(clock * 0.45) * 0.55) + mouse.x * 0.45;
    group.rotation.x = -0.08 + mouse.y * 0.25 + (reduced ? 0 : Math.sin(clock * 0.3) * 0.06);
    group.position.y = baseY + (reduced ? 0 : Math.sin(clock * 0.8) * 0.04);
    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    window.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("click", onClick);
    [aGeo, cGeo, dGeo].forEach((g) => g.dispose());
    [aMat, cMat, dMat].forEach((m) => m.dispose());
    envTexture.dispose();
    pmrem.dispose();
    renderer.dispose();
  };
}
