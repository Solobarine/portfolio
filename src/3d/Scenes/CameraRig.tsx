import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { planets } from "../../Data/Planets/index";

const CameraRig = ({
  explore,
  selected,
  bodies,
}: {
  explore: boolean;
  selected: string | null;
  bodies: React.MutableRefObject<Record<string, THREE.Object3D>>;
}) => {
  const controls = useRef<any>(null);
  const camera = useThree((s) => s.camera);
  const portrait = useThree((s) => s.size.width < s.size.height);
  const flight = useRef({
    t: 1,
    from: new THREE.Vector3(),
    fromOffset: new THREE.Vector3(),
  });
  const goal = useRef(new THREE.Vector3());
  const offset = useRef(new THREE.Vector3());

  // start a new flight whenever the destination changes
  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    flight.current.t = 0;
    flight.current.from.copy(c.target);
    flight.current.fromOffset.copy(camera.position).sub(c.target);
  }, [selected, explore, portrait, camera]);

  useFrame((_, delta) => {
    const c = controls.current;
    if (!c) return;
    const f = flight.current;
    const body = selected ? bodies.current[selected] : undefined;
    const data = planets.find((p) => p.name === selected);

    if (body) body.getWorldPosition(goal.current);
    else goal.current.set(0, 0, 0);

    if (f.t < 1) {
      f.t = Math.min(1, f.t + delta / 1.6);
      const k = f.t * f.t * (3 - 2 * f.t);
      if (data) {
        const distance = Math.max(data.size * (data.ring ? 7 : 5), 1.4);
        // view from the sunlit side, slightly above and off to one side
        offset.current.copy(goal.current).normalize().multiplyScalar(-1);
        offset.current.applyAxisAngle(THREE.Object3D.DEFAULT_UP, 0.7);
        offset.current.y = 0.35;
        offset.current.setLength(distance * (portrait ? 1.6 : 1));
      } else {
        offset.current.set(0, 12, 25).multiplyScalar(portrait ? 1.8 : 1);
      }
      offset.current.lerpVectors(f.fromOffset, offset.current, k);
      c.target.lerpVectors(f.from, goal.current, k);
      camera.position.copy(c.target).add(offset.current);
    } else if (body) {
      // follow the planet while keeping whatever angle the visitor chose
      offset.current.copy(camera.position).sub(c.target);
      c.target.copy(goal.current);
      camera.position.copy(c.target).add(offset.current);
    }
    c.update();
  });

  return (
    <OrbitControls
      ref={controls}
      enableDamping
      enablePan={false}
      enableRotate={explore}
      enableZoom={explore}
      minDistance={selected ? 1 : 5}
      maxDistance={70}
      autoRotate={!explore}
      autoRotateSpeed={0.25}
    />
  );
};

export default CameraRig;
