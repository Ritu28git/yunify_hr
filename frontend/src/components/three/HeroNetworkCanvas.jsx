import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const BRAND_COLORS = [0xc32b9b, 0x7928b5, 0x4059d8, 0x20bce0];

/**
 * Subtle Three.js ambient 3D particle field used behind Hero showcase cards.
 */
export const HeroNetworkCanvas = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    let animationFrameId;
    const geometries = [];
    const materials = [];

    try {
      const width = container.clientWidth || 480;
      const height = container.clientHeight || 380;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, 8.5);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 1.5));

      const particleGroup = new THREE.Group();
      scene.add(particleGroup);

      const sphereGeo = new THREE.SphereGeometry(0.11, 16, 16);
      geometries.push(sphereGeo);

      const particles = [];
      const count = 24;

      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2;
        const radius = 2.6 + (i % 4) * 0.55;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * (radius * 0.72);
        const z = ((i % 5) - 2) * 0.55;

        const mat = new THREE.MeshBasicMaterial({
          color: BRAND_COLORS[i % BRAND_COLORS.length],
          transparent: true,
          opacity: 0.72,
        });
        materials.push(mat);

        const mesh = new THREE.Mesh(sphereGeo, mat);
        mesh.position.set(x, y, z);
        mesh.scale.setScalar(0.55 + (i % 3) * 0.35);
        particleGroup.add(mesh);
        particles.push({ mesh, baseX: x, baseY: y, baseZ: z, phase: i * 0.5 });
      }

      const pointer = { x: 0, y: 0 };
      const handlePointerMove = (event) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      container.addEventListener('pointermove', handlePointerMove, { passive: true });

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const clock = new THREE.Clock();

      const renderFrame = () => {
        const t = clock.getElapsedTime();
        if (!prefersReducedMotion) {
          particleGroup.rotation.z = t * 0.06;
          particleGroup.rotation.y += (pointer.x * 0.25 - particleGroup.rotation.y) * 0.04;
          particleGroup.rotation.x += (-pointer.y * 0.18 - particleGroup.rotation.x) * 0.04;

          particles.forEach(({ mesh, baseX, baseY, baseZ, phase }) => {
            mesh.position.x = baseX + Math.sin(t * 0.9 + phase) * 0.08;
            mesh.position.y = baseY + Math.cos(t * 0.8 + phase) * 0.08;
            mesh.position.z = baseZ;
          });
        }
        renderer.render(scene, camera);
        if (!prefersReducedMotion) {
          animationFrameId = window.requestAnimationFrame(renderFrame);
        }
      };

      renderFrame();

      const resizeObserver = new ResizeObserver(() => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 480;
        const h = container.clientHeight || 380;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (prefersReducedMotion) renderer.render(scene, camera);
      });
      resizeObserver.observe(container);

      return () => {
        resizeObserver.disconnect();
        container.removeEventListener('pointermove', handlePointerMove);
        if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return <div ref={containerRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
};
