import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface NeuralField3DProps {
  theme: 'dark' | 'light';
}

export default function NeuralField3D({ theme }: NeuralField3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      // Gracefully skip if WebGL is unavailable.
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.z = 11.5;

    const NODE_COUNT = 54;
    const MAX_DIST = 2.85;

    const positions = new Float32Array(NODE_COUNT * 3);
    const basePositions = new Float32Array(NODE_COUNT * 3);
    const velocities: Array<{ x: number; y: number; z: number; phase: number }> = [];
    const colors = new Float32Array(NODE_COUNT * 3);

    const indigo = new THREE.Color(theme === 'dark' ? '#818CF8' : '#4F46E5');
    const teal = new THREE.Color(theme === 'dark' ? '#2DD4BF' : '#0D9488');

    for (let i = 0; i < NODE_COUNT; i++) {
      const spreadX = 16.5;
      const spreadY = 9.5;
      const x = (Math.random() - 0.5) * spreadX;
      const y = (Math.random() - 0.5) * spreadY;
      const z = (Math.random() - 0.5) * 4.2;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;

      velocities.push({
        x: (Math.random() - 0.5) * 0.18,
        y: (Math.random() - 0.5) * 0.15,
        z: (Math.random() - 0.5) * 0.08,
        phase: Math.random() * Math.PI * 2,
      });

      const mix = Math.random();
      const c = indigo.clone().lerp(teal, mix);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pointGeo = new THREE.BufferGeometry();
    pointGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pointMat = new THREE.PointsMaterial({
      size: theme === 'dark' ? 0.09 : 0.085,
      vertexColors: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.62 : 0.42,
      sizeAttenuation: true,
      depthWrite: false,
    });

    const points = new THREE.Points(pointGeo, pointMat);
    scene.add(points);

    // Pre-allocate line buffer for node edges
    const maxSegments = NODE_COUNT * 10;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineColors = new Float32Array(maxSegments * 6);

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    lineGeo.setDrawRange(0, 0);

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.24 : 0.16,
      depthWrite: false,
    });

    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      camera.position.x = pointer.x * 0.72;
      camera.position.y = pointer.y * 0.45;
      camera.lookAt(0, 0, 0);

      const posArr = pointGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < NODE_COUNT; i++) {
        const v = velocities[i];
        const bx = basePositions[i * 3];
        const by = basePositions[i * 3 + 1];
        const bz = basePositions[i * 3 + 2];

        posArr[i * 3] = bx + Math.sin(elapsed * 0.35 + v.phase) * 0.38 + pointer.x * 0.18;
        posArr[i * 3 + 1] = by + Math.cos(elapsed * 0.28 + v.phase) * 0.32 + pointer.y * 0.14;
        posArr[i * 3 + 2] = bz + Math.sin(elapsed * 0.22 + v.phase * 1.4) * 0.25;
      }
      pointGeo.attributes.position.needsUpdate = true;

      let segIndex = 0;
      const lPos = lineGeo.attributes.position.array as Float32Array;
      const lCol = lineGeo.attributes.color.array as Float32Array;

      for (let i = 0; i < NODE_COUNT; i++) {
        const ax = posArr[i * 3];
        const ay = posArr[i * 3 + 1];
        const az = posArr[i * 3 + 2];

        for (let j = i + 1; j < NODE_COUNT; j++) {
          if (segIndex >= maxSegments) break;
          const bx = posArr[j * 3];
          const by = posArr[j * 3 + 1];
          const bz = posArr[j * 3 + 2];

          const dx = ax - bx;
          const dy = ay - by;
          const dz = az - bz;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < MAX_DIST * MAX_DIST) {
            const dist = Math.sqrt(distSq);
            const alpha = 1 - dist / MAX_DIST;
            const offset = segIndex * 6;

            lPos[offset] = ax;
            lPos[offset + 1] = ay;
            lPos[offset + 2] = az;
            lPos[offset + 3] = bx;
            lPos[offset + 4] = by;
            lPos[offset + 5] = bz;

            const r = (indigo.r * 0.6 + teal.r * 0.4) * alpha;
            const g = (indigo.g * 0.6 + teal.g * 0.4) * alpha;
            const b = (indigo.b * 0.6 + teal.b * 0.4) * alpha;

            lCol[offset] = r;
            lCol[offset + 1] = g;
            lCol[offset + 2] = b;
            lCol[offset + 3] = r;
            lCol[offset + 4] = g;
            lCol[offset + 5] = b;

            segIndex++;
          }
        }
      }

      lineGeo.setDrawRange(0, segIndex * 2);
      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.attributes.color.needsUpdate = true;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      pointGeo.dispose();
      pointMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-90"
    />
  );
}
