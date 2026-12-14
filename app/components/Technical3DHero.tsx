"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, BarChart3, Terminal, Cpu } from "lucide-react";

export default function Technical3DHero() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 560;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 18;

    // 3. Renderer with high performance & transparency
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    // 4. Create 3D Technical Group
    const techGroup = new THREE.Group();
    scene.add(techGroup);

    // A. Outer Wireframe Geosphere (Sky Blue)
    const geoRadius = 4.8;
    const icosaGeo = new THREE.IcosahedronGeometry(geoRadius, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireSphere = new THREE.Mesh(icosaGeo, wireMat);
    techGroup.add(wireSphere);

    // B. Inner Translucent Faceted Core
    const innerGeo = new THREE.IcosahedronGeometry(geoRadius * 0.72, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x5b9bd5,
      wireframe: true,
      transparent: true,
      opacity: 0.6,
    });
    const innerSphere = new THREE.Mesh(innerGeo, innerMat);
    techGroup.add(innerSphere);

    // C. Glowing Center Nucleus
    const coreGeo = new THREE.SphereGeometry(geoRadius * 0.35, 16, 16);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
    });
    const coreSphere = new THREE.Mesh(coreGeo, coreMat);
    techGroup.add(coreSphere);

    // D. 3D Orbiting Technical Gyro Rings
    const ring1Geo = new THREE.TorusGeometry(geoRadius * 1.35, 0.04, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    techGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(geoRadius * 1.55, 0.035, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.4,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 6;
    techGroup.add(ring2);

    // E. Floating Data Nodes on Rings
    const satelliteGeo = new THREE.SphereGeometry(0.18, 12, 12);
    const satelliteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const satellite1 = new THREE.Mesh(satelliteGeo, satelliteMat);
    ring1.add(satellite1);
    satellite1.position.set(geoRadius * 1.35, 0, 0);

    const satellite2 = new THREE.Mesh(satelliteGeo, satelliteMat);
    ring2.add(satellite2);
    satellite2.position.set(0, geoRadius * 1.55, 0);

    // F. Ambient Floating Data Particles
    const particleCount = 120;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 26;
      particlePositions[i + 1] = (Math.random() - 0.5) * 22;
      particlePositions[i + 2] = (Math.random() - 0.5) * 16;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.12,
      transparent: true,
      opacity: 0.65,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    techGroup.add(particleSystem);

    // Mouse interactive tilt
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8;
      mouse.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.8;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    // 5. Animation loop
    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Rotation
      techGroup.rotation.y = elapsedTime * 0.15 + mouse.x;
      techGroup.rotation.x = Math.sin(elapsedTime * 0.1) * 0.15 - mouse.y;

      ring1.rotation.z = elapsedTime * 0.25;
      ring2.rotation.z = -elapsedTime * 0.2;

      wireSphere.rotation.y = -elapsedTime * 0.08;
      innerSphere.rotation.y = elapsedTime * 0.12;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      icosaGeo.dispose();
      wireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [mounted]);

  return (
    <section className="relative min-h-[480px] sm:min-h-[580px] lg:min-h-[600px] bg-gradient-to-br from-[#72a9ee] via-[#5295dd] to-[#3a84cf] text-white flex flex-col justify-center overflow-hidden pt-16 sm:pt-24 lg:pt-28 pb-12 px-4 sm:px-8 lg:px-12 border-b border-blue-200/50 shadow-inner">
      {/* 1. Subtle Organic Waves & Blueprint Grid Layer */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-[650px] h-[650px] bg-white/15 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] blur-3xl transform rotate-12" />
        <div className="absolute top-1/4 -right-24 w-[750px] h-[750px] bg-blue-300/30 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] blur-3xl transform -rotate-12" />
        <div className="absolute inset-0 bg-grid-white-240 opacity-20" />
      </div>

      {/* 2. Interactive Three.js 3D Canvas (Absolute in Hero) */}
      <div
        ref={mountRef}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-full lg:w-[58%] h-[420px] sm:h-[520px] lg:h-[600px] pointer-events-none lg:pointer-events-auto z-10 opacity-75 lg:opacity-100 flex items-center justify-center"
        aria-hidden="true"
      />

      {/* 3. Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto w-full">
        {/* Technical HUD Top Badge */}
        <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-3 px-3.5 sm:px-4 py-1.5 rounded-2xl sm:rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-sm mb-5 text-xs sm:text-sm font-mono tracking-normal max-w-full">
          <span className="w-2 h-2 rounded-full bg-white animate-ping shrink-0" />
          <span className="font-bold uppercase tracking-wide text-[10.5px] sm:text-xs">
            SEO Agency &amp; Web Development Jaipur
          </span>
          <span className="text-white/40 hidden sm:inline">|</span>
          <span className="text-white/90 text-[10.5px] sm:text-xs hidden sm:inline">
            Core Web Vitals: 99/100
          </span>
        </div>

        {/* Main Display Heading */}
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.15] drop-shadow-sm mb-4">
            SEO Agency &amp; Next.js{" "}
            <span className="bg-gradient-to-r from-[#fef08a] via-[#bae6fd] to-[#ffffff] bg-clip-text text-transparent">
              Web Development in Jaipur.
            </span>
          </h1>

          <p className="text-[13px] sm:text-[15px] text-blue-50 max-w-2xl leading-relaxed font-normal mb-6 drop-shadow-sm">
            Balaji Prime Media scales organic traffic for Jaipur, USA, UK &amp; global brands through Technical &amp; Semantic SEO, White-Hat Digital PR, Guest Posting DR 50–90+, E-Commerce &amp; Programmatic SEO, and sub-second Next.js web architecture.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 mb-8">
            <Link
              href="#audit-tool"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-xs sm:text-sm tracking-wide transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5 cursor-pointer w-full sm:w-auto"
            >
              <Zap className="w-4 h-4 text-sky-400" />
              <span>RUN 3D AUDIT MATRIX</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border border-white/40 font-semibold text-xs sm:text-sm transition-all hover:-translate-y-0.5 cursor-pointer shadow-sm w-full sm:w-auto"
            >
              <span>EXPLORE SERVICES</span>
            </Link>
          </div>

          {/* Technical Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl pt-5 border-t border-white/20 text-white font-mono text-xs">
            <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/15">
              <div className="text-[10px] text-blue-100 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                <Cpu className="w-3 h-3 text-white" />
                <span>SPEED SCORE</span>
              </div>
              <div className="text-base sm:text-lg font-extrabold text-white">99/100 CWV</div>
              <div className="text-[10px] text-blue-200 mt-0.5">&lt;0.8s LCP Engine</div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/15">
              <div className="text-[10px] text-blue-100 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                <BarChart3 className="w-3 h-3 text-white" />
                <span>AVG GROWTH</span>
              </div>
              <div className="text-base sm:text-lg font-extrabold text-white">+340%</div>
              <div className="text-[10px] text-blue-200 mt-0.5">Organic Search Pipeline</div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/15">
              <div className="text-[10px] text-blue-100 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                <ShieldCheck className="w-3 h-3 text-white" />
                <span>RETENTION</span>
              </div>
              <div className="text-base sm:text-lg font-extrabold text-white">99.4%</div>
              <div className="text-[10px] text-blue-200 mt-0.5">Verified Contract SLA</div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/15">
              <div className="text-[10px] text-blue-100 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                <Terminal className="w-3 h-3 text-white" />
                <span>ARCHITECTURE</span>
              </div>
              <div className="text-base sm:text-lg font-extrabold text-white">HEADLESS</div>
              <div className="text-[10px] text-blue-200 mt-0.5">Next.js 16 + React 19</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Technical Crosshair Elements */}
      <div className="absolute top-6 left-6 font-mono text-[10px] text-white/40 pointer-events-none hidden md:block">
        + [LOC: 26.9124° N, 75.7873° E]
      </div>
      <div className="absolute top-6 right-6 font-mono text-[10px] text-white/40 pointer-events-none hidden md:block">
        [SYS_LATENCY: 14MS] +
      </div>
      <div className="absolute bottom-6 left-6 font-mono text-[10px] text-white/40 pointer-events-none hidden md:block">
        + [SECURITY: ISO-27001 SECURED]
      </div>
      <div className="absolute bottom-6 right-6 font-mono text-[10px] text-white/40 pointer-events-none hidden md:block">
        [ALGORITHM: GOOGLE CORE NOV 2026] +
      </div>
    </section>
  );
}
