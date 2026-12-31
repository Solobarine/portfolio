import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertex = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uDpr;
  varying vec3 vColor;
  varying float vTwinkle;
  void main() {
    vColor = aColor;
    vTwinkle = 0.75 + 0.25 * sin(uTime * 1.5 + aPhase);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uDpr;
    gl_Position = projectionMatrix * mv;
  }
`;

const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vTwinkle;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(vColor, a * vTwinkle);
  }
`;

const PALETTE = ["#ffffff", "#cfe0ff", "#9fc0ff", "#fff1d6", "#ffd0a1"];

function makeStars(count: number) {
  const position = new Float32Array(count * 3);
  const color = new Float32Array(count * 3);
  const size = new Float32Array(count);
  const phase = new Float32Array(count);
  const v = new THREE.Vector3();
  const c = new THREE.Color();
  const bandTilt = new THREE.Euler(0.5, 0, 0.35);

  for (let i = 0; i < count; i++) {
    v.randomDirection();
    // 40% of stars are squashed into a band, like the Milky Way
    if (i < count * 0.4) {
      v.y *= 0.12 + Math.random() * 0.15;
      v.normalize().applyEuler(bandTilt);
    }
    v.multiplyScalar(80 + Math.random() * 90);
    v.toArray(position, i * 3);
    c.set(PALETTE[Math.floor(Math.random() * PALETTE.length)]);
    c.toArray(color, i * 3);
    // mostly tiny, a few bright ones
    size[i] = 1 + Math.pow(Math.random(), 8) * 4;
    phase[i] = Math.random() * Math.PI * 2;
  }
  return { position, color, size, phase };
}

const Stars = ({ count = 7000 }: { count?: number }) => {
  const data = useMemo(() => makeStars(count), [count]);
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uDpr: { value: 1 } }), []);

  useFrame(({ clock, gl }) => {
    if (!material.current) return;
    material.current.uniforms.uTime.value = clock.elapsedTime;
    material.current.uniforms.uDpr.value = gl.getPixelRatio();
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.position, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[data.color, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[data.size, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[data.phase, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertex}
        fragmentShader={fragment}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export default Stars;
