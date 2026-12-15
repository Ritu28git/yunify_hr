import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const VisionOrbCanvas = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    let animationFrameId;
    const geometries = [];
    const materials = [];

    try {
      const width = container.clientWidth || 360;
      const height = container.clientHeight || 320;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
      camera.position.set(0, 0, 5.4);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 1.8));
      const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
      keyLight.position.set(4, 4, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xe2e8f0, 1.3);
      rimLight.position.set(-4, -3, 3);
      scene.add(rimLight);

      const knotGeo = new THREE.TorusKnotGeometry(1.15, 0.34, 128, 24);
      const knotMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        emissive: 0xffffff,
        emissiveIntensity: 0.22,
        roughness: 0.22,
        metalness: 0.05,
        clearcoat: 1,
      });
      geometries.push(knotGeo);
      materials.push(knotMat);
      const knot = new THREE.Mesh(knotGeo, knotMat);
      scene.add(knot);

      const haloGeo = new THREE.TorusGeometry(2.05, 0.022, 16, 90);
      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.72,
      });
      geometries.push(haloGeo);
      materials.push(haloMat);
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.rotation.x = 1.05;
      scene.add(halo);

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const clock = new THREE.Clock();

      const animate = () => {
        const t = clock.getElapsedTime();
        if (!prefersReducedMotion) {
          knot.rotation.y = t * 0.32;
          knot.rotation.x = Math.sin(t * 0.5) * 0.25;
          halo.rotation.z = -t * 0.25;
        }
        renderer.render(scene, camera);
        if (!prefersReducedMotion) {
          animationFrameId = window.requestAnimationFrame(animate);
        }
      };

      animate();

      const resizeObserver = new ResizeObserver(() => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 360;
        const h = container.clientHeight || 320;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (prefersReducedMotion) renderer.render(scene, camera);
      });
      resizeObserver.observe(container);

      return () => {
        resizeObserver.disconnect();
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

  return <div ref={containerRef} className="h-[280px] w-full sm:h-[320px]" aria-hidden="true" />;
};
