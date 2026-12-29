"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  Hand,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

const MODEL_PATH = "/models/residence-study.glb";
const MODEL_SIZE_FALLBACK_BYTES = 6740000;
const FULL_ROTATION_SECONDS = 38;

type ViewPreset = "iso" | "front" | "side" | "aerial";

export default function ThreePavilion() {
  const sectionRef = useRef<HTMLElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [autoRotate, setAutoRotate] = useState(true);
  const [activePreset, setActivePreset] = useState<ViewPreset>("iso");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [touchOrbitEnabled, setTouchOrbitEnabled] = useState(false);
  const [scrollZoomHint, setScrollZoomHint] = useState(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const autoRotateRef = useRef<boolean>(autoRotate);
  const isVisibleRef = useRef<boolean>(true);
  const controlsRef = useRef<OrbitControls | null>(null);
  const domElementRef = useRef<HTMLCanvasElement | null>(null);
  const actionsRef = useRef<{
    zoomIn: () => void;
    zoomOut: () => void;
    setPreset: (preset: ViewPreset) => void;
    reset: () => void;
  } | null>(null);
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  // Keep mobile vertical page scrolling completely free until user taps "Tap to Orbit"
  useEffect(() => {
    const controls = controlsRef.current;
    const dom = domElementRef.current;
    if (!controls || !dom) return;

    const isTouchMobile = window.innerWidth < 768;
    if (isTouchMobile) {
      controls.enabled = touchOrbitEnabled;
      dom.style.touchAction = touchOrbitEnabled ? "none" : "pan-y";
    } else {
      controls.enabled = true;
      dom.style.touchAction = "pan-y";
    }
  }, [touchOrbitEnabled, isLoaded]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    const el = sectionRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen is blocked by browser
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || (isMobile ? 520 : 680);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeceae4);

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 40 : 32,
      width / height,
      0.1,
      500
    );

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2)
    );
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.88;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Neutral PBR environment for realistic architectural reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.06);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    // Balanced low-glare studio lighting
    const hemiLight = new THREE.HemisphereLight(0xfaf6f0, 0xc8c3b8, 0.42);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff2e0, 1.4);
    keyLight.position.set(16, 22, 14);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 80;
    const d = 14;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdce5f0, 0.36);
    fillLight.position.set(-14, 9, -12);
    scene.add(fillLight);

    const warmBounce = new THREE.PointLight(0xff8c42, 0.55, 18, 2);
    warmBounce.position.set(2.5, 2.2, 2.5);
    scene.add(warmBounce);

    // Soft ground shadow receiver (full-bleed floor blend)
    const shadowPlaneGeo = new THREE.PlaneGeometry(120, 120);
    const shadowPlaneMat = new THREE.ShadowMaterial({
      color: 0x0a0a0a,
      opacity: 0.16,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.005;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    // Keep normal mouse-wheel scrolling free so users can glide past the full-bleed section!
    controls.enableZoom = false;
    controls.minPolarAngle = 0.18;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    // Override OrbitControls' default inline `touch-action: none` so users can scroll over the 3D render
    controls.enabled = !isMobile;
    renderer.domElement.style.touchAction = "pan-y";
    controlsRef.current = controls;
    domElementRef.current = renderer.domElement;

    const modelPivot = new THREE.Group();
    scene.add(modelPivot);

    // Camera transition state
    let camLerpActive = false;
    const desiredCamPos = new THREE.Vector3();
    const desiredTarget = new THREE.Vector3();

    let modelCenterY = 1.1;
    let baseDist = 11.5;

    const computePresetPose = (preset: ViewPreset) => {
      const target = new THREE.Vector3(0, modelCenterY, 0);
      let pos: THREE.Vector3;

      if (preset === "front") {
        pos = new THREE.Vector3(0, modelCenterY + baseDist * 0.16, baseDist * 0.92);
      } else if (preset === "side") {
        pos = new THREE.Vector3(baseDist * 0.94, modelCenterY + baseDist * 0.18, 0);
      } else if (preset === "aerial") {
        pos = new THREE.Vector3(baseDist * 0.58, baseDist * 0.85, baseDist * 0.58);
      } else {
        // Close, prominent 3/4 view framing the actual house (ignoring outer 50m plot margin)
        pos = new THREE.Vector3(
          baseDist * 0.64,
          modelCenterY + baseDist * 0.30,
          baseDist * 0.64
        );
      }
      return { pos, target };
    };

    const startTransition = (pos: THREE.Vector3, target: THREE.Vector3) => {
      desiredCamPos.copy(pos);
      desiredTarget.copy(target);
      camLerpActive = true;
    };

    const frameModel = (root: THREE.Object3D) => {
      const box = new THREE.Box3().setFromObject(root);
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;

      const targetScale = (window.innerWidth < 768 ? 9.5 : 12.2) / maxDim;
      root.scale.setScalar(targetScale);

      const scaledBox = new THREE.Box3().setFromObject(root);
      const scaledSize = scaledBox.getSize(new THREE.Vector3());
      const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
      root.position.set(
        -scaledCenter.x,
        -scaledBox.min.y,
        -scaledCenter.z
      );

      modelCenterY = scaledSize.y * 0.45;
      const horizSpan = Math.max(scaledSize.x, scaledSize.z);
      // Because the Archicad GLB includes a ~50m site/plot around the ~25m house,
      // frame tighter so the actual building fills the viewport dramatically.
      baseDist = Math.max(
        horizSpan * (window.innerWidth < 768 ? 0.92 : 0.68),
        scaledSize.y * 2.0
      );

      const { pos, target } = computePresetPose("iso");
      camera.position.copy(pos);
      controls.target.copy(target);
      controls.minDistance = baseDist * 0.28;
      controls.maxDistance = baseDist * 2.8;
      controls.update();
    };

    const zoomByFactor = (factor: number) => {
      const offset = camera.position.clone().sub(controls.target);
      const nextLen = THREE.MathUtils.clamp(
        offset.length() * factor,
        controls.minDistance,
        controls.maxDistance
      );
      offset.setLength(nextLen);
      startTransition(controls.target.clone().add(offset), controls.target.clone());
    };

    actionsRef.current = {
      zoomIn: () => zoomByFactor(0.76),
      zoomOut: () => zoomByFactor(1.32),
      setPreset: (preset: ViewPreset) => {
        setActivePreset(preset);
        if (preset !== "iso") {
          setAutoRotate(false);
          modelPivot.rotation.y = 0;
        }
        const { pos, target } = computePresetPose(preset);
        startTransition(pos, target);
      },
      reset: () => {
        setActivePreset("iso");
        setAutoRotate(true);
        modelPivot.rotation.y = 0;
        const { pos, target } = computePresetPose("iso");
        startTransition(pos, target);
      },
    };

    // Ctrl/Cmd + Wheel zooms smoothly; normal wheel scrolls the page effortlessly
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        zoomByFactor(e.deltaY > 0 ? 1.12 : 0.89);
      } else {
        setScrollZoomHint(true);
        if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
        hintTimerRef.current = setTimeout(() => setScrollZoomHint(false), 1800);
      }
    };
    container.addEventListener("wheel", onWheel, { passive: false });

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/");

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    let isDisposed = false;
    let loadedRoot: THREE.Object3D | null = null;

    loader.load(
      MODEL_PATH,
      (gltf) => {
        if (isDisposed) return;
        loadedRoot = gltf.scene;
        loadedRoot.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            if (mesh.material) {
              const mats = Array.isArray(mesh.material)
                ? mesh.material
                : [mesh.material];
              mats.forEach((mat) => {
                if ("envMapIntensity" in mat) {
                  (mat as THREE.MeshStandardMaterial).envMapIntensity = 0.58;
                }
              });
            }
          }
        });

        modelPivot.add(loadedRoot);
        frameModel(loadedRoot);
        setLoadProgress(100);
        setIsLoaded(true);
      },
      (xhr) => {
        if (isDisposed) return;
        const total = xhr.total > 0 ? xhr.total : MODEL_SIZE_FALLBACK_BYTES;
        setLoadProgress(
          Math.min(99, Math.max(5, Math.round((xhr.loaded / total) * 100)))
        );
      },
      (err) => {
        if (isDisposed) return;
        console.error("GLTFLoader error:", err);
        setLoadError("Unable to load 3D architectural model.");
      }
    );

    // Pause rendering when scrolled offscreen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
        });
      },
      { threshold: 0.02 }
    );
    observer.observe(section);

    const onResize = () => {
      if (!container) return;
      const mobile = window.innerWidth < 768;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || (mobile ? 520 : 680);
      camera.fov = mobile ? 40 : 32;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
      renderer.setSize(w, h);
      if (mobile) {
        controls.enabled = false;
        renderer.domElement.style.touchAction = "pan-y";
      } else {
        controls.enabled = true;
        renderer.domElement.style.touchAction = "pan-y";
      }
    };
    window.addEventListener("resize", onResize);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lastTime = performance.now();
    const angularSpeed = (Math.PI * 2) / FULL_ROTATION_SECONDS;
    let rafId = 0;
    let isInteracting = false;

    const onStartInteract = () => {
      isInteracting = true;
      camLerpActive = false;
    };
    const onEndInteract = () => {
      isInteracting = false;
    };
    controls.addEventListener("start", onStartInteract);
    controls.addEventListener("end", onEndInteract);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!isVisibleRef.current) return;

      if (camLerpActive) {
        camera.position.lerp(desiredCamPos, 0.1);
        controls.target.lerp(desiredTarget, 0.1);
        if (camera.position.distanceTo(desiredCamPos) < 0.04) {
          camLerpActive = false;
        }
      }

      if (
        loadedRoot &&
        autoRotateRef.current &&
        !isInteracting &&
        !camLerpActive &&
        !prefersReduced
      ) {
        modelPivot.rotation.y += angularSpeed * delta;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
      container.removeEventListener("wheel", onWheel);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      controls.removeEventListener("start", onStartInteract);
      controls.removeEventListener("end", onEndInteract);
      controls.dispose();
      controlsRef.current = null;
      domElementRef.current = null;
      dracoLoader.dispose();

      if (loadedRoot) {
        loadedRoot.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.geometry?.dispose();
            const mats = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            mats.forEach((mat) => {
              if (!mat) return;
              Object.values(mat).forEach((val) => {
                if (val && typeof val === "object" && "isTexture" in val) {
                  (val as THREE.Texture).dispose();
                }
              });
              mat.dispose();
            });
          }
        });
      }

      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const presets: { id: ViewPreset; label: string }[] = [
    { id: "iso", label: "3/4 View" },
    { id: "front", label: "Front" },
    { id: "side", label: "Side" },
    { id: "aerial", label: "Aerial" },
  ];

  return (
    <section
      ref={sectionRef}
      id="massing"
      className="relative w-full overflow-hidden bg-[#ECEAE4] text-[#0A0A0A] border-y border-black/10"
      aria-label="Interactive 360-degree 3D Residence Study"
    >
      {/* Full Edge-to-Edge 3D Canvas */}
      <div
        ref={mountRef}
        className={`w-full cursor-grab active:cursor-grabbing ${
          isFullscreen
            ? "h-screen"
            : "h-[68vh] min-h-[500px] sm:h-[78vh] sm:min-h-[620px] max-h-[880px]"
        } ${touchOrbitEnabled ? "touch-none" : "touch-pan-y"}`}
      />

      {/* Top-Left Floating Editorial Header (Non-blocking) */}
      <div className="pointer-events-none absolute top-6 left-5 md:top-8 md:left-10 z-20 max-w-md">
        <div className="flex items-center gap-2.5 mb-1.5">
          <span className="h-[2px] w-6 bg-[#FF4D00]" />
          <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#52504B]">
            Interactive 3D Model
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
          360° Residence Study
        </h2>
      </div>

      {/* Top-Right Compact Utility Controls (Zoom, Fullscreen, Reset) */}
      <div className="absolute top-6 right-5 md:top-8 md:right-10 z-20 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => actionsRef.current?.zoomIn()}
          aria-label="Zoom in"
          title="Zoom in"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-md border border-black/12 text-[#0A0A0A] hover:bg-[#FF4D00] hover:border-[#FF4D00] hover:text-white transition-colors shadow-sm"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => actionsRef.current?.zoomOut()}
          aria-label="Zoom out"
          title="Zoom out"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-md border border-black/12 text-[#0A0A0A] hover:bg-[#FF4D00] hover:border-[#FF4D00] hover:text-white transition-colors shadow-sm"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => actionsRef.current?.reset()}
          aria-label="Reset camera view"
          title="Reset view"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-md border border-black/12 text-[#0A0A0A] hover:bg-[#FF4D00] hover:border-[#FF4D00] hover:text-white transition-colors shadow-sm"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
          className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-md border border-black/12 text-[#0A0A0A] hover:bg-[#FF4D00] hover:border-[#FF4D00] hover:text-white transition-colors shadow-sm"
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Bottom Floating Control Bar (View Presets, Rotation & Touch Mode) */}
      <div className="absolute bottom-5 inset-x-5 md:bottom-7 md:inset-x-10 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        {/* View Angle Presets */}
        <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md border border-black/12 p-1 shadow-sm">
          {presets.map((p) => {
            const active = activePreset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => actionsRef.current?.setPreset(p.id)}
                className={`rounded-full px-3 sm:px-3.5 py-1.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? "bg-[#0A0A0A] text-white"
                    : "text-[#0A0A0A]/75 hover:text-[#FF4D00]"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        {/* Right Actions: Rotation Toggle & Mobile Touch-Orbit Toggle */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTouchOrbitEnabled((prev) => !prev)}
            className={`sm:hidden inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono-tech text-[10px] uppercase tracking-[0.12em] border backdrop-blur-md shadow-sm transition-colors ${
              touchOrbitEnabled
                ? "bg-[#FF4D00] border-[#FF4D00] text-white"
                : "bg-white/90 border-black/12 text-[#0A0A0A]"
            }`}
          >
            <Hand className="h-3.5 w-3.5" />
            {touchOrbitEnabled ? "Orbiting" : "Tap to Orbit"}
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((r) => !r)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.12em] border backdrop-blur-md shadow-sm transition-colors ${
              autoRotate
                ? "bg-[#0A0A0A] border-[#0A0A0A] text-white hover:bg-[#FF4D00] hover:border-[#FF4D00]"
                : "bg-white/90 border-black/12 text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00]"
            }`}
          >
            {autoRotate ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                Rotate
              </>
            )}
          </button>
        </div>
      </div>

      {/* Subtle Transient Hint When Scrolling Over Canvas */}
      <div
        className={`pointer-events-none hidden sm:flex absolute left-1/2 top-6 -translate-x-1/2 z-20 items-center gap-2 rounded-full bg-[#0A0A0A]/80 backdrop-blur-md px-4 py-1.5 text-white transition-opacity duration-300 ${
          scrollZoomHint ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em]">
          Hold Ctrl + Scroll or use + / − to zoom · Drag to orbit
        </span>
      </div>

      {/* Loading Overlay */}
      {!isLoaded && !loadError && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#ECEAE4]/92 backdrop-blur-sm px-6">
          <div className="w-52 h-[3px] rounded-full bg-black/10 overflow-hidden mb-3">
            <div
              className="h-full bg-[#FF4D00] transition-all duration-300"
              style={{ width: `${Math.max(12, loadProgress)}%` }}
            />
          </div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#0A0A0A]">
            Loading 3D Architectural Model · {loadProgress}%
          </span>
        </div>
      )}

      {/* Error State */}
      {loadError && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#ECEAE4] px-6 text-center">
          <p className="font-display text-lg font-semibold text-[#0A0A0A]">
            {loadError}
          </p>
          <p className="mt-1 text-xs text-[#66645E]">
            Please verify {MODEL_PATH} is available.
          </p>
        </div>
      )}
    </section>
  );
}
