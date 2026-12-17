import React, { useRef, useEffect, useState } from "react";
import * as THREE from "three";

interface ThreePortraitHeroProps {
  imageSrc?: string;
  depthSrc?: string;
}

// Generate an ultra-luxury obsidian-gold executive backplate texture for 180° view
function createExecutiveBackTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1400;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // 1. Deep obsidian marble brushed gradient
  const grad = ctx.createLinearGradient(0, 0, 1024, 1400);
  grad.addColorStop(0, "#080709");
  grad.addColorStop(0.3, "#121118");
  grad.addColorStop(0.7, "#16151f");
  grad.addColorStop(1, "#080709");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1400);

  // 2. Subtle geometric matrix grid
  ctx.strokeStyle = "rgba(245, 158, 11, 0.05)";
  ctx.lineWidth = 1;
  const gridSize = 40;
  for (let x = 0; x < 1024; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1400);
    ctx.stroke();
  }
  for (let y = 0; y < 1400; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // 3. Champagne gold hairline borders
  ctx.strokeStyle = "rgba(245, 158, 11, 0.65)";
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, 1024 - 72, 1400 - 72);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(52, 52, 1024 - 104, 1400 - 104);

  // Corner brackets
  const cornerLen = 30;
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 4;
  // Top-left
  ctx.beginPath(); ctx.moveTo(36, 36 + cornerLen); ctx.lineTo(36, 36); ctx.lineTo(36 + cornerLen, 36); ctx.stroke();
  // Top-right
  ctx.beginPath(); ctx.moveTo(1024 - 36 - cornerLen, 36); ctx.lineTo(1024 - 36, 36); ctx.lineTo(1024 - 36, 36 + cornerLen); ctx.stroke();
  // Bottom-left
  ctx.beginPath(); ctx.moveTo(36, 1400 - 36 - cornerLen); ctx.lineTo(36, 1400 - 36); ctx.lineTo(36 + cornerLen, 1400 - 36); ctx.stroke();
  // Bottom-right
  ctx.beginPath(); ctx.moveTo(1024 - 36 - cornerLen, 1400 - 36); ctx.lineTo(1024 - 36, 1400 - 36); ctx.lineTo(1024 - 36, 1400 - 36 - cornerLen); ctx.stroke();

  // 4. Center Gold Monogram Seal
  const cx = 512;
  const cy = 420;
  const radius = 130;

  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(245, 158, 11, 0.08)";
  ctx.fill();
  ctx.strokeStyle = "rgba(245, 158, 11, 0.8)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, radius - 12, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Monogram Typography
  ctx.fillStyle = "#fbbf24";
  ctx.font = "bold 96px 'Space Grotesk', system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("MA", cx, cy - 8);

  ctx.fillStyle = "rgba(245, 158, 11, 0.85)";
  ctx.font = "bold 18px monospace";
  ctx.letterSpacing = "6px";
  ctx.fillText("EXECUTIVE SEAL", cx, cy + 80);

  // 5. Main Title & Identity
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 48px 'Space Grotesk', system-ui, sans-serif";
  ctx.fillText("MOHAMMED AFNAN", cx, 660);

  ctx.fillStyle = "#f59e0b";
  ctx.font = "bold 22px monospace";
  ctx.fillText("FULL STACK DEVELOPER • DEVOPS ENGINEER", cx, 720);

  ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
  ctx.font = "19px system-ui, sans-serif";
  ctx.fillText("AI Specialist & Cloud Infrastructure Architect", cx, 765);

  // Divider Line with Diamond
  ctx.strokeStyle = "rgba(245, 158, 11, 0.4)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 240, 820);
  ctx.lineTo(cx + 240, 820);
  ctx.stroke();

  // 6. Badges Grid on Plate
  const drawBadge = (x: number, y: number, w: number, h: number, title: string, value: string) => {
    ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "rgba(245, 158, 11, 0.25)";
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);

    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.font = "14px monospace";
    ctx.textAlign = "center";
    ctx.fillText(title, x + w / 2, y + 30);

    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 22px 'Space Grotesk', system-ui";
    ctx.fillText(value, x + w / 2, y + 66);
  };

  drawBadge(cx - 360, 870, 220, 95, "ACADEMIC HONORS", "7.85 CGPA");
  drawBadge(cx - 110, 870, 220, 95, "DEGREE PROGRAM", "B.E. CSD (VTU)");
  drawBadge(cx + 140, 870, 220, 95, "DEVOPS STACK", "CI/CD & DOCKER");

  drawBadge(cx - 360, 990, 220, 95, "CODE BASE", "MERN + FASTAPI");
  drawBadge(cx - 110, 990, 220, 95, "CLOUD PLATFORMS", "AWS & VERCEL");
  drawBadge(cx + 140, 990, 220, 95, "AI & VISION", "PYTORCH / OPENCV");

  // 7. Security Hash & Microprint
  ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
  ctx.font = "14px monospace";
  ctx.fillText("AUTHENTICATED 3D DEPTH DISPLACEMENT ASSET", cx, 1180);
  ctx.fillStyle = "rgba(245, 158, 11, 0.7)";
  ctx.font = "bold 13px monospace";
  ctx.fillText("HASH: 0x785_AFNAN_DEVOPS_PROD_2026 // ALL RIGHTS RESERVED", cx, 1220);

  // Bottom Status Pill
  ctx.fillStyle = "#10b981";
  ctx.beginPath();
  ctx.arc(cx - 110, 1285, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "bold 16px monospace";
  ctx.fillText("SYSTEM STATUS: 100% OPERATIONAL", cx + 20, 1290);

  const texture = new THREE.CanvasTexture(canvas);
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  return texture;
}

export const ThreePortraitHero: React.FC<ThreePortraitHeroProps> = ({
  imageSrc = "/afu-cutout.png",
  depthSrc = "/afu-depth.png",
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [fallbackActive, setFallbackActive] = useState(false);

  // Drag interaction refs to communicate with 60fps loop
  const isDraggingRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const dragStartXRef = useRef(0);
  const currentAngleRef = useRef(0); // in radians
  const targetAngleRef = useRef(0); // in radians
  const displacementUniformRef = useRef<{ value: number }>({ value: 0.30 });
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseCurrentRef = useRef({ x: 0, y: 0 });
  const gyroPermissionRequestedRef = useRef(false);
  const gyroOriginRef = useRef<{ beta: number; gamma: number } | null>(null);

  // Master Three.js Scene Setup
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect WebGL capability
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) {
        setHasWebGL(false);
        setFallbackActive(true);
        return;
      }
    } catch {
      setHasWebGL(false);
      setFallbackActive(true);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const isMobile = width < 768;
    const fov = isMobile ? 42 : 39;
    const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 4.45 : 4.75);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.domElement.style.touchAction = "pan-y";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackActive(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e6, 2.2);
    keyLight.position.set(2, 2.5, 3.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf59e0b, 2.8);
    rimLight.position.set(-3, 1.5, -1);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x38bdf8, 1.6, 12);
    fillLight.position.set(2.5, -1.5, 2);
    scene.add(fillLight);

    // Assembly Group for Viewer-Controlled 3D Rotation
    const portraitAssembly = new THREE.Group();
    scene.add(portraitAssembly);

    // Vertex & Fragment Shaders for Depth Displacement
    const vertexShader = `
      uniform sampler2D uDepthMap;
      uniform float uDisplacementScale;
      uniform float uTime;
      uniform vec2 uMouse;
      
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      varying float vDepth;

      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);

        // Sample anatomical depth map
        float depth = texture2D(uDepthMap, uv).r;
        vDepth = depth;

        // Subtle breathing motion
        float breathing = sin(uTime * 1.35) * 0.018;

        // Displace along z based on depth map
        vec3 displacedPosition = position;
        displacedPosition.z += depth * uDisplacementScale;
        displacedPosition.y += breathing;

        vec4 mvPosition = modelViewMatrix * vec4(displacedPosition, 1.0);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const fragmentShader = `
      uniform sampler2D uTexture;
      uniform sampler2D uDepthMap;
      uniform vec2 uMouse;
      uniform float uTime;

      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      varying float vDepth;

      void main() {
        // Sample directly at vUv for razor-sharp facial/fabric clarity with zero UV smearing
        vec4 color = texture2D(uTexture, vUv);

        // Clean alpha discard while preserving smooth bottom fade
        if (color.a < 0.04) discard;

        // Subtle grazing-angle studio rim accent only (never washes out center photo)
        vec3 viewDir = normalize(vViewPosition);
        float rim = 1.0 - max(dot(viewDir, vNormal), 0.0);
        rim = pow(rim, 3.0);

        vec3 goldRim = vec3(0.96, 0.68, 0.18) * rim * 0.28 * vDepth;

        gl_FragColor = vec4(clamp(color.rgb + goldRim, 0.0, 1.0), color.a);
      }
    `;

    // Load Textures and Construct 3D Assembly
    const textureLoader = new THREE.TextureLoader();
    let frontMesh: THREE.Mesh | null = null;
    let backMesh: THREE.Mesh | null = null;

    Promise.all([
      textureLoader.loadAsync(imageSrc),
      textureLoader.loadAsync(depthSrc),
    ])
      .then(([diffuseTex, depthTex]) => {
        // Disable mipmap softening on hero portrait and maximize anisotropic sharpness
        diffuseTex.generateMipmaps = false;
        diffuseTex.minFilter = THREE.LinearFilter;
        diffuseTex.magFilter = THREE.LinearFilter;
        diffuseTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        depthTex.generateMipmaps = true;

        const aspect = diffuseTex.image.width / diffuseTex.image.height;
        const planeHeight = 3.72;
        const planeWidth = planeHeight * aspect;

        // Front 3D Depth Displaced Plane
        const frontGeometry = new THREE.PlaneGeometry(planeWidth, planeHeight, 128, 128);
        const frontMaterial = new THREE.ShaderMaterial({
          vertexShader,
          fragmentShader,
          uniforms: {
            uTexture: { value: diffuseTex },
            uDepthMap: { value: depthTex },
            uDisplacementScale: displacementUniformRef.current,
            uMouse: { value: new THREE.Vector2(0, 0) },
            uTime: { value: 0 },
          },
          transparent: true,
          side: THREE.FrontSide,
          depthWrite: true,
        });

        frontMesh = new THREE.Mesh(frontGeometry, frontMaterial);
        frontMesh.position.set(0, -0.12, 0);
        portraitAssembly.add(frontMesh);

        // Back 3D Luxury Executive Plate (180° View)
        const backTexture = createExecutiveBackTexture();
        const backGeometry = new THREE.PlaneGeometry(planeWidth * 0.98, planeHeight * 0.98, 16, 16);
        const backMaterial = new THREE.MeshStandardMaterial({
          map: backTexture,
          roughness: 0.35,
          metalness: 0.25,
          side: THREE.FrontSide,
        });

        backMesh = new THREE.Mesh(backGeometry, backMaterial);
        backMesh.position.set(0, -0.12, -0.015);
        backMesh.rotation.y = Math.PI; // Face 180° back
        portraitAssembly.add(backMesh);
      })
      .catch((err) => {
        console.warn("Three.js textures failed, fallback active", err);
        setFallbackActive(true);
      });

    // Mouse Tracking for Parallax & Light Tracking
    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseTargetRef.current = { x: nx, y: ny };
    };

    // Gyroscope / Device orientation support for mobile viewing (iPhone & Android)
    // Calibrated to the user's resting hold angle so the portrait starts centered & crisp
    const onDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        if (!gyroOriginRef.current) {
          gyroOriginRef.current = { beta: e.beta, gamma: e.gamma };
        }
        const gx = Math.min(Math.max((e.gamma - gyroOriginRef.current.gamma) / 28, -0.45), 0.45);
        const gy = Math.min(Math.max((e.beta - gyroOriginRef.current.beta) / 28, -0.45), 0.45);
        mouseTargetRef.current = { x: gx, y: gy };
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    if (typeof window !== "undefined" && window.DeviceOrientationEvent) {
      window.addEventListener("deviceorientation", onDeviceOrientation, { passive: true });
    }

    // 60 FPS Three.js Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth damped lerp toward target drag angle
      currentAngleRef.current += (targetAngleRef.current - currentAngleRef.current) * 0.085;

      // Mouse lerp for subtle perspective tilt
      const lerpSpeed = reducedMotion ? 0.02 : 0.065;
      mouseCurrentRef.current.x += (mouseTargetRef.current.x - mouseCurrentRef.current.x) * lerpSpeed;
      mouseCurrentRef.current.y += (mouseTargetRef.current.y - mouseCurrentRef.current.y) * lerpSpeed;

      // Apply rotation to the 3D depth mesh assembly:
      // Does NOT rotate by itself. Smoothly rotates when the viewer views (moves mouse) or drags
      const viewerYaw = mouseCurrentRef.current.x * (reducedMotion ? 0.05 : 0.42);
      const viewerPitch = -mouseCurrentRef.current.y * (reducedMotion ? 0.04 : 0.22);

      portraitAssembly.rotation.y = currentAngleRef.current + viewerYaw;
      portraitAssembly.rotation.x = viewerPitch;

      // Subtle position breathing
      portraitAssembly.position.y = Math.sin(elapsedTime * 1.35) * 0.025;

      // Update shader uniforms
      if (frontMesh) {
        const mat = frontMesh.material as THREE.ShaderMaterial;
        mat.uniforms.uTime.value = elapsedTime;
        mat.uniforms.uMouse.value.set(mouseCurrentRef.current.x, mouseCurrentRef.current.y);
      }

      // Dynamic lighting coordinates orbiting with rotation
      keyLight.position.x = 2.5 * Math.cos(currentAngleRef.current + viewerYaw + 0.5) + mouseCurrentRef.current.x * 0.8;
      keyLight.position.z = 2.5 * Math.sin(currentAngleRef.current + viewerYaw + 0.5) + 2.5;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      const isMobileNow = w < 768;
      camera.fov = isMobileNow ? 42 : 39;
      camera.position.z = isMobileNow ? 4.45 : 4.75;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (typeof window !== "undefined" && window.DeviceOrientationEvent) {
        window.removeEventListener("deviceorientation", onDeviceOrientation);
      }
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      cancelAnimationFrame(animationFrameId);

      if (container && renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [imageSrc, depthSrc]);

  // Interactive Drag Handlers (Unified Pointer Events for Desktop Mouse, iPhone & Android Touch)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary) return;
    isDraggingRef.current = true;
    activePointerIdRef.current = e.pointerId;
    dragStartXRef.current = e.clientX;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}

    // Request iOS 13+ DeviceOrientation permission on first user tap/drag
    if (!gyroPermissionRequestedRef.current && typeof window !== "undefined") {
      gyroPermissionRequestedRef.current = true;
      const DeviceOrientationEvt = window.DeviceOrientationEvent as unknown as {
        requestPermission?: () => Promise<"granted" | "denied">;
      };
      if (DeviceOrientationEvt && typeof DeviceOrientationEvt.requestPermission === "function") {
        DeviceOrientationEvt.requestPermission().catch(() => {});
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || activePointerIdRef.current !== e.pointerId) return;
    const deltaX = e.clientX - dragStartXRef.current;
    const sensitivity = e.pointerType === "touch" ? 0.01 : 0.007;
    targetAngleRef.current += deltaX * sensitivity;
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== null && activePointerIdRef.current !== e.pointerId) return;
    isDraggingRef.current = false;
    activePointerIdRef.current = null;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {}
  };

  return (
    <div className="relative w-full flex items-center justify-center select-none overflow-hidden">
      {/* 3D Depth Canvas Stage with Ambient Glow */}
      <div
        className="relative w-full max-w-[360px] sm:max-w-[440px] md:max-w-[480px] h-[430px] sm:h-[490px] md:h-[580px] lg:h-[650px] flex items-center justify-center cursor-grab active:cursor-grabbing group touch-pan-y select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        data-cursor="Rotate"
      >
        {/* Luxury Background Halo (Warm Champagne Gold & Soft Cyber Cyan) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] sm:w-[340px] md:w-[480px] h-[260px] sm:h-[340px] md:h-[480px] rounded-full blur-[130px] pointer-events-none opacity-65 bg-gradient-to-tr from-amber-500/35 via-yellow-500/20 to-sky-500/20 animate-pulse-glow" />

        {/* WebGL Canvas Container */}
        <div
          ref={mountRef}
          className={`w-full h-full relative z-10 ${fallbackActive ? "hidden" : "block"}`}
        />

        {/* Graceful Fallback if WebGL fails */}
        {fallbackActive && (
          <div
            className="relative z-10 w-full h-full flex items-center justify-center"
            style={{ perspective: "1000px" }}
          >
            <img
              src={imageSrc}
              alt="Mohammed Afnan - 3D Portrait"
              className="max-h-[85%] object-contain drop-shadow-[0_20px_40px_rgba(245,158,11,0.25)]"
              style={{
                transform: `rotateY(${currentAngleRef.current * 180 / Math.PI}deg)`,
              }}
            />
          </div>
        )}

        {/* Soft Contact Shadow beneath 3D Mesh */}
        <div className="absolute bottom-2 w-[220px] sm:w-[280px] md:w-[380px] h-10 rounded-[100%] bg-amber-950/60 blur-xl pointer-events-none" />
      </div>
    </div>
  );
};

export default ThreePortraitHero;
