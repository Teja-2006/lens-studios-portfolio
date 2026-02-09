import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Camera3D() {
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = -(e.clientY / window.innerHeight - 0.5) * 2;
      targetRotation.current = { x: y * 0.4, y: x * 0.6 };
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.x +=
        (targetRotation.current.x - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y +=
        (targetRotation.current.y - groupRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={groupRef} scale={1.2}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 1.5, 1.4]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.3, 1.6, 1.3]} />
        <meshStandardMaterial
          color="#222"
          metalness={0.6}
          roughness={0.3}
          transparent
          opacity={0.5}
        />
      </mesh>

      <group position={[0, 0, 0.9]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[0.55, 0.65, 0.8, 32]} />
          <meshStandardMaterial
            color="#111"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </group>

      <group position={[0, 0, 1.35]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[0.5, 0.55, 0.3, 32]} />
          <meshStandardMaterial
            color="#1a1a1a"
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>
      </group>

      <mesh position={[0, 0, 1.52]}>
        <circleGeometry args={[0.45, 32]} />
        <meshStandardMaterial
          color="#0a0a2a"
          metalness={0.3}
          roughness={0.1}
          emissive="#1a1a4a"
          emissiveIntensity={0.3}
        />
      </mesh>

      <mesh position={[0, 0, 1.525]}>
        <ringGeometry args={[0.15, 0.42, 32]} />
        <meshStandardMaterial
          color="#111"
          metalness={0.5}
          roughness={0.2}
          transparent
          opacity={0.3}
        />
      </mesh>

      <mesh position={[0, 0, 1.527]}>
        <ringGeometry args={[0.42, 0.46, 32]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.7} roughness={0.3} />
      </mesh>

      <mesh position={[0.6, 0.85, -0.1]}>
        <boxGeometry args={[0.8, 0.35, 0.6]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>

      <mesh position={[0.6, 1.05, -0.1]}>
        <boxGeometry args={[0.25, 0.08, 0.2]} />
        <meshStandardMaterial color="#333" metalness={0.7} roughness={0.3} />
      </mesh>

      <mesh position={[-0.85, 0.6, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.3, 16]} />
        <meshStandardMaterial color="#333" metalness={0.9} roughness={0.1} />
      </mesh>

      <mesh position={[-0.85, 0.78, 0]}>
        <cylinderGeometry args={[0.12, 0.1, 0.08, 16]} />
        <meshStandardMaterial color="#222" metalness={0.9} roughness={0.1} />
      </mesh>

      <group position={[1.15, 0.2, 0]}>
        <mesh>
          <boxGeometry args={[0.15, 0.4, 0.3]} />
          <meshStandardMaterial
            color="#222"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0.03, -0.15, 0]}>
          <boxGeometry args={[0.1, 0.15, 0.25]} />
          <meshStandardMaterial
            color="#1a1a1a"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      </group>

      <mesh position={[0.4, 0.76, 0.4]}>
        <boxGeometry args={[0.35, 0.04, 0.25]} />
        <meshStandardMaterial color="#222" metalness={0.6} roughness={0.4} />
      </mesh>

      <mesh position={[0, -0.78, -0.2]}>
        <boxGeometry args={[0.6, 0.06, 0.3]} />
        <meshStandardMaterial color="#333" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}
