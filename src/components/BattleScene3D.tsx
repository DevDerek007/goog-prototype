"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, Html, Environment } from "@react-three/drei";
import * as THREE from "three";
import type { BattleState } from "@/lib/types";

// ─── Hero Character (3D mesh) ───

function HeroCharacter({ isAttacking, isHurt, heroIcon }: {
  isAttacking: boolean; isHurt: boolean; heroIcon: string;
}) {
  const meshRef = useRef<THREE.Group>(null!);
  const basePos = useRef(new THREE.Vector3(-2.5, 0, 0));
  const targetPos = useRef(new THREE.Vector3(-2.5, 0, 0));

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    if (isAttacking) {
      targetPos.current.set(0.5, 0, 0); // lunge forward
    } else if (isHurt) {
      // Shake
      meshRef.current.position.x = basePos.current.x + (Math.random() - 0.5) * 0.3;
      meshRef.current.position.y = basePos.current.y + (Math.random() - 0.5) * 0.15;
      return;
    } else {
      targetPos.current.copy(basePos.current);
    }

    meshRef.current.position.lerp(targetPos.current, delta * 8);

    // Idle bob
    if (!isAttacking && !isHurt) {
      meshRef.current.position.y = Math.sin(Date.now() * 0.003) * 0.1;
    }
  });

  return (
    <group ref={meshRef} position={[-2.5, 0, 0]}>
      {/* Body */}
      <mesh position={[0, 0.8, 0]}>
        <capsuleGeometry args={[0.4, 0.8, 8, 16]} />
        <meshStandardMaterial
          color={isAttacking ? "#818cf8" : isHurt ? "#f87171" : "#6366f1"}
          emissive={isAttacking ? "#4f46e5" : "#000"}
          emissiveIntensity={isAttacking ? 0.8 : 0}
          metalness={0.3}
          roughness={0.6}
        />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.8, 0]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial
          color={isHurt ? "#fca5a5" : "#a5b4fc"}
          metalness={0.2}
          roughness={0.4}
        />
      </mesh>

      {/* Sword arm */}
      <group position={[0.4, 1.0, 0]} rotation={[0, 0, isAttacking ? -Math.PI / 4 : Math.PI / 6]}>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[0.08, 0.9, 0.08]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Blade glow */}
        <mesh position={[0, 1.0, 0]}>
          <boxGeometry args={[0.06, 0.4, 0.06]} />
          <meshStandardMaterial
            color="#fde68a"
            emissive="#f59e0b"
            emissiveIntensity={isAttacking ? 2 : 0.4}
          />
        </mesh>
      </group>

      {/* Shield */}
      <mesh position={[-0.45, 0.9, 0.15]}>
        <boxGeometry args={[0.08, 0.5, 0.4]} />
        <meshStandardMaterial color="#3b82f6" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Label */}
      <Html position={[0, 2.6, 0]} center style={{ pointerEvents: "none" }}>
        <div className="text-center flex flex-col items-center justify-center">
          {heroIcon.startsWith("/") ? (
            <img src={heroIcon} alt="Hero" className="w-8 h-8 object-contain drop-shadow-md mb-1" />
          ) : (
            <span className="text-xl">{heroIcon}</span>
          )}
          <p className="text-indigo-300 text-[10px] font-black uppercase tracking-widest">Scholar</p>
        </div>
      </Html>
    </group>
  );
}

// ─── Enemy Character (3D mesh) ───

function EnemyCharacter({ isAttacking, isHurt, enemyIcon, enemyName }: {
  isAttacking: boolean; isHurt: boolean; enemyIcon: string; enemyName: string;
}) {
  const meshRef = useRef<THREE.Group>(null!);
  const basePos = useRef(new THREE.Vector3(2.5, 0, 0));
  const targetPos = useRef(new THREE.Vector3(2.5, 0, 0));

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    if (isAttacking) {
      targetPos.current.set(0, 0, 0); // lunge forward
    } else if (isHurt) {
      meshRef.current.position.x = basePos.current.x + (Math.random() - 0.5) * 0.4;
      meshRef.current.position.y = basePos.current.y + (Math.random() - 0.5) * 0.2;
      return;
    } else {
      targetPos.current.copy(basePos.current);
    }

    meshRef.current.position.lerp(targetPos.current, delta * 8);

    // Evil hover
    if (!isAttacking && !isHurt) {
      meshRef.current.position.y = Math.sin(Date.now() * 0.004 + 1) * 0.15;
      meshRef.current.rotation.y = Math.sin(Date.now() * 0.002) * 0.1;
    }
  });

  return (
    <group ref={meshRef} position={[2.5, 0, 0]}>
      {/* Body */}
      <mesh position={[0, 0.9, 0]}>
        <dodecahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial
          color={isHurt ? "#fde68a" : "#dc2626"}
          emissive={isAttacking ? "#991b1b" : "#000"}
          emissiveIntensity={isAttacking ? 1 : 0}
          metalness={0.4}
          roughness={0.5}
        />
      </mesh>

      {/* Horns */}
      <mesh position={[-0.3, 1.6, 0]} rotation={[0, 0, -0.4]}>
        <coneGeometry args={[0.08, 0.5, 6]} />
        <meshStandardMaterial color="#7f1d1d" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0.3, 1.6, 0]} rotation={[0, 0, 0.4]}>
        <coneGeometry args={[0.08, 0.5, 6]} />
        <meshStandardMaterial color="#7f1d1d" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Evil eyes */}
      <mesh position={[-0.15, 1.15, 0.5]}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0.15, 1.15, 0.5]}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={2} />
      </mesh>

      {/* Label */}
      <Html position={[0, 2.4, 0]} center style={{ pointerEvents: "none" }}>
        <div className="text-center flex flex-col items-center justify-center">
          {enemyIcon.startsWith("/") ? (
            <img src={enemyIcon} alt="Enemy" className="w-8 h-8 object-contain drop-shadow-md mb-1" />
          ) : (
            <span className="text-xl">{enemyIcon}</span>
          )}
          <p className="text-red-400 text-[10px] font-black uppercase tracking-widest whitespace-nowrap">{enemyName}</p>
        </div>
      </Html>
    </group>
  );
}

// ─── Impact Particles ───

function ImpactParticles({ active }: { active: boolean }) {
  const particlesRef = useRef<THREE.Points>(null!);

  const [positions] = useState(() => {
    const pos = new Float32Array(30 * 3);
    for (let i = 0; i < 30; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 2;
      pos[i * 3 + 1] = Math.random() * 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    return pos;
  });

  useFrame(() => {
    if (!particlesRef.current) return;
    particlesRef.current.visible = active;
    if (active) {
      particlesRef.current.rotation.y += 0.05;
      const posArray = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < 30; i++) {
        posArray[i * 3 + 1] += 0.03;
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef} visible={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#fbbf24"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

// ─── Floating HP Bar ───

function HPBar({ position, current, max, color }: {
  position: [number, number, number]; current: number; max: number; color: string;
}) {
  const percent = Math.max(0, current / max);
  return (
    <group position={position}>
      {/* BG */}
      <mesh>
        <planeGeometry args={[1.2, 0.12]} />
        <meshBasicMaterial color="#1e293b" />
      </mesh>
      {/* Fill */}
      <mesh position={[(-1.2 * (1 - percent)) / 2, 0, 0.001]}>
        <planeGeometry args={[1.2 * percent, 0.1]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

// ─── Arena Floor ───

function ArenaFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
      <circleGeometry args={[5, 64]} />
      <meshStandardMaterial
        color="#1e293b"
        metalness={0.3}
        roughness={0.8}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

// ─── CameraShake ───

function CameraShake({ active }: { active: boolean }) {
  useFrame(({ camera }) => {
    if (active) {
      camera.position.x = (Math.random() - 0.5) * 0.15;
      camera.position.y = 2 + (Math.random() - 0.5) * 0.1;
    } else {
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.1);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 2, 0.1);
    }
  });
  return null;
}

// ─── Main 3D Battle Scene ───

interface Props {
  battle: BattleState;
  heroIcon: string;
  className?: string;
}

export default function BattleScene3D({ battle, heroIcon, className = "" }: Props) {
  const heroHPPercent = battle.heroHP / battle.heroMaxHP;
  const enemyHPPercent = battle.enemyHP / battle.enemyMaxHP;

  return (
    <div className={`w-full h-[320px] lg:h-[380px] rounded-[2rem] overflow-hidden border-2 border-slate-700/50 bg-slate-900 relative ${className}`}>
      {/* HUD Overlay */}
      <div className="absolute top-0 left-0 right-0 z-10 flex justify-between p-4 pointer-events-none">
        {/* Hero HP */}
        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-2xl px-4 py-2.5 min-w-[160px]">
          <div className="flex justify-between text-[10px] font-black mb-1">
            <span className="text-green-400 uppercase tracking-widest">Scholar</span>
            <span className="text-slate-400">{battle.heroHP}/{battle.heroMaxHP}</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                heroHPPercent > 0.5 ? "bg-green-500" : heroHPPercent > 0.25 ? "bg-yellow-500" : "bg-red-500"
              }`}
              style={{ width: `${heroHPPercent * 100}%` }}
            />
          </div>
        </div>

        {/* VS */}
        <div className="flex items-center">
          <span className="text-slate-700 font-black text-sm bg-slate-900/60 backdrop-blur-md px-3 py-1 rounded-full border border-slate-800">VS</span>
        </div>

        {/* Enemy HP */}
        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-2xl px-4 py-2.5 min-w-[160px]">
          <div className="flex justify-between text-[10px] font-black mb-1">
            <span className="text-red-400 uppercase tracking-widest">{battle.enemyName}</span>
            <span className="text-slate-400">{battle.enemyHP}/{battle.enemyMaxHP}</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-red-500 rounded-full transition-all duration-300"
              style={{ width: `${enemyHPPercent * 100}%` }}
            />
          </div>
        </div>
      </div>

      <Canvas camera={{ position: [0, 2, 6], fov: 50 }} shadows>
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 8, 5]} intensity={1} castShadow color="#e2e8f0" />
        <pointLight position={[-3, 3, 2]} intensity={0.8} color="#818cf8" />
        <pointLight position={[3, 3, 2]} intensity={0.8} color="#ef4444" />
        <spotLight position={[0, 6, 0]} angle={0.4} penumbra={0.5} intensity={1.5} color="#ffffff" castShadow />

        {/* Environment */}
        <fog attach="fog" args={["#0f172a", 6, 15]} />

        {/* Arena */}
        <ArenaFloor />

        {/* Hero */}
        <Float speed={1.5} rotationIntensity={0} floatIntensity={0.3} floatingRange={[0, 0.1]}>
          <HeroCharacter
            isAttacking={battle.heroAttacking}
            isHurt={battle.enemyAttacking}
            heroIcon={heroIcon}
          />
        </Float>

        {/* Enemy */}
        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.4} floatingRange={[0, 0.15]}>
          <EnemyCharacter
            isAttacking={battle.enemyAttacking}
            isHurt={battle.heroAttacking}
            enemyIcon={battle.enemyIcon}
            enemyName={battle.enemyName}
          />
        </Float>

        {/* HP Bars in 3D */}
        <HPBar position={[-2.5, 2.8, 0]} current={battle.heroHP} max={battle.heroMaxHP} color="#22c55e" />
        <HPBar position={[2.5, 2.8, 0]} current={battle.enemyHP} max={battle.enemyMaxHP} color="#ef4444" />

        {/* Impact Particles */}
        <ImpactParticles active={battle.heroAttacking || battle.enemyAttacking} />

        {/* Camera Shake */}
        <CameraShake active={battle.enemyAttacking} />
      </Canvas>

      {/* Battle Log Overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-3">
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/50 rounded-xl px-4 py-2 max-h-16 overflow-y-auto">
          {battle.battleLog.slice(-2).map((msg, i) => (
            <p key={`${battle.turnCount}-${i}`} className="text-[11px] text-slate-400 font-medium py-0.5">
              <span className="text-indigo-500 mr-1.5">›</span>{msg}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
