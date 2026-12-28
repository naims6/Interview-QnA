"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export interface BackgroundProps {
  /** Subtle ambient lift when a workspace card is hovered */
  isFocused?: boolean;
  className?: string;
}

const VERTEX_SHADER = `#version 300 es
precision highp float;

in vec3 a_position;

uniform mat4 u_proj;
uniform float u_time;
uniform vec2 u_mouse; // -1..1 damped cursor offset
uniform float u_focus;

out vec3 v_normal;
out vec3 v_worldPos;
out float v_disp;

// 3D Simplex Noise (Ashima Arts)
vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 1.0 / 7.0;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

mat3 rotateY(float a) {
  float c = cos(a), s = sin(a);
  return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
}

mat3 rotateX(float a) {
  float c = cos(a), s = sin(a);
  return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
}

vec3 displace(vec3 p, float t) {
  float n1 = snoise(p * 0.85 + vec3(t * 0.16, -t * 0.12, t * 0.08));
  float n2 = snoise(p * 1.45 - vec3(t * 0.10, t * 0.12, -t * 0.07)) * 0.28;
  float d = (n1 + n2) * (0.13 + 0.015 * u_focus);
  return p * (1.0 + d);
}

void main() {
  float t = u_time;

  // Ultra-calm rotation + gentle damped mouse tilt
  mat3 rot = rotateY(t * 0.06 + u_mouse.x * 0.08) * rotateX(u_mouse.y * 0.06 + 0.16);
  vec3 basePos = rot * a_position;

  // Displace vertex + compute smooth normal via small tangent offsets
  vec3 displaced = displace(basePos, t);
  float eps = 0.02;
  vec3 tangent1 = normalize(cross(basePos, abs(basePos.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 tangent2 = normalize(cross(basePos, tangent1));
  vec3 p1 = displace(normalize(basePos + tangent1 * eps), t);
  vec3 p2 = displace(normalize(basePos + tangent2 * eps), t);
  vec3 n = normalize(cross(p1 - displaced, p2 - displaced));

  // Keep outward orientation
  if (dot(n, displaced) < 0.0) n = -n;

  v_normal = n;
  v_disp = length(displaced) - 1.0;

  // Ultra-subtle parallax shift with mouse
  vec3 worldPos = displaced * 1.48 + vec3(u_mouse.x * 0.06, -u_mouse.y * 0.04, -3.55);
  v_worldPos = worldPos;

  gl_Position = u_proj * vec4(worldPos, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec3 v_normal;
in vec3 v_worldPos;
in float v_disp;

uniform float u_theme; // 0.0 = light, 1.0 = dark
uniform float u_focus;

out vec4 outColor;

void main() {
  vec3 N = normalize(v_normal);
  vec3 V = normalize(-v_worldPos);

  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);
  float rim = smoothstep(0.15, 0.95, fresnel);

  // Soft directional key + fill lights
  vec3 L1 = normalize(vec3(-0.7, 0.8, 0.6));
  vec3 L2 = normalize(vec3(0.8, -0.5, 0.4));
  float diff1 = max(dot(N, L1), 0.0);
  float diff2 = max(dot(N, L2), 0.0);

  // Soft, airy Gemini-inspired palette (never deep or oversaturated)
  vec3 blueLight = vec3(0.576, 0.773, 0.992);   // #93c5fd soft sky
  vec3 violetLight = vec3(0.769, 0.710, 0.992); // #c4b5fd soft lavender
  vec3 tealLight = vec3(0.600, 0.965, 0.894);   // #99f6e4 whisper aqua
  vec3 paperBase = vec3(0.961, 0.969, 0.980);   // #f5f7fa alabaster

  vec3 blueDark = vec3(0.376, 0.647, 0.980);    // #60a5fa
  vec3 violetDark = vec3(0.506, 0.549, 0.973);  // #818cf8
  vec3 tealDark = vec3(0.176, 0.831, 0.749);    // #2dd4bf
  vec3 obsidianBase = vec3(0.086, 0.098, 0.129); // #161921

  // Smooth color blend across surface normal & displacement
  float blendA = smoothstep(-0.65, 0.65, N.x + v_disp * 1.2);
  float blendB = smoothstep(-0.55, 0.65, N.y - N.z * 0.35);

  vec3 lightSurf = mix(blueLight, violetLight, blendA);
  lightSurf = mix(lightSurf, tealLight, blendB * 0.38);
  vec3 lightCol = mix(paperBase, lightSurf, 0.28 + 0.24 * diff1 + 0.12 * diff2);
  lightCol = mix(lightCol, vec3(0.992, 0.996, 1.0), rim * (0.55 + 0.08 * u_focus));

  vec3 darkSurf = mix(blueDark, violetDark, blendA);
  darkSurf = mix(darkSurf, tealDark, blendB * 0.34);
  vec3 darkCol = mix(obsidianBase, darkSurf, 0.12 + 0.20 * diff1 + 0.10 * diff2);
  darkCol += darkSurf * rim * (0.20 + 0.06 * u_focus);

  vec3 finalCol = mix(lightCol, darkCol, u_theme);

  // Soft, translucent silhouette so UI cards remain clean and legible
  float alpha = mix(0.18, 0.52, smoothstep(0.05, 0.75, max(dot(N, V), 0.0))) + rim * 0.14;
  alpha = clamp(alpha, 0.0, 0.62);

  outColor = vec4(finalCol, alpha);
}
`;

function createSphereGeometry(
  latSegments: number,
  lonSegments: number
): { positions: Float32Array; indices: Uint16Array } {
  const positions: number[] = [];
  const indices: number[] = [];

  for (let lat = 0; lat <= latSegments; lat++) {
    const theta = (lat * Math.PI) / latSegments;
    const sinTheta = Math.sin(theta);
    const cosTheta = Math.cos(theta);

    for (let lon = 0; lon <= lonSegments; lon++) {
      const phi = (lon * 2 * Math.PI) / lonSegments;
      const x = Math.cos(phi) * sinTheta;
      const y = cosTheta;
      const z = Math.sin(phi) * sinTheta;
      positions.push(x, y, z);
    }
  }

  for (let lat = 0; lat < latSegments; lat++) {
    for (let lon = 0; lon < lonSegments; lon++) {
      const first = lat * (lonSegments + 1) + lon;
      const second = first + lonSegments + 1;
      indices.push(first, second, first + 1);
      indices.push(second, second + 1, first + 1);
    }
  }

  return {
    positions: new Float32Array(positions),
    indices: new Uint16Array(indices),
  };
}

function perspectiveMatrix(
  fovRad: number,
  aspect: number,
  near: number,
  far: number
): Float32Array {
  const f = 1.0 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * WebGL2 3D morphing organic sphere inspired by Codrops DecorativeBackgrounds #5
 * with Gemini-toned shading and gentle damped mouse movement.
 */
export function WebGLBackground({
  isFocused = false,
  className,
}: BackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();

  const themeTargetRef = useRef(0);
  const focusTargetRef = useRef(0);

  useEffect(() => {
    themeTargetRef.current = resolvedTheme === "dark" ? 1 : 0;
  }, [resolvedTheme]);

  useEffect(() => {
    focusTargetRef.current = isFocused ? 1 : 0;
  }, [isFocused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    const { positions, indices } = createSphereGeometry(64, 96);

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 3, gl.FLOAT, false, 0, 0);

    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

    const uProj = gl.getUniformLocation(program, "u_proj");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uTheme = gl.getUniformLocation(program, "u_theme");
    const uFocus = gl.getUniformLocation(program, "u_focus");

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let width = 1;
    let height = 1;
    let proj = perspectiveMatrix(Math.PI / 4, 1, 0.1, 20);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(window.innerWidth * dpr));
      height = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      proj = perspectiveMatrix(Math.PI / 4, width / height, 0.1, 20);
    };

    resize();
    window.addEventListener("resize", resize);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let currentTheme = themeTargetRef.current;
    let currentFocus = focusTargetRef.current;

    const handlePointerMove = (e: PointerEvent) => {
      if (window.innerWidth <= 0 || window.innerHeight <= 0) return;
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      const elapsed = reducedMotion ? 0 : (now - startTime) * 0.00009;

      currentMouseX += (targetMouseX - currentMouseX) * 0.025;
      currentMouseY += (targetMouseY - currentMouseY) * 0.025;
      currentTheme += (themeTargetRef.current - currentTheme) * 0.08;
      currentFocus += (focusTargetRef.current - currentFocus) * 0.08;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      gl.useProgram(program);
      gl.bindVertexArray(vao);

      gl.uniformMatrix4fv(uProj, false, proj);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, currentMouseX, currentMouseY);
      gl.uniform1f(uTheme, currentTheme);
      gl.uniform1f(uFocus, currentFocus);

      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      gl.deleteBuffer(ibo);
      gl.deleteBuffer(vbo);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background",
        className
      )}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
