import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function CoffeeBean({ position, rotation, scale = 1, speed = 1, mouseOffset }) {
  const meshRef = useRef();
  const basePos = useMemo(() => new THREE.Vector3(...position), [position]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * speed;
    meshRef.current.position.y = basePos.y + Math.sin(t) * 0.18;
    meshRef.current.position.x = basePos.x + mouseOffset.current.x * 0.25;
    meshRef.current.position.z = basePos.z + mouseOffset.current.y * 0.15;
    meshRef.current.rotation.x = rotation[0] + t * 0.35;
    meshRef.current.rotation.y = rotation[1] + t * 0.45;
  });

  return (
    <group ref={meshRef} position={position} scale={scale}>
      <mesh castShadow>
        <sphereGeometry args={[0.14, 24, 18]} />
        <meshStandardMaterial color="#4E242B" roughness={0.36} metalness={0.1} />
      </mesh>
      <mesh rotation={[0, 0, 0.25]} position={[0, 0, 0.11]} scale={[0.22, 0.85, 0.22]}>
        <boxGeometry args={[0.16, 0.24, 0.08]} />
        <meshStandardMaterial color="#2D1217" roughness={0.6} />
      </mesh>
    </group>
  );
}

function PouringStream() {
  const streamRef = useRef();
  const dropGroupRef = useRef();

  const streamGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.55, 2.35, 0),
      new THREE.Vector3(0.28, 1.55, 0),
      new THREE.Vector3(0.08, 0.85, 0),
      new THREE.Vector3(0.0, 0.22, 0),
    ]);
    return new THREE.TubeGeometry(curve, 36, 0.042, 14, false);
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (streamRef.current) {
      streamRef.current.scale.x = 1 + Math.sin(t * 7) * 0.07;
      streamRef.current.scale.z = 1 + Math.cos(t * 7) * 0.07;
    }
    if (dropGroupRef.current) {
      dropGroupRef.current.children.forEach((drop, idx) => {
        const phase = (t * 1.4 + idx * 0.33) % 1;
        drop.position.y = 0.28 + Math.sin(phase * Math.PI) * 0.25;
        drop.position.x = Math.cos(idx * 2.1 + t) * (0.1 + phase * 0.22);
        drop.position.z = Math.sin(idx * 2.1 + t) * (0.1 + phase * 0.22);
        const s = 1 - phase * 0.55;
        drop.scale.setScalar(s);
      });
    }
  });

  return (
    <group>
      {/* Champagne rose-gold pouring vessel */}
      <group position={[0.72, 2.48, 0]} rotation={[0, 0, 0.68]}>
        <mesh>
          <cylinderGeometry args={[0.24, 0.34, 0.65, 32]} />
          <meshStandardMaterial color="#C78E6B" roughness={0.22} metalness={0.85} />
        </mesh>
      </group>

      {/* Flowing espresso stream */}
      <mesh ref={streamRef} geometry={streamGeo}>
        <meshStandardMaterial
          color="#54282E"
          roughness={0.18}
          metalness={0.14}
          emissive="#A96D4B"
          emissiveIntensity={0.14}
        />
      </mesh>

      {/* Rose-gold crema droplets */}
      <group ref={dropGroupRef}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh key={i} position={[0, 0.28, 0]}>
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshStandardMaterial color="#D8A484" roughness={0.2} metalness={0.72} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function LuxuryCoffeeCup({ mouseOffset }) {
  const cupGroupRef = useRef();

  useFrame((state) => {
    if (!cupGroupRef.current) return;
    const t = state.clock.getElapsedTime();
    cupGroupRef.current.rotation.y = t * 0.22 + mouseOffset.current.x * 0.35;
    cupGroupRef.current.rotation.x = 0.14 + mouseOffset.current.y * 0.12;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.3}>
      <group ref={cupGroupRef} position={[0, -0.35, 0]}>
        {/* Pearl Saucer */}
        <mesh position={[0, -0.62, 0]} receiveShadow>
          <cylinderGeometry args={[1.18, 0.92, 0.12, 48]} />
          <meshStandardMaterial color="#F7EAE4" roughness={0.22} metalness={0.08} />
        </mesh>
        {/* Rose-gold saucer rim */}
        <mesh position={[0, -0.56, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.15, 0.025, 16, 64]} />
          <meshStandardMaterial color="#C78E6B" roughness={0.18} metalness={0.88} />
        </mesh>

        {/* Pearl Porcelain Cup */}
        <mesh position={[0, -0.05, 0]} castShadow>
          <cylinderGeometry args={[0.78, 0.56, 1.05, 48]} />
          <meshStandardMaterial color="#FDF7F4" roughness={0.2} metalness={0.06} />
        </mesh>

        {/* Coffee Cherry Burgundy Luxury Band */}
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.755, 0.72, 0.2, 48, 1, true]} />
          <meshStandardMaterial color="#5C1A28" roughness={0.32} metalness={0.16} side={THREE.DoubleSide} />
        </mesh>

        {/* Champagne Rose-Gold Cup Rim */}
        <mesh position={[0, 0.47, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.77, 0.028, 16, 64]} />
          <meshStandardMaterial color="#C78E6B" roughness={0.18} metalness={0.88} />
        </mesh>

        {/* Rose-Gold Handle */}
        <mesh position={[0.8, 0.02, 0]} rotation={[0, 0, -0.15]}>
          <torusGeometry args={[0.26, 0.045, 16, 36, Math.PI * 1.15]} />
          <meshStandardMaterial color="#C78E6B" roughness={0.2} metalness={0.86} />
        </mesh>

        {/* Coffee liquid surface */}
        <mesh position={[0, 0.36, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.72, 48]} />
          <meshStandardMaterial color="#4A252E" roughness={0.16} metalness={0.18} />
        </mesh>

        {/* Crema ring */}
        <mesh position={[0, 0.365, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.42, 0.69, 48]} />
          <meshStandardMaterial color="#A96D4B" roughness={0.3} metalness={0.12} />
        </mesh>

        <PouringStream />
      </group>
    </Float>
  );
}

function OrbitingRoseGoldRing() {
  const ringRef = useRef();
  useFrame((state) => {
    if (!ringRef.current) return;
    const t = state.clock.getElapsedTime();
    ringRef.current.rotation.z = t * 0.12;
    ringRef.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.4) * 0.08;
  });

  return (
    <mesh ref={ringRef} position={[0, -0.2, -0.4]}>
      <torusGeometry args={[1.95, 0.014, 12, 96]} />
      <meshStandardMaterial color="#C78E6B" roughness={0.2} metalness={0.88} transparent opacity={0.7} />
    </mesh>
  );
}

const BEAN_CONFIGS = [
  { position: [-1.85, 0.95, -0.3], rotation: [0.4, 0.8, 0.2], scale: 1.05, speed: 0.9 },
  { position: [1.75, 0.85, -0.2], rotation: [1.1, 0.3, 0.7], scale: 0.95, speed: 1.1 },
  { position: [-1.55, -0.85, 0.4], rotation: [0.2, 1.3, 0.5], scale: 0.88, speed: 1.05 },
  { position: [1.65, -0.75, 0.35], rotation: [0.9, 0.4, 1.1], scale: 1.1, speed: 0.85 },
  { position: [-0.95, 1.55, -0.6], rotation: [0.5, 0.9, 0.1], scale: 0.8, speed: 1.25 },
  { position: [1.15, 1.48, -0.5], rotation: [1.4, 0.2, 0.8], scale: 0.85, speed: 1.0 },
  { position: [0.1, -1.35, 0.65], rotation: [0.7, 1.2, 0.3], scale: 0.92, speed: 0.95 },
];

export default function ThreeDScene({ reducedMotion = false }) {
  const mouseOffset = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    mouseOffset.current = { x: nx, y: ny };
  };

  if (reducedMotion) {
    return (
      <div className="w-full h-full flex items-center justify-center rounded-3xl bg-gradient-to-br from-[#FDF7F4] via-[#F7EAE4] to-[#EAD4CA] border border-[#C78E6B]/35 shadow-inner p-8">
        <div className="text-center space-y-2">
          <div className="w-24 h-24 mx-auto rounded-full border-2 border-[#C78E6B] bg-[#FDF7F4] flex items-center justify-center shadow-md">
            <span className="font-serif-luxury text-3xl font-bold text-[#5C1A28] tracking-widest">ISHE</span>
          </div>
          <p className="text-sm text-[#4A252E] font-medium">Chikmagalur Craft &amp; Golden Harvest</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[500px] cursor-grab active:cursor-grabbing"
      onPointerMove={handlePointerMove}
      aria-label="Interactive 3D ISHE Coffee Experience"
    >
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.7, 4.7], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.35} color="#FDF7F4" />
        <directionalLight position={[4, 6, 4]} intensity={2.1} color="#FFE4D6" castShadow />
        <pointLight position={[-3, 2, 3]} intensity={1.2} color="#C78E6B" />
        <pointLight position={[2, -2, 2]} intensity={0.85} color="#FDF7F4" />

        <LuxuryCoffeeCup mouseOffset={mouseOffset} />
        <OrbitingRoseGoldRing />

        {BEAN_CONFIGS.map((bean, idx) => (
          <CoffeeBean key={idx} {...bean} mouseOffset={mouseOffset} />
        ))}

        <Sparkles
          count={38}
          scale={[4.5, 3.8, 2.5]}
          size={2.6}
          speed={0.45}
          color="#C78E6B"
          opacity={0.8}
        />
      </Canvas>
    </div>
  );
}
