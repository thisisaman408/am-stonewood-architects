"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function WireframeForm() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.08 + mouse.x * 0.4;
    groupRef.current.rotation.x = -0.45 + mouse.y * 0.18;
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.04;
  });

  return (
    <group ref={groupRef} rotation={[-0.45, 0, 0]}>
      {/* Base slab */}
      <Block position={[0, -1.2, 0]} size={[3.2, 0.06, 3.2]} />
      {/* Stack of cantilevered volumes */}
      <Block position={[0, -0.6, 0]} size={[2.4, 1, 2.4]} />
      <Block position={[0.55, 0.2, -0.3]} size={[1.6, 0.7, 1.8]} />
      <Block position={[-0.4, 0.85, 0.1]} size={[1.0, 0.55, 1.2]} />
      <Block position={[0.2, 1.4, -0.2]} size={[0.6, 0.4, 0.8]} />
      {/* Vertical core */}
      <Block position={[-0.9, -0.1, -1.0]} size={[0.4, 2.4, 0.4]} />
    </group>
  );
}

function Block({ position, size }: { position: [number, number, number]; size: [number, number, number] }) {
  const geom = useMemo(() => new THREE.BoxGeometry(...size), [size]);
  const edges = useMemo(() => new THREE.EdgesGeometry(geom), [geom]);
  return (
    <group position={position}>
      <mesh geometry={geom}>
        <meshBasicMaterial color="#ece9e2" transparent opacity={0.05} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#1a1814" transparent opacity={0.55} />
      </lineSegments>
    </group>
  );
}

export function AxonometricBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{
        background:
          "radial-gradient(circle at 70% 25%, rgba(184, 118, 29, 0.07), transparent 55%), radial-gradient(circle at 20% 80%, rgba(26, 24, 20, 0.07), transparent 50%), linear-gradient(180deg, #ece9e2, #dcd7cc)",
      }}
    >
      <Canvas
        camera={{ position: [3.5, 2.8, 4.5], fov: 35 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.6} />
        <WireframeForm />
      </Canvas>
    </div>
  );
}
