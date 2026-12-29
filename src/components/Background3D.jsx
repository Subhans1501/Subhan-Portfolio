import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import * as maath from 'maath/random/dist/maath-random.esm';

function SiliconConstellation() {
  const groupRef = useRef();

  const nodes = useMemo(() => {
    return maath.inSphere(new Float32Array(140 * 3), { radius: 11 });
  }, []);

  const linePositions = useMemo(() => {
    const coords = [];
    const threshold = 2.65;
    const count = nodes.length / 3;

    for (let i = 0; i < count; i++) {
      const x1 = nodes[i * 3];
      const y1 = nodes[i * 3 + 1];
      const z1 = nodes[i * 3 + 2];
      for (let j = i + 1; j < count; j++) {
        const dx = x1 - nodes[j * 3];
        const dy = y1 - nodes[j * 3 + 1];
        const dz = z1 - nodes[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < threshold * threshold) {
          coords.push(x1, y1, z1, nodes[j * 3], nodes[j * 3 + 1], nodes[j * 3 + 2]);
        }
      }
    }
    return new Float32Array(coords);
  }, [nodes]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.x -= delta / 75;
      groupRef.current.rotation.y -= delta / 48;
    }
  });

  return (
    <group ref={groupRef}>
      <Points positions={nodes} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#f59e0b"
          size={0.11}
          sizeAttenuation
          depthWrite={false}
          opacity={0.45}
          blending={THREE.AdditiveBlending}
        />
      </Points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.075}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

function detectWebGL() {
  if (typeof window === 'undefined') return false;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
  } catch {
    return false;
  }
}

export default function Background3D() {
  const [canRender3D] = useState(detectWebGL);

  if (!canRender3D) return null;

  return (
    <div className="ambient-canvas-wrap" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 16], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      >
        <fog attach="fog" args={['#06090f', 12, 27]} />
        <SiliconConstellation />
      </Canvas>
    </div>
  );
}
