"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, useTexture } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function Core() {
  const core = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (core.current) core.current.rotation.y += delta * 0.18;
    if (ring.current) ring.current.rotation.z -= delta * 0.12;
    const x = state.pointer.x * 0.22;
    const y = state.pointer.y * 0.16;
    if (core.current?.parent) {
      const scrollProgress = typeof window === "undefined"
        ? 0
        : THREE.MathUtils.clamp(window.scrollY / Math.max(window.innerHeight, 1), 0, 1);
      core.current.parent.rotation.y = THREE.MathUtils.lerp(core.current.parent.rotation.y, x + scrollProgress * 0.8, 0.03);
      core.current.parent.rotation.x = THREE.MathUtils.lerp(core.current.parent.rotation.x, -y - scrollProgress * 0.35, 0.03);
      core.current.parent.position.z = THREE.MathUtils.lerp(core.current.parent.position.z, scrollProgress * -2.2, 0.04);
      core.current.parent.scale.setScalar(THREE.MathUtils.lerp(1.1, 1.55, scrollProgress));
    }
  });
  return (
    <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.8}>
      <group position={[3.1, 0.15, -0.5]} scale={1.1}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.15, 2]} />
          <meshPhysicalMaterial color="#3c82ff" emissive="#1250d8" emissiveIntensity={2.4} wireframe roughness={0.15} metalness={0.8} />
        </mesh>
        <mesh ref={ring} rotation={[1.1, 0.2, 0]}>
          <torusGeometry args={[1.75, 0.018, 8, 150]} />
          <meshBasicMaterial color="#7deaff" toneMapped={false} />
        </mesh>
        <mesh rotation={[0.5, 0.7, 0]}>
          <torusGeometry args={[2.05, 0.012, 8, 150]} />
          <meshBasicMaterial color="#8b67ff" toneMapped={false} />
        </mesh>
      </group>
    </Float>
  );
}

function SolarOrbit() {
  const orbit = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (orbit.current) {
      orbit.current.rotation.z += delta * 0.018;
      orbit.current.rotation.y = state.pointer.x * 0.08;
    }
  });
  return (
    <group ref={orbit} position={[3.2, 0, -0.8]} rotation={[1.05, 0.15, 0]}>
      {[2.7, 3.45, 4.25].map((radius, index) => (
        <mesh key={radius}>
          <torusGeometry args={[radius, 0.008, 8, 180]} />
          <meshBasicMaterial
            color={index === 1 ? "#9a82ff" : "#6ba8ff"}
            transparent
            opacity={0.32 - index * 0.05}
          />
        </mesh>
      ))}
      <Float speed={1.2} floatIntensity={0.45}>
        <mesh position={[3.45, 0, 0]}>
          <sphereGeometry args={[0.13, 20, 20]} />
          <meshBasicMaterial color="#82dfff" toneMapped={false} />
        </mesh>
      </Float>
      <Float speed={0.9} floatIntensity={0.35}>
        <mesh position={[-4.25, 0, 0]}>
          <sphereGeometry args={[0.16, 20, 20]} />
          <meshBasicMaterial color="#a78cff" toneMapped={false} />
        </mesh>
      </Float>
    </group>
  );
}

function Moon() {
  const moon = useRef<THREE.Mesh>(null);
  const orbit = useRef<THREE.Group>(null);
  const texture = useTexture("/images/moon.jpg");
  texture.colorSpace = THREE.SRGBColorSpace;

  useFrame((state, delta) => {
    if (moon.current) {
      moon.current.rotation.y += delta * 0.055;
      moon.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.18) * 0.08;
    }
    if (orbit.current) {
      const scrollProgress = typeof window === "undefined"
        ? 0
        : THREE.MathUtils.clamp(window.scrollY / Math.max(window.innerHeight, 1), 0, 1);
      orbit.current.rotation.z = THREE.MathUtils.lerp(orbit.current.rotation.z, scrollProgress * 1.25, 0.04);
      orbit.current.position.y = THREE.MathUtils.lerp(orbit.current.position.y, scrollProgress * -1.3, 0.04);
      orbit.current.position.x = THREE.MathUtils.lerp(orbit.current.position.x, scrollProgress * 0.7, 0.04);
    }
  });

  return (
    <group ref={orbit} position={[-3.8, 2.5, -1]}>
      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.55}>
        <mesh ref={moon}>
          <sphereGeometry args={[0.58, 48, 48]} />
          <meshStandardMaterial map={texture} roughness={0.82} metalness={0.05} />
        </mesh>
      </Float>
      <mesh rotation={[1.18, 0.18, 0]}>
        <torusGeometry args={[0.9, 0.008, 8, 120]} />
        <meshBasicMaterial color="#9bb9ff" transparent opacity={0.42} />
      </mesh>
    </group>
  );
}

function Particles() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = typeof window !== "undefined" && window.innerWidth < 768 ? 420 : 1100;
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      values[i * 3] = (Math.random() - 0.5) * 18;
      values[i * 3 + 1] = (Math.random() - 0.5) * 11;
      values[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return values;
  }, []);
  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.018;
      points.current.rotation.x = state.pointer.y * 0.025;
    }
  });
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#70baff" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

function SkillIcons() {
  const items = useRef<THREE.Group>(null);
  const iconUrls = [
    "/icons/react.svg", "/icons/next.svg", "/icons/typescript.svg",
    "/icons/javascript.svg", "/icons/node.svg", "/icons/mongodb.svg",
    "/icons/docker.svg", "/icons/git.svg", "/icons/three.svg",
    "/icons/ai.svg", "/icons/llm.svg", "/icons/aws.svg",
  ] as const;
  const textures = useTexture([...iconUrls]);
  const positions = [
    [-4.2, 2.2, -1.2], [-2.9, -2.35, -2], [4.35, 2.55, -2],
    [4.8, -1.9, -1], [-5.1, 0.15, -3], [1.6, 3.35, -3],
    [-1.4, 3.05, -2.5], [3.15, 0.2, -2.8], [-4.9, -1.2, -2.2],
    [5.2, 0.9, -3], [-1.8, -3.15, -1.5], [2.4, -3.25, -2.4],
  ] as const;
  textures.forEach((texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;
  });
  useFrame((state) => {
    if (!items.current) return;
    const scrollProgress = typeof window === "undefined"
      ? 0
      : THREE.MathUtils.clamp(window.scrollY / Math.max(window.innerHeight, 1), 0, 1);
    items.current.rotation.y = THREE.MathUtils.lerp(
      items.current.rotation.y,
      state.clock.elapsedTime * 0.055 + state.pointer.x * 0.12 + scrollProgress * 0.28,
      0.025,
    );
    items.current.rotation.z = THREE.MathUtils.lerp(items.current.rotation.z, state.pointer.y * 0.025, 0.025);
  });
  return (
    <group ref={items} position={[1.15, 0, 0]}>
      {positions.map((position, index) => (
        <Float key={iconUrls[index]} speed={0.75 + (index % 4) * 0.18} rotationIntensity={0.08} floatIntensity={0.65}>
          <group position={position} scale={1 - (index % 3) * 0.08}>
            <mesh>
              <ringGeometry args={[0.34, 0.355, 48]} />
              <meshBasicMaterial color={index % 2 ? "#62dfff" : "#9a82ff"} transparent opacity={0.28} side={THREE.DoubleSide} />
            </mesh>
            <sprite scale={[0.62, 0.62, 1]}>
              <spriteMaterial map={textures[index]} transparent opacity={0.94} />
            </sprite>
          </group>
        </Float>
      ))}
    </group>
  );
}

function CameraRig() {
  useFrame((state) => {
    const scrollProgress = typeof window === "undefined"
      ? 0
      : THREE.MathUtils.clamp(window.scrollY / Math.max(window.innerHeight, 1), 0, 1.25);
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.pointer.x * 0.22 + scrollProgress * 0.18,
      0.025,
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      state.pointer.y * 0.12 - scrollProgress * 0.45,
      0.025,
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function UniverseCanvas() {
  const [webgl] = useState(() => {
    if (typeof window === "undefined") return true;
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  });
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const element = wrapper.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "100px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [webgl]);
  const [releaseWhenHidden] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 900px)").matches);
  if (!webgl) return <div className="universe-fallback" />;
  // On phones the WebGL context is released while the hero is off-screen to keep memory low.
  if (releaseWhenHidden && !visible) return <div ref={wrapper} style={{ width: "100%", height: "100%" }} />;
  return (
    <div ref={wrapper} style={{ width: "100%", height: "100%" }}>
    <Canvas frameloop={visible ? "always" : "never"} dpr={[1, 1.5]} camera={{ position: [0, 0, 7], fov: 45 }} gl={{ antialias: true, alpha: true }} style={{ touchAction: "pan-y" }}>
      <fog attach="fog" args={["#050816", 8, 16]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 4]} intensity={28} color="#5a9cff" />
      <pointLight position={[-4, -2, 2]} intensity={18} color="#a166ff" />
      <Stars radius={45} depth={25} count={700} factor={2} saturation={0.35} fade speed={0.35} />
      <CameraRig />
      <Particles />
      <SolarOrbit />
      <Moon />
      <Core />
      <Suspense fallback={null}>
        <SkillIcons />
      </Suspense>
      <EffectComposer>
        <Bloom intensity={0.75} luminanceThreshold={0.25} luminanceSmoothing={0.8} mipmapBlur />
      </EffectComposer>
    </Canvas>
    </div>
  );
}
