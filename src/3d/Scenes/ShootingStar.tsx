import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const UP = new THREE.Vector3(0, 1, 0);

const ShootingStar = ({ delay = 0 }: { delay?: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  const state = useRef({ wait: delay, life: 0 });
  const start = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const mesh = ref.current;
    if (!mesh) return;
    const s = state.current;

    if (s.wait > 0) {
      s.wait -= delta;
      mesh.visible = false;
      if (s.wait <= 0) {
        start.set((Math.random() - 0.5) * 60, 8 + Math.random() * 16, -20 - Math.random() * 20);
        dir.set(Math.random() - 0.5, -0.3 - Math.random() * 0.4, Math.random() * 0.3).normalize();
        mesh.quaternion.setFromUnitVectors(UP, dir);
        s.life = 0;
      }
      return;
    }

    s.life += delta;
    mesh.visible = true;
    mesh.position.copy(start).addScaledVector(dir, s.life * 35);
    (mesh.material as THREE.MeshBasicMaterial).opacity = Math.sin(Math.min(s.life, 1) * Math.PI);
    if (s.life >= 1) s.wait = 3 + Math.random() * 8;
  });

  return (
    <mesh ref={ref} visible={false}>
      {/* a cone: thick bright head, thin tail */}
      <cylinderGeometry args={[0.05, 0, 3, 6]} />
      <meshBasicMaterial color="#dff1ff" transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
};

export default ShootingStar;
