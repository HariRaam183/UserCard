import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";

export default function Card3D() {
  return (
    <Canvas style={{ height: 120 }}>
      <ambientLight />
      <Float>
        <mesh>
          <boxGeometry args={[1.5,1,0.2]} />
          <meshStandardMaterial color="#6366f1" />
        </mesh>
      </Float>
    </Canvas>
  );
}
