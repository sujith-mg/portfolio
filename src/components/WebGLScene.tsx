import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function WebGLScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03050b, 0.055);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.2, 8.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x03050b, 1);
    container.appendChild(renderer.domElement);

    // Master group for scroll & mouse parallax
    const sculpture = new THREE.Group();
    sculpture.position.set(2.3, 0.15, 0);
    scene.add(sculpture);

    // Outer faceted wireframe icosahedron
    const outerGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const outerWireGeo = new THREE.WireframeGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.26,
    });
    const outerMesh = new THREE.LineSegments(outerWireGeo, outerMat);
    sculpture.add(outerMesh);

    // Inner glowing crystalline octahedron core
    const innerGeo = new THREE.OctahedronGeometry(1.05, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.38,
      metalness: 0.85,
      roughness: 0.22,
      wireframe: false,
      transparent: true,
      opacity: 0.72,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    sculpture.add(innerMesh);

    // Orbital ring 1
    const ringGeo1 = new THREE.TorusGeometry(2.85, 0.012, 12, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.32,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.12;
    sculpture.add(ring1);

    // Orbital ring 2
    const ringGeo2 = new THREE.TorusGeometry(3.4, 0.008, 12, 140);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    sculpture.add(ring2);

    // Spatial particle field
    const particleCount = window.innerWidth < 768 ? 380 : 860;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cCyan = new THREE.Color(0x38bdf8);
    const cIndigo = new THREE.Color(0x818cf8);
    const cWhite = new THREE.Color(0xe2e8f0);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 28;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 20 - 2;

      const pick = i % 5 === 0 ? cCyan : i % 3 === 0 ? cIndigo : cWhite;
      colors[i3] = pick.r;
      colors[i3 + 1] = pick.g;
      colors[i3 + 2] = pick.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Subtle architectural grid plane far below
    const gridHelper = new THREE.GridHelper(34, 34, 0x1e293b, 0x0f172a);
    gridHelper.position.y = -4.2;
    scene.add(gridHelper);

    // Dynamic lighting
    const ambient = new THREE.AmbientLight(0x94a3b8, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x38bdf8, 4.2, 26);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x818cf8, 3.0, 24);
    rimLight.position.set(-5, -2, 3);
    scene.add(rimLight);

    // Input state
    let scrollTarget = 0;
    let scrollCurrent = 0;
    let mouseX = 0;
    let mouseY = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollTarget = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onResize = () => {
      if (!renderer) return;
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    updateScroll();

    const colorStart = new THREE.Color(0x38bdf8);
    const colorMid = new THREE.Color(0x818cf8);
    const colorEnd = new THREE.Color(0x2dd4bf);
    const blended = new THREE.Color();

    let rafId = 0;
    const clock = new THREE.Clock();

    const render = () => {
      const elapsed = clock.getElapsedTime();
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.06;

      // Scroll-aware spatial path
      const isNarrow = window.innerWidth < 1024;
      const baseX = isNarrow ? 0 : 2.55;
      const swingX = Math.sin(scrollCurrent * Math.PI * 2) * (isNarrow ? 0.5 : 1.9);
      sculpture.position.x = baseX - scrollCurrent * (isNarrow ? 0 : 2.4) + swingX * 0.35;
      sculpture.position.y = Math.cos(scrollCurrent * Math.PI) * 0.55 + Math.sin(elapsed * 0.45) * 0.14;
      sculpture.position.z = -scrollCurrent * 1.4;

      // Smooth continuous rotation
      if (!prefersReduced) {
        outerMesh.rotation.y = elapsed * 0.14 + scrollCurrent * 2.1;
        outerMesh.rotation.x = elapsed * 0.09 + mouseY * 0.18;
        innerMesh.rotation.y = -elapsed * 0.28 + scrollCurrent * 3.0;
        innerMesh.rotation.z = elapsed * 0.16;
        ring1.rotation.z = elapsed * 0.18 + scrollCurrent * 1.4;
        ring2.rotation.y = -elapsed * 0.12 - scrollCurrent * 1.2;
        particles.rotation.y = elapsed * 0.018 + mouseX * 0.05;
        particles.rotation.x = scrollCurrent * 0.25 + mouseY * 0.03;
      }

      // Dynamic camera drift
      camera.position.x += (mouseX * 0.42 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 0.26 + 0.2 - camera.position.y) * 0.04;
      camera.position.z = 8.2 - scrollCurrent * 1.1;
      camera.lookAt(0, 0, 0);

      // Scroll-aware accent color morphing (cyan -> indigo -> teal)
      if (scrollCurrent < 0.5) {
        blended.copy(colorStart).lerp(colorMid, scrollCurrent * 2);
      } else {
        blended.copy(colorMid).lerp(colorEnd, (scrollCurrent - 0.5) * 2);
      }
      outerMat.color.copy(blended);
      innerMat.emissive.copy(blended);
      keyLight.color.copy(blended);

      renderer?.render(scene, camera);
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);

      outerGeo.dispose();
      outerWireGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      gridHelper.geometry.dispose();
      if (Array.isArray(gridHelper.material)) {
        gridHelper.material.forEach((m) => m.dispose());
      } else {
        gridHelper.material.dispose();
      }
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
