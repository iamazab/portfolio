"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* Simple network graphic for the hero. */
function Graph() {
  const group = useRef<THREE.Group>(null!);
  const points = useRef<THREE.Points>(null!);
  const { positions, linePositions, nodePositions } = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    const N = 90;
    for (let i = 0; i < N; i++) {
      const r = 1.1 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      nodes.push(new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta) * 0.72,
        r * Math.cos(phi),
      ));
    }
    const lines: number[] = [];
    nodes.forEach((a, i) => {
      nodes.forEach((b, j) => {
        if (j > i && a.distanceTo(b) < 1.25) lines.push(a.x, a.y, a.z, b.x, b.y, b.z);
      });
      if (i % 3 === 0) lines.push(0, 0, 0, a.x, a.y, a.z);
    });
    const pos = new Float32Array(nodes.flatMap((v) => [v.x, v.y, v.z]));
    return { positions: pos, linePositions: new Float32Array(lines), nodePositions: nodes };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    group.current.rotation.y += delta * 0.07;
    group.current.rotation.x = Math.sin(t * 0.18) * 0.12 + state.pointer.y * 0.18;
    group.current.position.x = state.pointer.x * 0.25;
    const pulse = 1 + Math.sin(t * 2.2) * 0.06;
    points.current.scale.setScalar(pulse);
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#0f766e" transparent opacity={0.35} />
      </lineSegments>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#0f766e" size={0.06} sizeAttenuation transparent opacity={0.9} />
      </points>
      
      <mesh>
        <icosahedronGeometry args={[0.34, 1]} />
        <meshStandardMaterial color="#ffffff" emissive="#0f766e" emissiveIntensity={0.15} roughness={0.25} metalness={0.4} wireframe />
      </mesh>
      
      <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
        <torusGeometry args={[1.05, 0.012, 8, 128]} />
        <meshBasicMaterial color="#9aa3ad" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 1.8, -0.5, 0.3]}>
        <torusGeometry args={[1.7, 0.008, 8, 128]} />
        <meshBasicMaterial color="#0f766e" transparent opacity={0.35} />
      </mesh>
      {nodePositions.slice(0, 6).map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color={i % 2 ? "#9aa3ad" : "#0f766e"} />
        </mesh>
      ))}
    </group>
  );
}

export default function ToolGraph() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.2], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 4, 4]} intensity={30} color="#0f766e" />
      <Graph />
    </Canvas>
  );
}
