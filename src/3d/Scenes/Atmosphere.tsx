import { useMemo } from "react";
import * as THREE from "three";

const vertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uStrength;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    // drawn on the back faces: brightest at the planet's edge, fading outwards
    float d = clamp(-dot(vNormal, vView), 0.0, 1.0);
    gl_FragColor = vec4(uColor, pow(d, 2.0) * uStrength);
  }
`;

const Atmosphere = ({
  radius,
  color,
  scale = 1.18,
  strength = 2.2,
}: {
  radius: number;
  color: string;
  scale?: number;
  strength?: number;
}) => {
  const uniforms = useMemo(
    () => ({ uColor: { value: new THREE.Color(color) }, uStrength: { value: strength } }),
    [color, strength],
  );

  return (
    <mesh scale={scale} raycast={() => null}>
      <sphereGeometry args={[radius, 48, 48]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertex}
        fragmentShader={fragment}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
};

export default Atmosphere;
