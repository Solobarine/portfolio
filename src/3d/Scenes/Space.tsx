import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import * as THREE from "three";
import { planets } from "../../Data/Planets/index";
import Stars from "./Stars";
import Nebula from "./Nebula";
import Planet from "./Planet";
import Sun from "./Sun";
import AsteroidBelt from "./AsteroidBelt";
import ShootingStar from "./ShootingStar";
import CameraRig from "./CameraRig";

type Props = {
  explore?: boolean;
  selected?: string | null;
  paused?: boolean;
  onSelect?: (name: string | null) => void;
};

const Space = ({
  explore = false,
  selected = null,
  paused = false,
  onSelect = () => {},
}: Props) => {
  const bodies = useRef<Record<string, THREE.Object3D>>({});

  return (
    <div
      className="relative isolate z-0 w-full h-screen overflow-hidden bg-black"
      style={explore ? { height: "100dvh" } : undefined}
    >
      <div className="absolute inset-0">
        <Canvas
          dpr={[1, 2]}
          // outside explore mode the page scrolls normally over the canvas
          style={{ pointerEvents: explore ? "auto" : "none" }}
          camera={{ position: [0, 12, 25], fov: 55, near: 0.1, far: 1000 }}
        >
          <Nebula />
          <Stars />
          <ShootingStar delay={1} />
          <ShootingStar delay={5} />
          <ambientLight intensity={0.25} />
          {/* decay 0 keeps the outer planets lit */}
          <pointLight
            position={[0, 0, 0]}
            intensity={3}
            decay={0}
            color="#fff2dd"
          />

          <Suspense fallback={null}>
            <Sun />
            {planets.map((planet, i) => (
              <Planet
                key={planet.name}
                {...planet}
                startAngle={i * 2.4 + 0.6}
                interactive={explore}
                selected={selected === planet.name}
                paused={paused}
                bodies={bodies}
                onSelect={onSelect}
              />
            ))}
            <Preload all />
          </Suspense>

          <AsteroidBelt paused={paused} />
          <CameraRig explore={explore} selected={selected} bodies={bodies} />
        </Canvas>
      </div>
    </div>
  );
};

export default Space;
