"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { Box, Eye, Layers, Play, RotateCw } from "lucide-react";

type ViewMode = "wireframe" | "structural" | "massing";

export default function ThreePavilion() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("structural");
  const [autoRotate, setAutoRotate] = useState(true);
  const [cinematicActive, setCinematicActive] = useState(false);
  const [modelSource, setModelSource] = useState<"glb" | "procedural">(
    "procedural"
  );

  const modeRef = useRef<ViewMode>(mode);
  const autoRotateRef = useRef<boolean>(autoRotate);
  const cinematicTriggerRef = useRef<(() => void) | null>(null);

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
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 200);
    camera.position.set(12.5, 6.8, 13.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minDistance = 5;
    controls.maxDistance = 30;
    controls.target.set(0, 1.2, 0);
    controls.update();

    const pavilion = new THREE.Group();
    scene.add(pavilion);

    // Architectural Daylight + Warm Interior Bounce
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5eb, 1.8);
    keyLight.position.set(12, 18, 10);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff4d00, 0.55);
    rimLight.position.set(-10, 6, -8);
    scene.add(rimLight);

    const gridHelper = new THREE.GridHelper(20, 20, 0xff4d00, 0xd8d5ce);
    gridHelper.position.y = -0.02;
    scene.add(gridHelper);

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
      opacity: 0.18,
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
      mat: THREE.Material,
      edgeMat: THREE.LineBasicMaterial
    ) => {
      const geom = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      pavilion.add(mesh);

      const edges = new THREE.EdgesGeometry(geom);
      const line = new THREE.LineSegments(edges, edgeMat);
      line.position.set(x, y, z);
      pavilion.add(line);
      return mesh;
    };

    const buildProceduralFallback = () => {
      addVolume(9.4, 0.24, 6.2, 0, 0.12, 0, darkMat, edgeInkMat);
      addVolume(5.4, 2.2, 4.2, -1.2, 1.34, -0.4, solidMat, edgeInkMat);
      addVolume(2.6, 2.2, 3.8, 2.6, 1.34, 0.5, darkMat, edgeOrangeMat);
      addVolume(3.2, 2.1, 3.4, 0.2, 1.29, 0.4, glassMat, edgeOrangeMat);
      addVolume(8.2, 0.22, 4.8, 0.8, 2.75, 0.2, darkMat, edgeOrangeMat);
      addVolume(5.6, 1.8, 3.8, 1.4, 3.76, -0.2, solidMat, edgeInkMat);
      addVolume(3.6, 1.7, 3.2, 2.2, 3.71, 0.1, glassMat, edgeOrangeMat);
      addVolume(6.4, 0.2, 4.4, 1.6, 4.76, -0.1, darkMat, edgeOrangeMat);
      addVolume(2.4, 0.08, 1.8, -2.5, 0.26, 2.1, glassMat, edgeOrangeMat);
    };

    // Attempt to load external GLB architectural model (/models/modern-house.glb);
    // gracefully fall back to procedural pavilion when not present.
    const loader = new GLTFLoader();
    let isDisposed = false;

    loader.load(
      "/models/modern-house.glb",
      (gltf) => {
        if (isDisposed) return;
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 9.5 / maxDim;

        model.scale.setScalar(scale);
        model.position.set(
          -center.x * scale,
          -box.min.y * scale,
          -center.z * scale
        );
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        pavilion.add(model);
        setModelSource("glb");
      },
      undefined,
      () => {
        if (isDisposed) return;
        buildProceduralFallback();
        setModelSource("procedural");
      }
    );

    // Cinematic Approach -> Reveal -> Orbit Camera Path
    let tourProgress = -1;
    cinematicTriggerRef.current = () => {
      tourProgress = 0;
      setCinematicActive(true);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      if (tourProgress >= 0 && tourProgress < 1 && !prefersReduced) {
        tourProgress += 0.0045;
        const t = tourProgress;
        // Phase 1 (Opening -> Approach) then Phase 2 (Reveal Sweep)
        const angle = t * Math.PI * 1.35 + 0.65;
        const radius = 17 - t * 6.5;
        const heightOffset = 7.5 - Math.sin(t * Math.PI) * 3.0;
        camera.position.set(
          Math.cos(angle) * radius,
          heightOffset,
          Math.sin(angle) * radius
        );
        controls.target.set(0, 1.4, 0);
        if (tourProgress >= 1) {
          tourProgress = -1;
          setCinematicActive(false);
        }
      } else {
        controls.autoRotate = autoRotateRef.current && !prefersReduced;
        controls.autoRotateSpeed = 0.9;
      }

      controls.update();

      if (modelSource === "procedural") {
        const activeMode = modeRef.current;
        if (activeMode === "wireframe") {
          solidMat.opacity = 0.06;
          darkMat.opacity = 0.08;
          glassMat.opacity = 0.06;
          edgeOrangeMat.opacity = 1;
          edgeInkMat.opacity = 0.85;
        } else if (activeMode === "structural") {
          solidMat.opacity = 0.68;
          darkMat.opacity = 0.74;
          glassMat.opacity = 0.22;
          edgeOrangeMat.opacity = 0.9;
          edgeInkMat.opacity = 0.55;
        } else {
          solidMat.opacity = 0.98;
          darkMat.opacity = 0.96;
          glassMat.opacity = 0.3;
          edgeOrangeMat.opacity = 0.3;
          edgeInkMat.opacity = 0.22;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelSource]);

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
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-[2px] w-6 bg-[#FF4D00]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#66645E]">
                Interactive 3D Architecture · GLB / WebGL
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              360° Spatial Massing
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-2">
            <button
              type="button"
              onClick={() => cinematicTriggerRef.current?.()}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] border transition-all ${
                cinematicActive
                  ? "bg-[#FF4D00] border-[#FF4D00] text-white"
                  : "bg-[#0A0A0A] border-[#0A0A0A] text-white hover:bg-[#FF4D00] hover:border-[#FF4D00]"
              }`}
            >
              <Play className="h-3.5 w-3.5" />
              Cinematic Tour
            </button>

            {modelSource === "procedural" &&
              modes.map((m) => {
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
              360° Orbit
            </button>
          </div>
        </div>

        {/* Light Architectural 3D Viewport */}
        <div className="scroll-curtain relative rounded-[20px] md:rounded-[26px] border border-black/10 bg-[#F6F5F1] bg-ruled-grid-light overflow-hidden">
          <div
            ref={mountRef}
            className="h-[420px] sm:h-[520px] w-full cursor-grab active:cursor-grabbing"
          />

          <div className="pointer-events-none absolute top-5 left-5 flex flex-col gap-0.5">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FF4D00] font-medium">
              {modelSource === "glb"
                ? "GLB MODEL LOADED · /models/modern-house.glb"
                : "REAL-TIME 3D MASSING · GLB READY"}
            </span>
            <span className="font-mono-tech text-xs text-[#66645E]">
              Drag to orbit 360° · Scroll to zoom · Click Cinematic Tour
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
