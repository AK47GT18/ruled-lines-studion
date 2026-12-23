"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Box, Eye, Layers, RotateCw } from "lucide-react";

type ViewMode = "wireframe" | "structural" | "massing";

export default function ThreePavilion() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("structural");
  const [autoRotate, setAutoRotate] = useState(true);
  const modeRef = useRef<ViewMode>(mode);
  const autoRotateRef = useRef<boolean>(autoRotate);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(11.5, 6.8, 12.5);
    camera.lookAt(0, 1.0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const pavilion = new THREE.Group();
    scene.add(pavilion);

    // Bright Studio Architectural Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5eb, 1.6);
    keyLight.position.set(10, 16, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff4d00, 0.55);
    rimLight.position.set(-10, 6, -8);
    scene.add(rimLight);

    // Subtle Architectural Grid on White/Alabaster
    const gridHelper = new THREE.GridHelper(18, 18, 0xff4d00, 0xd8d5ce);
    gridHelper.position.y = -0.02;
    pavilion.add(gridHelper);

    const solidMat = new THREE.MeshStandardMaterial({
      color: 0xfaf9f6,
      roughness: 0.45,
      metalness: 0.08,
      transparent: true,
      opacity: 0.92,
    });

    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x161618,
      roughness: 0.5,
      metalness: 0.25,
      transparent: true,
      opacity: 0.92,
    });

    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xff4d00,
      roughness: 0.15,
      metalness: 0.1,
      transparent: true,
      opacity: 0.16,
    });

    const edgeOrangeMat = new THREE.LineBasicMaterial({
      color: 0xff4d00,
      transparent: true,
      opacity: 0.9,
    });

    const edgeInkMat = new THREE.LineBasicMaterial({
      color: 0x0a0a0a,
      transparent: true,
      opacity: 0.65,
    });

    const addVolume = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      variant: "light" | "dark" | "glass",
      accentEdge = false
    ) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mat =
        variant === "glass" ? glassMat : variant === "dark" ? darkMat : solidMat;
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      pavilion.add(mesh);

      const edgesGeo = new THREE.EdgesGeometry(geo);
      const line = new THREE.LineSegments(
        edgesGeo,
        accentEdge ? edgeOrangeMat : edgeInkMat
      );
      line.position.copy(mesh.position);
      pavilion.add(line);
    };

    // Base Plinth
    addVolume(10.4, 0.32, 7.2, 0, 0.16, 0, "light", false);
    // West Monolith Wing
    addVolume(4.2, 2.1, 5.4, -2.6, 1.38, -0.3, "dark", true);
    // Glazed Living Pavilion
    addVolume(4.8, 2.0, 4.4, 2.0, 1.32, 0.2, "glass", true);
    // Cantilevered Upper Volume
    addVolume(8.6, 1.9, 3.6, 0.8, 3.35, -0.6, "light", true);
    // Upper Roof Overhang
    addVolume(9.4, 0.22, 4.2, 0.9, 4.42, -0.6, "dark", false);
    // Courtyard Reflecting Pool
    addVolume(4.4, 0.08, 2.4, 2.2, 0.36, 2.2, "glass", false);

    // Steel Columns
    const colPositions: [number, number][] = [
      [-4.4, 2.0],
      [-0.6, 2.0],
      [4.2, 2.0],
      [4.2, -2.0],
    ];
    colPositions.forEach(([cx, cz]) => {
      addVolume(0.16, 2.1, 0.16, cx, 1.38, cz, "dark", true);
    });

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.48;
    let targetRotX = 0.06;
    let currentRotY = -0.48;
    let currentRotX = 0.06;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY += dx * 0.008;
      targetRotX = Math.max(-0.35, Math.min(0.45, targetRotX + dy * 0.005));
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);

      if (autoRotateRef.current && !isDragging && !prefersReduced) {
        targetRotY += 0.0022;
      }

      currentRotY += (targetRotY - currentRotY) * 0.08;
      currentRotX += (targetRotX - currentRotX) * 0.08;
      pavilion.rotation.y = currentRotY;
      pavilion.rotation.x = currentRotX;

      const activeMode = modeRef.current;
      if (activeMode === "wireframe") {
        solidMat.opacity = 0.06;
        darkMat.opacity = 0.08;
        glassMat.opacity = 0.06;
        edgeOrangeMat.opacity = 1;
        edgeInkMat.opacity = 0.85;
      } else if (activeMode === "structural") {
        solidMat.opacity = 0.65;
        darkMat.opacity = 0.72;
        glassMat.opacity = 0.2;
        edgeOrangeMat.opacity = 0.9;
        edgeInkMat.opacity = 0.55;
      } else {
        solidMat.opacity = 0.98;
        darkMat.opacity = 0.96;
        glassMat.opacity = 0.3;
        edgeOrangeMat.opacity = 0.3;
        edgeInkMat.opacity = 0.22;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  const modes: { id: ViewMode; label: string; icon: typeof Box }[] = [
    { id: "wireframe", label: "Wireframe CAD", icon: Box },
    { id: "structural", label: "Structural", icon: Layers },
    { id: "massing", label: "Massing", icon: Eye },
  ];

  return (
    <section
      id="massing"
      className="scroll-blur-section py-20 md:py-28 px-5 md:px-10 bg-white text-[#0A0A0A] border-t border-black/8"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-[2px] w-6 bg-[#FF4D00]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#66645E]">
                Interactive 3D Massing
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              Cantilever Pavilion №09
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-2">
            {modes.map((m) => {
              const Icon = m.icon;
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] border transition-all ${
                    active
                      ? "bg-[#0A0A0A] border-[#0A0A0A] text-white"
                      : "bg-[#F6F5F1] border-black/10 text-[#0A0A0A]/75 hover:border-[#FF4D00] hover:text-[#FF4D00]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {m.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setAutoRotate((r) => !r)}
              aria-label="Toggle auto rotation"
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] border transition-all ${
                autoRotate
                  ? "border-[#FF4D00] text-[#FF4D00] bg-white"
                  : "border-black/12 text-[#66645E] bg-[#F6F5F1]"
              }`}
            >
              <RotateCw className="h-3.5 w-3.5" />
              Orbit
            </button>
          </div>
        </div>

        {/* Light Architectural 3D Viewport */}
        <div className="scroll-curtain relative rounded-[20px] md:rounded-[26px] border border-black/10 bg-[#F6F5F1] bg-ruled-grid-light overflow-hidden">
          <div
            ref={mountRef}
            className="h-[400px] sm:h-[500px] w-full cursor-grab active:cursor-grabbing"
          />

          <div className="pointer-events-none absolute top-5 left-5 flex flex-col gap-0.5">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FF4D00] font-medium">
              REAL-TIME BIM MASSING
            </span>
            <span className="font-mono-tech text-xs text-[#66645E]">
              Drag to orbit · Switch CAD / Structural / Massing layers
            </span>
          </div>

          <div className="pointer-events-none absolute bottom-5 right-5 hidden sm:flex items-center gap-6 rounded-xl border border-black/10 bg-white/92 backdrop-blur-md px-5 py-3 shadow-sm">
            <div>
              <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#66645E]">
                CANTILEVER
              </div>
              <div className="font-mono-tech text-sm font-medium text-[#0A0A0A]">
                6.40 m
              </div>
            </div>
            <div className="h-6 w-[1px] bg-black/10" />
            <div>
              <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#66645E]">
                ELEVATION
              </div>
              <div className="font-mono-tech text-sm font-medium text-[#FF4D00]">
                +4.42 m
              </div>
            </div>
            <div className="h-6 w-[1px] bg-black/10" />
            <div>
              <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#66645E]">
                GRID
              </div>
              <div className="font-mono-tech text-sm font-medium text-[#0A0A0A]">
                1.20 m
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
