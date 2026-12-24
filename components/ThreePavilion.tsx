"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Pause, Play, RotateCcw } from "lucide-react";

const MODEL_PATH = "/images/mid-century-modern-house.glb";
const FULL_ROTATION_SECONDS = 36;

export default function ThreePavilion() {
  const sectionRef = useRef<HTMLElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [autoRotate, setAutoRotate] = useState(true);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const autoRotateRef = useRef<boolean>(autoRotate);
  const isVisibleRef = useRef<boolean>(true);
  const resetViewRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || 800;
    const height = container.clientHeight || (isMobile ? 380 : 540);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeceae4);

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 42 : 34,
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
    renderer.toneMappingExposure = 0.84;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Subtle neutral PBR environment for realistic architectural reflections without over-brightening
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.06);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    // Balanced, low-glare architectural studio lighting
    const hemiLight = new THREE.HemisphereLight(0xfaf6f0, 0xc8c3b8, 0.36);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1de, 1.3);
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

    const fillLight = new THREE.DirectionalLight(0xdce5f0, 0.32);
    fillLight.position.set(-14, 9, -12);
    scene.add(fillLight);

    // Subtle warm interior-bounce accent light
    const warmBounce = new THREE.PointLight(0xff8c42, 0.55, 18, 2);
    warmBounce.position.set(2.5, 2.2, 2.5);
    scene.add(warmBounce);

    // Architectural matte plinth + ground shadow receiver
    const plinthGeo = new THREE.CylinderGeometry(7.2, 7.4, 0.14, 64);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0xe3e0d8,
      roughness: 0.94,
      metalness: 0.02,
    });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.y = -0.08;
    plinthMesh.receiveShadow = true;
    scene.add(plinthMesh);

    const shadowPlaneGeo = new THREE.PlaneGeometry(80, 80);
    const shadowPlaneMat = new THREE.ShadowMaterial({
      color: 0x0a0a0a,
      opacity: 0.18,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.005;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;

    const modelPivot = new THREE.Group();
    scene.add(modelPivot);

    let defaultCamPos = new THREE.Vector3(14, 7, 14);
    let defaultTarget = new THREE.Vector3(0, 1.2, 0);

    const frameModel = (root: THREE.Object3D) => {
      const box = new THREE.Box3().setFromObject(root);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;

      const targetScale = (window.innerWidth < 768 ? 8.2 : 10.2) / maxDim;
      root.scale.setScalar(targetScale);

      // Recompute bounds after scaling so base sits cleanly at y = 0 and centered on X/Z
      const scaledBox = new THREE.Box3().setFromObject(root);
      const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
      root.position.set(
        -scaledCenter.x,
        -scaledBox.min.y,
        -scaledCenter.z
      );

      const finalBox = new THREE.Box3().setFromObject(root);
      const sphere = finalBox.getBoundingSphere(new THREE.Sphere());
      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      const fitDist =
        (sphere.radius / Math.sin(fovRad / 2)) *
        (window.innerWidth < 768 ? 1.22 : 1.15);

      defaultTarget = new THREE.Vector3(0, sphere.center.y, 0);
      defaultCamPos = new THREE.Vector3(
        fitDist * 0.72,
        sphere.center.y + fitDist * 0.34,
        fitDist * 0.72
      );

      camera.position.copy(defaultCamPos);
      controls.target.copy(defaultTarget);
      controls.minDistance = sphere.radius * 1.15;
      controls.maxDistance = sphere.radius * 3.2;
      controls.update();
    };

    resetViewRef.current = () => {
      camera.position.copy(defaultCamPos);
      controls.target.copy(defaultTarget);
      modelPivot.rotation.y = 0;
      controls.update();
    };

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
                  (mat as THREE.MeshStandardMaterial).envMapIntensity = 0.55;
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
        const total = xhr.total > 0 ? xhr.total : 1819564;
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
      { threshold: 0.05 }
    );
    observer.observe(section);

    const onResize = () => {
      if (!container) return;
      const mobile = window.innerWidth < 768;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || (mobile ? 380 : 540);
      camera.fov = mobile ? 42 : 34;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
      renderer.setSize(w, h);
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

      if (
        loadedRoot &&
        autoRotateRef.current &&
        !isInteracting &&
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
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      controls.removeEventListener("start", onStartInteract);
      controls.removeEventListener("end", onEndInteract);
      controls.dispose();
      dracoLoader.dispose();

      // Dispose loaded GLB geometries, materials & textures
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

      plinthGeo.dispose();
      plinthMat.dispose();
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

  return (
    <section
      ref={sectionRef}
      id="massing"
      className="py-20 md:py-28 px-5 md:px-10 bg-white text-[#0A0A0A] border-t border-black/8"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-[2px] w-6 bg-[#FF4D00]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#66645E]">
                Interactive 3D Architectural Model
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              360° Residence Study
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setAutoRotate((r) => !r)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] border transition-all ${
                autoRotate
                  ? "bg-[#0A0A0A] border-[#0A0A0A] text-white hover:bg-[#FF4D00] hover:border-[#FF4D00]"
                  : "bg-[#F6F5F1] border-black/15 text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00]"
              }`}
            >
              {autoRotate ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause Rotation
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Resume Rotation
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => resetViewRef.current?.()}
              aria-label="Reset camera angle"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] border border-black/12 bg-[#F6F5F1] text-[#0A0A0A]/80 hover:border-[#FF4D00] hover:text-[#FF4D00] transition-all"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Angle
            </button>
          </div>
        </div>

        {/* Clean Neutral Architectural 3D Viewport */}
        <div className="relative rounded-[20px] md:rounded-[26px] border border-black/10 bg-[#F6F5F1] overflow-hidden">
          <div
            ref={mountRef}
            className="h-[380px] sm:h-[520px] lg:h-[580px] w-full cursor-grab active:cursor-grabbing"
          />

          {/* Polished Loading Overlay */}
          {!isLoaded && !loadError && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#F6F5F1]/90 backdrop-blur-sm px-6">
              <div className="w-48 h-[3px] rounded-full bg-black/10 overflow-hidden mb-3">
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

          {/* Graceful Error State */}
          {loadError && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#F6F5F1] px-6 text-center">
              <p className="font-display text-lg font-semibold text-[#0A0A0A]">
                {loadError}
              </p>
              <p className="mt-1 text-xs text-[#66645E]">
                Please verify {MODEL_PATH} is available.
              </p>
            </div>
          )}

          <div className="pointer-events-none absolute top-5 left-5 flex flex-col gap-0.5">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FF4D00] font-medium">
              REAL-TIME 3D GLB ASSET
            </span>
            <span className="font-mono-tech text-xs text-[#66645E]">
              Drag to orbit 360° · Pinch or scroll to inspect
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
