import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type CakeSculptVariant = 'signature' | 'heart' | 'bento';

interface CakeCanvas3DProps {
  variant?: CakeSculptVariant;
  interactive?: boolean;
  compact?: boolean;
  className?: string;
}

// Reusable scratch math helpers (zero GC inside animation loop)
const _targetEuler = new THREE.Euler();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createButtercreamBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 128);
    // Horizontal combed buttercream ridges
    for (let y = 0; y < 128; y += 6) {
      const grad = ctx.createLinearGradient(0, y, 0, y + 6);
      grad.addColorStop(0, '#9e9e9e');
      grad.addColorStop(0.5, '#686868');
      grad.addColorStop(1, '#9a9a9a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, y, 256, 6);
    }
    // Subtle whipped micro-speckle
    for (let i = 0; i < 600; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 128;
      const v = 115 + Math.floor(Math.random() * 35);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 2, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

function createHeartShape(scale = 1): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, 0.35 * scale);
  s.bezierCurveTo(0, 0.35 * scale, -0.1 * scale, 0.85 * scale, -0.65 * scale, 0.85 * scale);
  s.bezierCurveTo(-1.25 * scale, 0.85 * scale, -1.25 * scale, 0.1 * scale, -1.25 * scale, 0.1 * scale);
  s.bezierCurveTo(-1.25 * scale, -0.45 * scale, -0.7 * scale, -0.95 * scale, 0, -1.35 * scale);
  s.bezierCurveTo(0.7 * scale, -0.95 * scale, 1.25 * scale, -0.45 * scale, 1.25 * scale, 0.1 * scale);
  s.bezierCurveTo(1.25 * scale, 0.1 * scale, 1.25 * scale, 0.85 * scale, 0.65 * scale, 0.85 * scale);
  s.bezierCurveTo(0.1 * scale, 0.85 * scale, 0, 0.35 * scale, 0, 0.35 * scale);
  return s;
}

function createSparkleStarShape(outerR = 0.13, innerR = 0.042): THREE.Shape {
  const shape = new THREE.Shape();
  const points = 4;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function buildCherryMesh(
  cherryMat: THREE.Material,
  stemMat: THREE.Material,
  scale = 1,
): THREE.Group {
  const group = new THREE.Group();
  const bodyGeo = new THREE.SphereGeometry(0.12 * scale, 20, 16);
  bodyGeo.scale(1.06, 0.94, 1.0);
  const body = new THREE.Mesh(bodyGeo, cherryMat);
  body.castShadow = true;
  group.add(body);

  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.09 * scale, 0),
    new THREE.Vector3(0.03 * scale, 0.23 * scale, 0.02 * scale),
    new THREE.Vector3(0.11 * scale, 0.32 * scale, -0.02 * scale),
  ]);
  const stemGeo = new THREE.TubeGeometry(stemCurve, 10, 0.014 * scale, 6, false);
  const stem = new THREE.Mesh(stemGeo, stemMat);
  group.add(stem);

  return group;
}

function buildPipedRosette(mat: THREE.Material, radius = 0.1): THREE.Group {
  const group = new THREE.Group();
  const baseGeo = new THREE.TorusGeometry(radius * 0.62, radius * 0.34, 10, 18);
  const base = new THREE.Mesh(baseGeo, mat);
  base.rotation.x = Math.PI / 2;
  group.add(base);

  const peakGeo = new THREE.ConeGeometry(radius * 0.45, radius * 0.85, 12);
  const peak = new THREE.Mesh(peakGeo, mat);
  peak.position.y = radius * 0.36;
  group.add(peak);
  return group;
}

export function CakeCanvas3D({
  variant = 'signature',
  interactive = true,
  compact = false,
  className = '',
}: CakeCanvas3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const variantRef = useRef<CakeSculptVariant>(variant);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    variantRef.current = variant;
  }, [variant]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, compact ? 1.55 : 1.75, compact ? 5.1 : 5.65);
    camera.lookAt(0, 0.25, 0);

    // Studio reflection environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // 3-Point Patisserie Lighting Rig (warm key, blush-cocoa hemisphere fill, strawberry rim)
    const hemiLight = new THREE.HemisphereLight(0xfbe0e5, 0x60453d, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e6, 2.05);
    keyLight.position.set(3.8, 5.5, 4.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      const d = 2.8;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf6b5c5, 1.25);
    rimLight.position.set(-4.0, 2.8, -3.5);
    scene.add(rimLight);

    // Procedural buttercream bump texture
    const buttercreamBump = createButtercreamBumpTexture();

    // Curated confectionary PBR materials
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xfff8ee,
      roughness: 0.2,
      metalness: 0.05,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });

    const ivoryButtercreamMat = new THREE.MeshStandardMaterial({
      color: 0xfff4e3,
      roughness: 0.72,
      metalness: 0.0,
      bumpMap: buttercreamBump,
      bumpScale: 0.015,
    });

    const strawberryButtercreamMat = new THREE.MeshStandardMaterial({
      color: 0xf6b5c5,
      roughness: 0.66,
      metalness: 0.0,
      bumpMap: buttercreamBump,
      bumpScale: 0.012,
    });

    const blushPipeMat = new THREE.MeshStandardMaterial({
      color: 0xfbe0e5,
      roughness: 0.56,
      metalness: 0.0,
    });

    const cherryGlazeMat = new THREE.MeshPhysicalMaterial({
      color: 0xc83d52,
      roughness: 0.14,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const stemMat = new THREE.MeshStandardMaterial({
      color: 0x6f8c4f,
      roughness: 0.55,
      metalness: 0.0,
    });

    const pearlMat = new THREE.MeshPhysicalMaterial({
      color: 0xfff9f2,
      roughness: 0.16,
      metalness: 0.08,
      clearcoat: 0.9,
      iridescence: 0.65,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xe6be68,
      roughness: 0.2,
      metalness: 0.88,
    });

    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: 0xc83d52,
      roughness: 0.36,
      metalness: 0.05,
      sheen: 0.9,
      sheenColor: new THREE.Color(0xf6b5c5),
      side: THREE.DoubleSide,
    });

    const vanillaStarMat = new THREE.MeshStandardMaterial({
      color: 0xf6de9c,
      roughness: 0.28,
      metalness: 0.35,
    });

    const pistachioMat = new THREE.MeshStandardMaterial({
      color: 0xc8d8b0,
      roughness: 0.58,
      metalness: 0.0,
    });

    // Root sculpture group
    const rootStage = new THREE.Group();
    rootStage.position.y = -0.1;
    scene.add(rootStage);

    // 1. Turned porcelain cake stand via LatheGeometry (shared across Signature & Heart)
    const standProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.72, 0.0),
      new THREE.Vector2(0.68, 0.08),
      new THREE.Vector2(0.24, 0.18),
      new THREE.Vector2(0.16, 0.42),
      new THREE.Vector2(0.28, 0.58),
      new THREE.Vector2(1.42, 0.65),
      new THREE.Vector2(1.48, 0.72),
      new THREE.Vector2(1.36, 0.74),
      new THREE.Vector2(0.0, 0.73),
    ];
    const standGeo = new THREE.LatheGeometry(standProfile, 40);
    const standMesh = new THREE.Mesh(standGeo, porcelainMat);
    standMesh.position.y = -0.95;
    standMesh.receiveShadow = true;
    standMesh.castShadow = true;

    // 2. Signature Two-Tier Sculpture Group
    const signatureGroup = new THREE.Group();
    signatureGroup.add(standMesh.clone());

    const baseTierGeo = new THREE.CylinderGeometry(1.08, 1.1, 0.78, 40);
    const baseTier = new THREE.Mesh(baseTierGeo, strawberryButtercreamMat);
    baseTier.position.y = 0.17;
    baseTier.castShadow = true;
    baseTier.receiveShadow = true;
    signatureGroup.add(baseTier);

    const goldRingGeo = new THREE.TorusGeometry(1.1, 0.022, 10, 48);
    const goldBaseRing = new THREE.Mesh(goldRingGeo, goldMat);
    goldBaseRing.rotation.x = Math.PI / 2;
    goldBaseRing.position.y = -0.21;
    signatureGroup.add(goldBaseRing);

    const topTierGeo = new THREE.CylinderGeometry(0.72, 0.74, 0.64, 36);
    const topTier = new THREE.Mesh(topTierGeo, ivoryButtercreamMat);
    topTier.position.y = 0.88;
    topTier.castShadow = true;
    topTier.receiveShadow = true;
    signatureGroup.add(topTier);

    // Glossy cherry ganache cap + drips on upper tier
    const glazeCapGeo = new THREE.CylinderGeometry(0.73, 0.73, 0.08, 36);
    const glazeCap = new THREE.Mesh(glazeCapGeo, cherryGlazeMat);
    glazeCap.position.y = 1.19;
    signatureGroup.add(glazeCap);

    const dripCount = 14;
    const dripGeo = new THREE.CapsuleGeometry(0.042, 0.16, 6, 10);
    for (let i = 0; i < dripCount; i++) {
      const angle = (i / dripCount) * Math.PI * 2;
      const dripLen = 0.7 + (i % 3) * 0.35;
      const drip = new THREE.Mesh(dripGeo, cherryGlazeMat);
      drip.scale.y = dripLen;
      drip.position.set(
        Math.cos(angle) * 0.725,
        1.14 - dripLen * 0.07,
        Math.sin(angle) * 0.725,
      );
      signatureGroup.add(drip);
    }

    // Piped rosettes around base tier top & top tier crown
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r = buildPipedRosette(blushPipeMat, 0.095);
      r.position.set(Math.cos(a) * 1.0, 0.56, Math.sin(a) * 1.0);
      signatureGroup.add(r);
    }
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const r = buildPipedRosette(ivoryButtercreamMat, 0.085);
      r.position.set(Math.cos(a) * 0.56, 1.24, Math.sin(a) * 0.56);
      signatureGroup.add(r);
    }

    // Edible pearls ring on lower tier
    const pearlGeo = new THREE.SphereGeometry(0.04, 12, 10);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const pearl = new THREE.Mesh(pearlGeo, pearlMat);
      pearl.position.set(Math.cos(a) * 1.11, 0.17 + Math.sin(i * 1.7) * 0.14, Math.sin(a) * 1.11);
      signatureGroup.add(pearl);
    }

    // Cherries on top + Gold Spiral Candle
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.35;
      const c = buildCherryMesh(cherryGlazeMat, stemMat, 0.92);
      c.position.set(Math.cos(a) * 0.36, 1.32, Math.sin(a) * 0.36);
      c.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.18;
      signatureGroup.add(c);
    }
    const centerCherry = buildCherryMesh(cherryGlazeMat, stemMat, 1.12);
    centerCherry.position.set(0.14, 1.35, 0.08);
    signatureGroup.add(centerCherry);

    const candleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.45, 14), goldMat);
    candleBody.position.set(-0.14, 1.46, -0.08);
    signatureGroup.add(candleBody);

    const flameMat = new THREE.MeshStandardMaterial({
      color: 0xffd27a,
      emissive: 0xff9f3b,
      emissiveIntensity: 1.6,
      roughness: 0.2,
    });
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.11, 10), flameMat);
    flame.position.set(-0.14, 1.74, -0.08);
    signatureGroup.add(flame);

    rootStage.add(signatureGroup);

    // 3. Vintage Heart Lambeth Variant Group
    const heartGroup = new THREE.Group();
    heartGroup.add(standMesh.clone());

    const heartShape = createHeartShape(0.86);
    const heartGeo = new THREE.ExtrudeGeometry(heartShape, {
      depth: 0.62,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 4,
      curveSegments: 32,
    });
    heartGeo.computeBoundingBox();
    const hb = heartGeo.boundingBox!;
    const heartOffsetX = (hb.min.x + hb.max.x) / 2;
    const heartOffsetY = (hb.min.y + hb.max.y) / 2;
    heartGeo.center();
    heartGeo.rotateX(-Math.PI / 2);

    const heartBody = new THREE.Mesh(heartGeo, strawberryButtercreamMat);
    heartBody.position.y = 0.16;
    heartBody.castShadow = true;
    heartBody.receiveShadow = true;
    heartGroup.add(heartBody);

    // Heart shell piping & pearl crown aligned strictly to centered heart perimeter
    const heartPts = heartShape.getSpacedPoints(28);
    heartPts.forEach((pt, idx) => {
      const px = (pt.x - heartOffsetX) * 0.96;
      const pz = -(pt.y - heartOffsetY) * 0.96;
      const topShell = buildPipedRosette(cherryGlazeMat, 0.068);
      topShell.position.set(px, 0.52, pz);
      heartGroup.add(topShell);
      if (idx % 2 === 0) {
        const p = new THREE.Mesh(pearlGeo, pearlMat);
        p.position.set(px * 1.03, 0.56, pz * 1.03);
        heartGroup.add(p);
      }
    });
    const heartCherry = buildCherryMesh(cherryGlazeMat, stemMat, 1.15);
    heartCherry.position.set(0, 0.64, -0.05);
    heartGroup.add(heartCherry);

    heartGroup.visible = false;
    rootStage.add(heartGroup);

    // 4. Ribbon Bento Box Variant Group (compact bento tray + ruffled parchment liner + satin bows)
    const bentoGroup = new THREE.Group();
    const trayGeo = new THREE.CylinderGeometry(1.12, 0.96, 0.22, 6);
    const trayMesh = new THREE.Mesh(trayGeo, porcelainMat);
    trayMesh.rotation.y = Math.PI / 6;
    trayMesh.position.y = -0.32;
    trayMesh.receiveShadow = true;
    bentoGroup.add(trayMesh);

    const parchmentGeo = new THREE.CylinderGeometry(0.88, 0.78, 0.14, 24, 1, true);
    const parchmentMat = new THREE.MeshStandardMaterial({
      color: 0xfff8ee,
      roughness: 0.85,
      side: THREE.DoubleSide,
    });
    const parchmentMesh = new THREE.Mesh(parchmentGeo, parchmentMat);
    parchmentMesh.position.y = -0.17;
    bentoGroup.add(parchmentMesh);

    const bentoCakeGeo = new THREE.CylinderGeometry(0.72, 0.74, 0.56, 36);
    const bentoCake = new THREE.Mesh(bentoCakeGeo, blushPipeMat);
    bentoCake.position.y = 0.08;
    bentoCake.castShadow = true;
    bentoGroup.add(bentoCake);

    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const pip = buildPipedRosette(strawberryButtercreamMat, 0.082);
      pip.position.set(Math.cos(a) * 0.58, 0.37, Math.sin(a) * 0.58);
      bentoGroup.add(pip);
    }
    // Satin bows at 4 points around the bento cake
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const bowLoopGeo = new THREE.TorusGeometry(0.11, 0.028, 8, 18);
      const bowL = new THREE.Mesh(bowLoopGeo, ribbonMat);
      const bowR = new THREE.Mesh(bowLoopGeo, ribbonMat);
      const bx = Math.cos(a) * 0.75;
      const bz = Math.sin(a) * 0.75;
      bowL.position.set(bx, 0.16, bz);
      bowR.position.set(bx, 0.16, bz);
      bowL.rotation.y = -a + 0.35;
      bowR.rotation.y = -a - 0.35;
      bentoGroup.add(bowL, bowR);
    }
    const bentoCherry = buildCherryMesh(cherryGlazeMat, stemMat, 1.08);
    bentoCherry.position.set(0, 0.48, 0);
    bentoGroup.add(bentoCherry);

    bentoGroup.visible = false;
    rootStage.add(bentoGroup);

    // 5. Floating Confectionery Orbiters (cherries, stars, satin ribbon loop, pearls)
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    const ribbonCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-1.75, -0.1, 0.65),
        new THREE.Vector3(-1.1, 0.65, 1.45),
        new THREE.Vector3(0.45, 1.08, 1.25),
        new THREE.Vector3(1.65, 0.45, 0.25),
        new THREE.Vector3(1.35, -0.25, -1.2),
        new THREE.Vector3(-0.35, 0.15, -1.55),
        new THREE.Vector3(-1.65, -0.35, -0.55),
      ],
      true,
    );
    const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 72, 0.032, 8, true);
    const floatingRibbon = new THREE.Mesh(ribbonGeo, ribbonMat);
    orbitGroup.add(floatingRibbon);

    // Floating cherries
    const floaterEntries: Array<{ obj: THREE.Object3D; basePos: THREE.Vector3; speed: number; phase: number }> = [];
    const cherryCoords = [
      new THREE.Vector3(-1.65, 1.15, 0.5),
      new THREE.Vector3(1.72, 0.95, 0.35),
      new THREE.Vector3(-1.42, -0.3, 1.2),
      new THREE.Vector3(1.48, -0.15, -0.9),
    ];
    cherryCoords.forEach((pos, idx) => {
      const ch = buildCherryMesh(cherryGlazeMat, stemMat, 0.88);
      ch.position.copy(pos);
      orbitGroup.add(ch);
      floaterEntries.push({
        obj: ch,
        basePos: pos.clone(),
        speed: 0.9 + idx * 0.2,
        phase: idx * 1.4,
      });
    });

    // Floating sugar stars & pistachio macarons/pearls
    const starShape = createSparkleStarShape(0.11, 0.036);
    const starGeo = new THREE.ExtrudeGeometry(starShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
    });
    starGeo.center();

    const starCoords = [
      new THREE.Vector3(-1.95, 0.45, -0.4),
      new THREE.Vector3(1.9, 1.45, -0.3),
      new THREE.Vector3(0.95, 1.75, 0.7),
      new THREE.Vector3(-0.85, 1.65, -0.6),
      new THREE.Vector3(1.85, -0.35, 0.85),
    ];
    starCoords.forEach((pos, idx) => {
      const star = new THREE.Mesh(starGeo, idx % 2 === 0 ? vanillaStarMat : pistachioMat);
      star.position.copy(pos);
      orbitGroup.add(star);
      floaterEntries.push({
        obj: star,
        basePos: pos.clone(),
        speed: 1.1 + idx * 0.15,
        phase: idx * 1.1,
      });
    });

    // Instanced floating sugar pearls (28 instances)
    const sprinkleCount = 28;
    const sprinkleGeo = new THREE.SphereGeometry(0.035, 10, 8);
    const sprinkleInstanced = new THREE.InstancedMesh(sprinkleGeo, pearlMat, sprinkleCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < sprinkleCount; i++) {
      const angle = (i / sprinkleCount) * Math.PI * 2;
      const radius = 1.6 + (i % 4) * 0.28;
      dummy.position.set(
        Math.cos(angle) * radius,
        ((i % 7) - 3) * 0.34 + 0.45,
        Math.sin(angle) * radius,
      );
      dummy.scale.setScalar(0.65 + (i % 3) * 0.25);
      dummy.updateMatrix();
      sprinkleInstanced.setMatrixAt(i, dummy.matrix);
    }
    sprinkleInstanced.instanceMatrix.needsUpdate = true;
    sprinkleInstanced.computeBoundingSphere();
    orbitGroup.add(sprinkleInstanced);

    // Subtle soft radial grounding shadow disc
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 8, 64, 64, 60);
      grad.addColorStop(0, 'rgba(96, 69, 61, 0.28)');
      grad.addColorStop(0.55, 'rgba(96, 69, 61, 0.11)');
      grad.addColorStop(1, 'rgba(96, 69, 61, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.75, 32),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -1.25;
    scene.add(shadowDisc);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer tracking for cursor-responsive tilt
    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
      pointerRef.current.active = true;
    };
    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    // Animation loop with software-WebGL afterDraw pacing
    let frameId = 0;
    let disposed = false;
    const startTimeMs = performance.now();
    let lastTimeMs = startTimeMs;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function syncVariantVisibility() {
      const v = variantRef.current;
      signatureGroup.visible = v === 'signature';
      heartGroup.visible = v === 'heart';
      bentoGroup.visible = v === 'bento';
    }

    function tick() {
      if (disposed) return;
      const nowMs = performance.now();
      const delta = Math.min((nowMs - lastTimeMs) / 1000, 0.1);
      const elapsed = (nowMs - startTimeMs) / 1000;
      lastTimeMs = nowMs;

      syncVariantVisibility();

      if (!prefersReducedMotion) {
        // Gentle floating bob
        rootStage.position.y = -0.1 + Math.sin(elapsed * 1.15) * 0.08;
        // Cursor-responsive rotation + organic ambient spin
        const targetRotY = elapsed * 0.28 + (pointerRef.current.active ? pointerRef.current.x * 0.45 : 0);
        const targetRotX = pointerRef.current.active ? pointerRef.current.y * 0.18 : 0.04;
        _targetEuler.set(targetRotX, targetRotY, 0);
        rootStage.rotation.x = THREE.MathUtils.damp(rootStage.rotation.x, _targetEuler.x, 4.5, delta);
        rootStage.rotation.y = THREE.MathUtils.damp(rootStage.rotation.y, _targetEuler.y, 4.5, delta);

        // Orbiting cherries & stars
        orbitGroup.rotation.y = elapsed * 0.16;
        for (let i = 0; i < floaterEntries.length; i++) {
          const item = floaterEntries[i];
          item.obj.position.y =
            item.basePos.y + Math.sin(elapsed * item.speed + item.phase) * 0.14;
          item.obj.rotation.y = elapsed * 0.6 + item.phase;
        }
        flame.scale.setScalar(0.92 + Math.sin(elapsed * 8.5) * 0.09);
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        return; // Render single clean frame when reduced-motion is preferred
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) {
            m.material.forEach((mat) => mat.dispose());
          } else {
            m.material.dispose();
          }
        }
      });
      buttercreamBump.dispose();
      shadowTex.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [compact, interactive]);

  if (webglUnavailable) {
    return (
      <div
        className={`relative flex items-center justify-center rounded-3xl bg-[#FBE0E5]/55 p-8 ${className}`}
        data-testid="cake-3d-fallback"
      >
        <img
          src="/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__3__99814256.png"
          alt="Blush pink heart-shaped custom cake from Cake Me Away"
          className="h-full max-h-[420px] w-auto rounded-2xl object-cover shadow-xl"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="cake-3d-canvas"
      aria-label="Interactive 3D floating custom cake centerpiece"
      className={`relative h-full w-full select-none ${className}`}
    />
  );
}
