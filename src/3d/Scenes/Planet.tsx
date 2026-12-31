import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html, Line, useCursor, useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { PlanetData } from "../../Data/Planets/index";
import Atmosphere from "./Atmosphere";
import PlanetRing from "./PlanetRing";

const SPEED = 0.2; // overall orbit speed

type Props = PlanetData & {
  startAngle: number;
  interactive: boolean;
  selected: boolean;
  paused: boolean;
  bodies: React.MutableRefObject<Record<string, THREE.Object3D>>;
  onSelect: (name: string) => void;
};

const Planet = ({
  name,
  size,
  map,
  bump,
  orbitRadius,
  speedFactor,
  tilt,
  spin,
  atmosphere,
  ring,
  moon,
  startAngle,
  interactive,
  selected,
  paused,
  bodies,
  onSelect,
}: Props) => {
  const group = useRef<THREE.Group>(null);
  const surface = useRef<THREE.Mesh>(null);
  const moonPivot = useRef<THREE.Group>(null);
  // a ref, not state: changing it every frame must not re-render React
  const angle = useRef(startAngle);
  const [hovered, setHovered] = useState(false);
  useCursor(hovered && interactive);

  const textures = useTexture(bump ? [map, bump] : [map], (loaded) => {
    const list = Array.isArray(loaded) ? loaded : [loaded];
    list[0].colorSpace = THREE.SRGBColorSpace;
    list[0].anisotropy = 16;
  });

  const orbit = useMemo(
    () =>
      Array.from({ length: 129 }, (_, i) => {
        const a = (i / 128) * Math.PI * 2;
        return [Math.cos(a) * orbitRadius, 0, Math.sin(a) * orbitRadius] as [
          number,
          number,
          number,
        ];
      }),
    [orbitRadius],
  );

  // let the camera find this planet
  useEffect(() => {
    if (group.current) bodies.current[name] = group.current;
  }, [bodies, name]);

  useFrame((_, delta) => {
    if (!paused) angle.current += delta * speedFactor * SPEED;
    group.current?.position.set(
      Math.cos(angle.current) * orbitRadius,
      0,
      -Math.sin(angle.current) * orbitRadius,
    );
    if (surface.current) surface.current.rotation.y += delta * spin;
    if (moonPivot.current && !paused)
      moonPivot.current.rotation.y += delta * 0.8;
  });

  const select = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (interactive && e.delta < 6) onSelect(name); // ignore drags
  };

  return (
    <>
      <Line
        points={orbit}
        color={selected || hovered ? "#38bdf8" : "#8aa4c8"}
        lineWidth={1}
        transparent
        opacity={selected || hovered ? 0.7 : 0.16}
      />

      <group ref={group}>
        <group rotation={[0, 0, tilt]}>
          <mesh ref={surface}>
            <sphereGeometry args={[size, 64, 64]} />
            <meshStandardMaterial
              map={textures[0]}
              bumpMap={textures[1] ?? null}
              bumpScale={0.6}
              roughness={0.9}
            />
          </mesh>
          {ring && (
            <PlanetRing
              map={ring.map}
              tint={ring.tint}
              inner={size * ring.inner}
              outer={size * ring.outer}
            />
          )}
        </group>

        {atmosphere && <Atmosphere radius={size} color={atmosphere} />}

        {moon && (
          <group ref={moonPivot}>
            <mesh position={[size * 2.3, 0.05, 0]}>
              <sphereGeometry args={[size * 0.27, 24, 24]} />
              <meshStandardMaterial color="#b9b9b9" roughness={1} />
            </mesh>
          </group>
        )}

        {/* larger invisible target so small planets are easy to tap */}
        <mesh
          onClick={select}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[Math.max(size * 1.3, 0.45), 16, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        {interactive && !selected && (
          <Html position={[0, size + 0.35, 0]} center zIndexRange={[10, 0]}>
            <button
              onClick={() => onSelect(name)}
              className="whitespace-nowrap rounded-full bg-black/50 px-2 py-0.5 text-xs text-white/80 hover:text-sky-300"
            >
              {name}
            </button>
          </Html>
        )}
      </group>
    </>
  );
};

export default Planet;
