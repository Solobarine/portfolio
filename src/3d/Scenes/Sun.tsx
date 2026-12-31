import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { sun } from "../../Data/Planets";

const surfaceVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// slowly warps the texture so the surface looks like it is boiling
const surfaceFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vec2 warp = vec2(
      sin(vUv.y * 24.0 + uTime * 0.7),
      cos(vUv.x * 30.0 + uTime * 0.5)
    ) * 0.008;
    vec3 a = texture2D(uMap, vUv + warp).rgb;
    vec3 b = texture2D(uMap, vUv * 2.0 - warp + vec2(uTime * 0.004, 0.0)).rgb;
    gl_FragColor = vec4(a * (0.8 + b * 0.8), 1.0);
  }
`;

const coronaVertex = surfaceVertex;

const coronaFragment = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    float a = atan(p.y, p.x);
    float rays = 0.85 + 0.15 * sin(a * 9.0 + uTime * 0.6) * sin(a * 5.0 - uTime * 0.4);
    // the sun's edge sits at r = 1/3
    float glow = pow(clamp(1.0 - (r - 0.3) / 0.7, 0.0, 1.0), 3.0) * rays;
    gl_FragColor = vec4(1.0, 0.55, 0.15, glow * 0.85);
  }
`;

const Sun = () => {
  const texture = useTexture(sun.map, (t) => {
    const tex = t as THREE.Texture;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.needsUpdate = true;
  }) as THREE.Texture;
  const ball = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(() => ({ uMap: { value: texture }, uTime: { value: 0 } }), [texture]);
  const corona = useMemo(() => ({ uTime: { value: 0 } }), []);
  const surface = useRef<THREE.ShaderMaterial>(null);
  const halo = useRef<THREE.ShaderMaterial>(null);

  useFrame(({ clock }, delta) => {
    if (ball.current) ball.current.rotation.y += delta * 0.04;
    if (surface.current) surface.current.uniforms.uTime.value = clock.elapsedTime;
    if (halo.current) halo.current.uniforms.uTime.value = clock.elapsedTime;
  });

  return (
    <group>
      <mesh ref={ball}>
        <sphereGeometry args={[sun.size, 64, 64]} />
        <shaderMaterial ref={surface} uniforms={uniforms} vertexShader={surfaceVertex} fragmentShader={surfaceFragment} />
      </mesh>
      <Billboard>
        <mesh raycast={() => null}>
          <planeGeometry args={[sun.size * 6, sun.size * 6]} />
          <shaderMaterial
            ref={halo}
            uniforms={corona}
            vertexShader={coronaVertex}
            fragmentShader={coronaFragment}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </Billboard>
    </group>
  );
};

export default Sun;
