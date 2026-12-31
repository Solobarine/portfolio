import { useLayoutEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const AsteroidBelt = ({
  count = 1400,
  inner = 7.5,
  outer = 8.4,
  paused = false,
}: {
  count?: number;
  inner?: number;
  outer?: number;
  paused?: boolean;
}) => {
  const ref = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = inner + Math.random() * (outer - inner);
      dummy.position.set(Math.cos(angle) * r, (Math.random() - 0.5) * 0.3, Math.sin(angle) * r);
      dummy.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      dummy.scale.setScalar(0.012 + Math.pow(Math.random(), 4) * 0.06);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count, inner, outer]);

  useFrame((_, delta) => {
    if (ref.current && !paused) ref.current.rotation.y -= delta * 0.02;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#8d8378" roughness={1} />
    </instancedMesh>
  );
};

export default AsteroidBelt;
