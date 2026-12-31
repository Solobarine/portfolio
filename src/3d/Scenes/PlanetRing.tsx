import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";

const vertex = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Maps the texture strip from the inner edge to the outer edge.
// (ringGeometry's default UVs are flat, which smears ring textures.)
const fragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uTint;
  uniform float uInner;
  uniform float uOuter;
  varying vec3 vPos;
  void main() {
    float t = clamp((length(vPos.xy) - uInner) / (uOuter - uInner), 0.0, 1.0);
    vec3 tex = texture2D(uMap, vec2(t, 0.5)).rgb;
    float lum = dot(tex, vec3(0.299, 0.587, 0.114));
    float bands = 0.75 + 0.25 * sin(t * 70.0) * sin(t * 23.0);
    float edge = smoothstep(0.0, 0.06, t) * smoothstep(1.0, 0.94, t);
    // the tint keeps the ring visible even when the texture is very dark
    vec3 color = mix(uTint * bands, tex * 1.4, smoothstep(0.05, 0.6, lum));
    float alpha = clamp(0.45 + lum, 0.0, 0.95) * bands * edge;
    gl_FragColor = vec4(color, alpha);
  }
`;

// used until the image loads, or for good if it can't: the ring is then plain tint
const BLANK = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
BLANK.needsUpdate = true;

const PlanetRing = ({
  map,
  inner,
  outer,
  tint,
}: {
  map: string;
  inner: number;
  outer: number;
  tint: string;
}) => {
  // loaded by hand: useTexture throws on a missing file and takes the scene down
  const [texture, setTexture] = useState<THREE.Texture>(BLANK);

  useEffect(() => {
    let active = true;
    new THREE.TextureLoader().load(
      map,
      (loaded) => active && setTexture(loaded),
      undefined,
      () =>
        console.warn(`Ring texture not found: ${map}. Using a plain colour.`),
    );
    return () => {
      active = false;
    };
  }, [map]);

  const uniforms = useMemo(
    () => ({
      uMap: { value: texture },
      uTint: { value: new THREE.Color(tint).convertLinearToSRGB() },
      uInner: { value: inner },
      uOuter: { value: outer },
    }),
    [texture, tint, inner, outer],
  );

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} raycast={() => null}>
      <ringGeometry args={[inner, outer, 128]} />
      <shaderMaterial
        key={texture.uuid}
        uniforms={uniforms}
        vertexShader={vertex}
        fragmentShader={fragment}
        side={THREE.DoubleSide}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
};

export default PlanetRing;
