import * as THREE from "three";

const vertex = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragment = /* glsl */ `
  varying vec3 vDir;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.1; a *= 0.5; }
    return v;
  }

  void main() {
    vec3 d = normalize(vDir);
    float n1 = fbm(d * 2.5);
    float n2 = fbm(d * 4.0 + 7.3);
    float band = exp(-pow(dot(d, normalize(vec3(-0.3, 0.85, -0.42))) * 3.0, 2.0));

    vec3 col = vec3(0.004, 0.006, 0.016);
    col += vec3(0.10, 0.04, 0.20) * pow(n1, 3.0) * 1.4;
    col += vec3(0.01, 0.10, 0.18) * pow(n2, 3.5) * 1.6;
    col += vec3(0.16, 0.13, 0.20) * band * pow(fbm(d * 6.0), 2.0);
    col *= 1.0 - 0.6 * band * smoothstep(0.5, 0.75, fbm(d * 9.0 + 3.0)); // dust lanes

    gl_FragColor = vec4(col, 1.0);
  }
`;

const Nebula = () => (
  <mesh renderOrder={-1}>
    <sphereGeometry args={[300, 48, 48]} />
    <shaderMaterial
      vertexShader={vertex}
      fragmentShader={fragment}
      side={THREE.BackSide}
      depthWrite={false}
    />
  </mesh>
);

export default Nebula;
