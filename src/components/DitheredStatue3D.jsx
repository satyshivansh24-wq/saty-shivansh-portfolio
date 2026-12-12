import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const STATUE_CATALOG = portfolioData.hero.statues;

const STATUE_VERTEX_SHADER = `
  uniform sampler2D uDepthA;
  uniform sampler2D uDepthB;
  uniform float uMorph;
  uniform float uDepthScale;
  uniform float uSideSign;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vec4 sA = texture2D(uDepthA, uv);
    vec4 sB = texture2D(uDepthB, uv);

    float domeA = sA.r * smoothstep(0.35, 0.75, sA.a);
    float domeB = sB.r * smoothstep(0.35, 0.75, sB.a);
    float dome = mix(domeA, domeB, uMorph);

    vec3 pos = position;
    pos.z += dome * uDepthScale * uSideSign;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vNormal = normalize(normalMatrix * (normal * uSideSign));
    vViewPos = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const STATUE_FRAGMENT_SHADER = `
  uniform sampler2D uAlbedoA;
  uniform sampler2D uDepthA;
  uniform sampler2D uAlbedoB;
  uniform sampler2D uDepthB;
  uniform float uMorph;
  uniform vec2 uMouse;
  uniform float uPixelSize;
  uniform float uSideSign;
  uniform float uIsLight;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  float bayer4x4(vec2 p) {
    int x = int(mod(p.x, 4.0));
    int y = int(mod(p.y, 4.0));
    int index = x + y * 4;
    if (index == 0) return 0.0 / 16.0;
    if (index == 1) return 8.0 / 16.0;
    if (index == 2) return 2.0 / 16.0;
    if (index == 3) return 10.0 / 16.0;
    if (index == 4) return 12.0 / 16.0;
    if (index == 5) return 4.0 / 16.0;
    if (index == 6) return 14.0 / 16.0;
    if (index == 7) return 6.0 / 16.0;
    if (index == 8) return 3.0 / 16.0;
    if (index == 9) return 11.0 / 16.0;
    if (index == 10) return 1.0 / 16.0;
    if (index == 11) return 9.0 / 16.0;
    if (index == 12) return 15.0 / 16.0;
    if (index == 13) return 7.0 / 16.0;
    if (index == 14) return 13.0 / 16.0;
    return 5.0 / 16.0;
  }

  float computeStatueLuma(sampler2D albTex, sampler2D depTex, vec2 uv, vec3 V, vec3 lightDir, out float fresnelOut) {
    vec4 albedo = texture2D(albTex, uv);
    vec2 eps = vec2(1.0 / 512.0, 1.0 / 600.0) * 2.0;

    float dL = texture2D(depTex, uv - vec2(eps.x, 0.0)).r * 0.6 + texture2D(depTex, uv - vec2(eps.x, 0.0)).g * 0.4;
    float dR = texture2D(depTex, uv + vec2(eps.x, 0.0)).r * 0.6 + texture2D(depTex, uv + vec2(eps.x, 0.0)).g * 0.4;
    float dD = texture2D(depTex, uv - vec2(0.0, eps.y)).r * 0.6 + texture2D(depTex, uv - vec2(0.0, eps.y)).g * 0.4;
    float dU = texture2D(depTex, uv + vec2(0.0, eps.y)).r * 0.6 + texture2D(depTex, uv + vec2(0.0, eps.y)).g * 0.4;

    vec3 reliefNormal = normalize(vec3((dL - dR) * 3.1 * uSideSign, (dD - dU) * 3.1, 1.0));
    vec3 N = normalize(mix(normalize(vNormal), reliefNormal, 0.72));

    float diffuse = max(dot(N, lightDir), 0.0);
    fresnelOut = pow(1.0 - max(dot(N, V), 0.0), 2.25);

    // Lift marble albedo gently so all 3 Carrara statues glow evenly
    float rawLuma = dot(albedo.rgb, vec3(0.299, 0.587, 0.114));
    float marbleLuma = pow(clamp(rawLuma, 0.0, 1.0), 0.80);
    float frontShade = mix(0.50, 1.08, diffuse);

    float lum = clamp(marbleLuma * frontShade * 0.96 + fresnelOut * 0.20 + 0.04, 0.0, 1.0);
    if (uSideSign < 0.0) lum *= 0.68;
    return lum;
  }

  void main() {
    vec4 depthA = texture2D(uDepthA, vUv);
    vec4 depthB = texture2D(uDepthB, vUv);
    float alphaA = smoothstep(0.42, 0.62, depthA.a);
    float alphaB = smoothstep(0.42, 0.62, depthB.a);

    vec2 cell = floor(gl_FragCoord.xy / uPixelSize);
    float threshold = bayer4x4(cell);

    // Smooth vertical scan-wave + Bayer dither envelope for ultra-silky morph
    float waveMask = clamp(uMorph * 1.45 - (1.0 - vUv.y) * 0.35 - threshold * 0.18, 0.0, 1.0);
    float blendedAlpha = mix(alphaA, alphaB, smoothstep(0.0, 1.0, uMorph));

    // Keep pixels visible wherever either statue exists during smooth cross-dissolve
    float activeMask = mix(alphaA, alphaB, waveMask);
    if (max(activeMask, blendedAlpha * 0.75) < 0.45) {
      discard;
    }

    vec3 V = normalize(vViewPos);
    vec3 lightDir = normalize(vec3(0.45 + uMouse.x * 0.9, 0.65 + uMouse.y * 0.85, 0.95));

    float fresnelA = 0.0;
    float fresnelB = 0.0;
    float lumA = computeStatueLuma(uAlbedoA, uDepthA, vUv, V, lightDir, fresnelA);
    float lumB = computeStatueLuma(uAlbedoB, uDepthB, vUv, V, lightDir, fresnelB);

    // Smooth luminance + fresnel cross-fade rather than hard binary jump
    float lum = mix(lumA, lumB, waveMask);
    float fresnel = mix(fresnelA, fresnelB, waveMask);

    vec3 darkBg = vec3(0.047, 0.047, 0.055);
    vec3 darkMid = vec3(0.24, 0.24, 0.28);
    vec3 darkHi = vec3(0.95, 0.945, 0.925);

    vec3 lightBg = vec3(0.26, 0.26, 0.29);
    vec3 lightMid = vec3(0.58, 0.58, 0.61);
    vec3 lightHi = vec3(0.96, 0.955, 0.94);

    vec3 colLow = mix(darkBg, lightBg, uIsLight);
    vec3 colMid = mix(darkMid, lightMid, uIsLight);
    vec3 colHigh = mix(darkHi, lightHi, uIsLight);
    vec3 colAccent = vec3(1.0, 0.30, 0.10);

    vec3 color = colLow;
    if (lum > threshold * 0.45) color = colMid;
    if (lum > 0.29 + threshold * 0.43) color = colHigh;

    // Gentle vermilion shimmer along rim and morph transition wave
    float transitionBand = sin(waveMask * 3.14159) * 0.28;
    if (fresnel + transitionBand > 0.72 + threshold * 0.25) {
      color = colAccent;
    }

    gl_FragColor = vec4(color, 1.0);
  }
`;

const PLINTH_VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPos = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const PLINTH_FRAGMENT_SHADER = `
  uniform vec2 uMouse;
  uniform float uPixelSize;
  uniform float uIsLight;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  float bayer4x4(vec2 p) {
    int x = int(mod(p.x, 4.0));
    int y = int(mod(p.y, 4.0));
    int index = x + y * 4;
    if (index == 0) return 0.0 / 16.0;
    if (index == 1) return 8.0 / 16.0;
    if (index == 2) return 2.0 / 16.0;
    if (index == 3) return 10.0 / 16.0;
    if (index == 4) return 12.0 / 16.0;
    if (index == 5) return 4.0 / 16.0;
    if (index == 6) return 14.0 / 16.0;
    if (index == 7) return 6.0 / 16.0;
    if (index == 8) return 3.0 / 16.0;
    if (index == 9) return 11.0 / 16.0;
    if (index == 10) return 1.0 / 16.0;
    if (index == 11) return 9.0 / 16.0;
    if (index == 12) return 15.0 / 16.0;
    if (index == 13) return 7.0 / 16.0;
    if (index == 14) return 13.0 / 16.0;
    return 5.0 / 16.0;
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    vec3 lightDir = normalize(vec3(0.5 + uMouse.x * 0.9, 0.7 + uMouse.y * 0.8, 0.9));
    float diffuse = max(dot(N, lightDir), 0.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.2);
    float lum = clamp(diffuse * 0.70 + fresnel * 0.25 + 0.06, 0.0, 1.0);

    vec2 cell = floor(gl_FragCoord.xy / uPixelSize);
    float threshold = bayer4x4(cell);

    vec3 colLow = mix(vec3(0.05, 0.05, 0.06), vec3(0.28, 0.28, 0.30), uIsLight);
    vec3 colMid = mix(vec3(0.22, 0.22, 0.25), vec3(0.58, 0.58, 0.61), uIsLight);
    vec3 colHigh = mix(vec3(0.95, 0.945, 0.925), vec3(0.96, 0.955, 0.94), uIsLight);

    vec3 color = colLow;
    if (lum > threshold * 0.52) color = colMid;
    if (lum > 0.34 + threshold * 0.44) color = colHigh;
    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function DitheredStatue3D({
  theme = 'dark',
  activeIndex = 0,
  onSelectIndex,
  className = '',
}) {
  const containerRef = useRef(null);
  const themeRef = useRef(theme);
  const shouldReduceMotion = useReducedMotion();
  const [webglError, setWebglError] = useState(false);

  const uniformsRef = useRef([]);
  const texturesRef = useRef([]);
  const morphStateRef = useRef({
    currentIdx: 0,
    nextIdx: 0,
    morph: 0,
    morphing: false,
  });

  useEffect(() => {
    themeRef.current = theme;
    const isLight = theme === 'light' ? 1.0 : 0.0;
    uniformsRef.current.forEach((u) => {
      if (u.uIsLight) u.uIsLight.value = isLight;
    });
  }, [theme]);

  useEffect(() => {
    const ms = morphStateRef.current;
    const textures = texturesRef.current;
    if (!textures.length || activeIndex === ms.currentIdx) return;

    ms.nextIdx = activeIndex;
    ms.morph = 0;
    ms.morphing = true;

    uniformsRef.current.forEach((u) => {
      if (u.uAlbedoB && textures[activeIndex]) {
        u.uAlbedoB.value = textures[activeIndex].albedo;
        u.uDepthB.value = textures[activeIndex].depth;
      }
    });
  }, [activeIndex]);

  useEffect(() => {
    if (shouldReduceMotion || !onSelectIndex) return;
    const id = setInterval(() => {
      onSelectIndex((prev) => (prev + 1) % STATUE_CATALOG.length);
    }, 6500);
    return () => clearInterval(id);
  }, [shouldReduceMotion, onSelectIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let scene;
    let camera;
    let animId = 0;

    try {
      const width = container.clientWidth || 460;
      const height = container.clientHeight || 480;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(37, width / height, 0.1, 100);
      camera.position.set(0, -0.02, 5.45);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      const renderOnce = () => {
        if (renderer && scene && camera) renderer.render(scene, camera);
      };

      const loader = new THREE.TextureLoader();
      const loadedTextures = STATUE_CATALOG.map((item) => {
        const albedo = loader.load(item.albedo, renderOnce);
        albedo.colorSpace = THREE.SRGBColorSpace;
        const depth = loader.load(item.depth, renderOnce);
        return { albedo, depth };
      });
      texturesRef.current = loadedTextures;

      const pixelSize = Math.max(2.0, Math.min(window.devicePixelRatio || 1, 2) * 1.55);
      const sharedMouse = new THREE.Vector2(0, 0);
      const initialLight = themeRef.current === 'light' ? 1.0 : 0.0;

      const bustGeo = new THREE.PlaneGeometry(2.5, 2.93, 180, 210);

      const frontUniforms = {
        uAlbedoA: { value: loadedTextures[0].albedo },
        uDepthA: { value: loadedTextures[0].depth },
        uAlbedoB: { value: loadedTextures[0].albedo },
        uDepthB: { value: loadedTextures[0].depth },
        uMorph: { value: 0 },
        uDepthScale: { value: 0.48 },
        uSideSign: { value: 1.0 },
        uMouse: { value: sharedMouse },
        uPixelSize: { value: pixelSize },
        uIsLight: { value: initialLight },
      };

      const backUniforms = {
        uAlbedoA: { value: loadedTextures[0].albedo },
        uDepthA: { value: loadedTextures[0].depth },
        uAlbedoB: { value: loadedTextures[0].albedo },
        uDepthB: { value: loadedTextures[0].depth },
        uMorph: { value: 0 },
        uDepthScale: { value: 0.34 },
        uSideSign: { value: -1.0 },
        uMouse: { value: sharedMouse },
        uPixelSize: { value: pixelSize },
        uIsLight: { value: initialLight },
      };

      const plinthUniforms = {
        uMouse: { value: sharedMouse },
        uPixelSize: { value: pixelSize },
        uIsLight: { value: initialLight },
      };

      uniformsRef.current = [frontUniforms, backUniforms, plinthUniforms];

      const frontMat = new THREE.ShaderMaterial({
        vertexShader: STATUE_VERTEX_SHADER,
        fragmentShader: STATUE_FRAGMENT_SHADER,
        side: THREE.FrontSide,
        uniforms: frontUniforms,
      });
      const frontBust = new THREE.Mesh(bustGeo, frontMat);
      frontBust.position.y = 0.35;
      group.add(frontBust);

      const backMat = new THREE.ShaderMaterial({
        vertexShader: STATUE_VERTEX_SHADER,
        fragmentShader: STATUE_FRAGMENT_SHADER,
        side: THREE.BackSide,
        uniforms: backUniforms,
      });
      const backBust = new THREE.Mesh(bustGeo, backMat);
      backBust.position.y = 0.35;
      group.add(backBust);

      const plinthMat = new THREE.ShaderMaterial({
        vertexShader: PLINTH_VERTEX_SHADER,
        fragmentShader: PLINTH_FRAGMENT_SHADER,
        uniforms: plinthUniforms,
      });
      const capGeo = new THREE.CylinderGeometry(0.76, 0.66, 0.12, 32);
      const capMesh = new THREE.Mesh(capGeo, plinthMat);
      capMesh.position.set(0, -1.02, 0.08);
      group.add(capMesh);

      const baseGeo = new THREE.CylinderGeometry(0.56, 0.66, 0.28, 28);
      const baseMesh = new THREE.Mesh(baseGeo, plinthMat);
      baseMesh.position.set(0, -1.22, 0.08);
      group.add(baseMesh);

      const targetMouse = new THREE.Vector2(0, 0);
      let dragging = false;
      let prevX = 0;
      let prevY = 0;
      let dragY = 0;
      let dragX = 0;
      let velY = 0;
      let velX = 0;

      const onDown = (e) => {
        dragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        container.setPointerCapture?.(e.pointerId);
      };

      const onMove = (e) => {
        const rect = container.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight) {
          const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
          targetMouse.x = Math.max(-1, Math.min(1, nx));
          targetMouse.y = Math.max(-1, Math.min(1, ny));
        } else if (!dragging) {
          targetMouse.set(0, 0);
        }

        if (dragging) {
          const dx = e.clientX - prevX;
          const dy = e.clientY - prevY;
          velY = dx * 0.0065;
          velX = dy * 0.0045;
          dragY = Math.max(-0.56, Math.min(0.56, dragY + velY));
          dragX = Math.max(-0.26, Math.min(0.26, dragX + velX));
          prevX = e.clientX;
          prevY = e.clientY;
        }
      };

      const onUp = () => {
        dragging = false;
      };

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || 460;
        const h = container.clientHeight || 480;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const onScroll = () => {
        const rect = container.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) {
          targetMouse.set(0, 0);
          dragging = false;
          velX = 0;
          velY = 0;
        }
      };

      container.addEventListener('pointerdown', onDown);
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('resize', onResize);
      window.addEventListener('scroll', onScroll, { passive: true });

      const clock = new THREE.Clock();

      const animate = () => {
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;
        sharedMouse.lerp(targetMouse, 0.08);

        // Silky ~1.75s quintic-eased morph transition between statues
        const ms = morphStateRef.current;
        if (ms.morphing) {
          ms.morph = Math.min(1, ms.morph + dt * 0.58);
          const t = ms.morph;
          const quintic = t * t * t * (t * (t * 6 - 15) + 10);

          frontUniforms.uMorph.value = quintic;
          backUniforms.uMorph.value = quintic;

          if (ms.morph >= 1) {
            ms.currentIdx = ms.nextIdx;
            ms.morph = 0;
            ms.morphing = false;
            frontUniforms.uAlbedoA.value = loadedTextures[ms.currentIdx].albedo;
            frontUniforms.uDepthA.value = loadedTextures[ms.currentIdx].depth;
            backUniforms.uAlbedoA.value = loadedTextures[ms.currentIdx].albedo;
            backUniforms.uDepthA.value = loadedTextures[ms.currentIdx].depth;
            frontUniforms.uMorph.value = 0;
            backUniforms.uMorph.value = 0;
          }
        }

        if (!shouldReduceMotion) {
          if (!dragging) {
            dragY = Math.max(-0.56, Math.min(0.56, dragY * 0.97 + velY));
            dragX = Math.max(-0.26, Math.min(0.26, dragX * 0.97 + velX));
            velY *= 0.9;
            velX *= 0.9;
          }
          const sway = Math.sin(elapsed * 0.6) * 0.16;
          const morphTurn = ms.morphing ? Math.sin(ms.morph * Math.PI) * 0.22 : 0;
          group.rotation.y = dragY + sway + morphTurn + sharedMouse.x * 0.12;
          group.rotation.x = Math.max(
            -0.28,
            Math.min(0.28, dragX - sharedMouse.y * 0.06)
          );
          group.position.y = Math.sin(elapsed * 1.05) * 0.045;
        }

        renderer.render(scene, camera);
        if (!shouldReduceMotion) {
          animId = requestAnimationFrame(animate);
        }
      };

      animate();

      return () => {
        cancelAnimationFrame(animId);
        container.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('scroll', onScroll);

        loadedTextures.forEach((t) => {
          t.albedo.dispose();
          t.depth.dispose();
        });
        bustGeo.dispose();
        frontMat.dispose();
        backMat.dispose();
        capGeo.dispose();
        baseGeo.dispose();
        plinthMat.dispose();
        renderer.dispose();
      };
    } catch {
      setWebglError(true);
    }
  }, [shouldReduceMotion]);

  if (webglError) {
    return (
      <img
        src={STATUE_CATALOG[activeIndex]?.albedo || '/images/statue-1.webp'}
        alt="Classical Italian Carrara marble bust"
        className={`mx-auto h-full w-auto object-contain grayscale ${className}`}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      data-cursor="DRAG 3D"
      role="img"
      aria-label="Interactive 3D Bayer-dithered Italian marble bust cycling smoothly across 3 sculptures"
      className={`relative cursor-grab touch-pan-y select-none active:cursor-grabbing ${className}`}
    />
  );
}
