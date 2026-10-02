import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const OceanCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Check if low power or reduced motion is preferred
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#02040a', 0.025);

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 12, 28);
    camera.lookAt(0, 0, 0);

    // 3. Renderer Setup with DPR Capping
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance',
    });
    const dpr = Math.min(window.devicePixelRatio, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x02040a, 0);

    containerRef.current.appendChild(renderer.domElement);

    // 4. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0x0a1638, 2.5);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0x38bdf8, 3.0);
    mainLight.position.set(10, 30, 20);
    scene.add(mainLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 4.0, 50);
    violetLight.position.set(-15, 8, -10);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 3.5, 45);
    cyanLight.position.set(15, 10, -5);
    scene.add(cyanLight);

    // 5. Ocean Mesh Wave Geometry
    const gridSegments = isMobile ? 40 : 70;
    const planeGeo = new THREE.PlaneGeometry(120, 120, gridSegments, gridSegments);
    planeGeo.rotateX(-Math.PI / 2.2);

    const posAttr = planeGeo.attributes.position;
    const initialZ = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
      initialZ[i] = posAttr.getZ(i);
    }

    const planeMat = new THREE.MeshPhongMaterial({
      color: 0x061535,
      emissive: 0x020a1f,
      specular: 0x38bdf8,
      shininess: 40,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
    });

    const oceanMesh = new THREE.Mesh(planeGeo, planeMat);
    oceanMesh.position.y = -6;
    scene.add(oceanMesh);

    // 6. Floating Tech Particles System
    const particleCount = isMobile ? 120 : 350;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 90;
      particlePositions[i * 3 + 1] = Math.random() * 25 - 2;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 90;
      particleScales[i] = Math.random() * 0.8 + 0.2;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.3,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 7. Futuristic Node Sphere Core
    const coreGeo = new THREE.IcosahedronGeometry(3.5, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.2,
      metalness: 0.8,
      wireframe: true,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.5,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(0, 4, -15);
    scene.add(coreMesh);

    // Outer glow ring around core
    const ringGeo = new THREE.TorusGeometry(5.5, 0.08, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.6,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0, 4, -15);
    ringMesh.rotation.x = Math.PI / 3;
    scene.add(ringMesh);

    // Mouse Parallax Interaction
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 4;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 3;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const speed = prefersReducedMotion ? 0.2 : 0.8;

      // Update Wave Vertices
      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);

        const zWave =
          Math.sin(x * 0.15 + elapsedTime * speed) * 1.2 +
          Math.cos(y * 0.15 + elapsedTime * speed * 0.8) * 1.2;

        posAttr.setZ(i, initialZ[i] + zWave);
      }
      posAttr.needsUpdate = true;

      // Rotate Nodes
      coreMesh.rotation.y = elapsedTime * 0.2;
      coreMesh.rotation.x = elapsedTime * 0.1;
      ringMesh.rotation.z = elapsedTime * 0.3;

      // Animate Particles
      particles.rotation.y = elapsedTime * 0.03;

      // Parallax Smooth Camera Interpolation
      camera.position.x += (mouseX - camera.position.x) * 0.03;
      camera.position.y += (-mouseY + 12 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, -5);

      renderer.render(scene, camera);
    };

    animate();

    // Clean up resources on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }

      planeGeo.dispose();
      planeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-90"
      aria-hidden="true"
    />
  );
};
