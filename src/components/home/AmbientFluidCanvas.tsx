"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

interface AmbientFluidCanvasProps {
  /** Subtle luminance/energy boost when a workspace item is hovered */
  isFocused?: boolean;
}

const VERTEX_SHADER = `#version 300 es
in vec2 a_position;
out vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_theme; // 0.0 = light, 1.0 = dark
uniform float u_focus; // 0.0 = idle, 1.0 = card hovered

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec2 hash22(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = dot(hash22(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0));
  float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Crisp volumetric light ribbon SDF
float ribbonLayer(vec2 uv, vec2 mouse, float t, float idx, float cursorInfluence) {
  float phase = idx * 1.45;
  float freq = 1.65 + idx * 0.28;
  float speed = 0.24 + idx * 0.05;

  // Organic wave height modulated by noise and cursor deflection
  float n = noise(vec2(uv.x * 1.2 + t * 0.18 + phase, idx * 3.1));
  float wave =
    sin(uv.x * freq + t * speed + phase) * 0.16 +
    sin(uv.x * (freq * 1.9) - t * (speed * 0.7) + phase * 2.0) * 0.065 +
    n * 0.11;

  // Vertical offset per ribbon
  float yOffset = (idx - 2.0) * 0.11;

  // Cursor gently parts/lifts the ribbon
  float dx = uv.x - mouse.x;
  float dy = uv.y - mouse.y;
  float mDist = sqrt(dx * dx + dy * dy);
  float deflect = exp(-mDist * 2.8) * (uv.y - mouse.y) * 0.22;

  float dist = abs((uv.y - yOffset) - (wave + deflect));

  // Crisp luminous core + soft volumetric aura
  float core = 0.0042 / (dist + 0.0038);
  float aura = exp(-dist * (7.5 - idx * 0.6)) * (0.45 + 0.22 * cursorInfluence);

  return clamp(core * 0.34 + aura * 0.55, 0.0, 1.8);
}

// Multi-depth drifting particle / architectural node layer
float particleLayer(vec2 uv, vec2 mouse, float t, float scale, float seedOffset) {
  vec2 p = uv * scale;
  vec2 id = floor(p);
  vec2 gv = fract(p) - 0.5;

  float rnd = hash21(id + seedOffset);
  if (rnd < 0.58) return 0.0;

  vec2 jitter = vec2(
    sin(t * (0.35 + rnd * 0.4) + rnd * 6.2831),
    cos(t * (0.30 + rnd * 0.35) + rnd * 12.566)
  ) * 0.26;

  float d = length(gv - jitter);
  float size = mix(0.025, 0.055, fract(rnd * 17.3));

  // Brighten nodes near cursor
  vec2 worldPos = (id + 0.5 + jitter) / scale;
  float mDist = length(worldPos - mouse);
  float nearMouse = exp(-mDist * 2.5);

  float dotMask = smoothstep(size, size * 0.25, d);
  float halo = exp(-d * 18.0) * 0.35;
  return (dotMask + halo) * (0.35 + 0.85 * nearMouse);
}

// Subtle perspective dot matrix
float dotMatrix(vec2 uv, vec2 mouse) {
  vec2 grid = uv * 26.0;
  vec2 gv = fract(grid) - 0.5;
  float d = length(gv);
  float mDist = length(uv - mouse);
  float mask = smoothstep(0.075, 0.02, d);
  return mask * (0.045 + 0.14 * exp(-mDist * 2.2));
}

float dither(vec2 coord) {
  float r = fract(sin(dot(coord, vec2(12.9898, 78.233))) * 43758.5453);
  return (r - 0.5) / 255.0;
}

void main() {
  vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
  vec2 uv = (v_uv - 0.5) * aspect;
  vec2 mouse = (u_mouse - 0.5) * aspect;

  // Subtle camera parallax from pointer
  vec2 parallax = mouse * 0.04;
  float t = u_time;
  float cursorInfluence = exp(-length(uv - mouse) * 2.1);

  // 1. Base atmospheric depth
  float bgGrad = smoothstep(-0.85, 0.85, uv.y - uv.x * 0.35);
  vec3 lightBg = mix(vec3(0.918, 0.937, 0.957), vec3(0.961, 0.973, 0.988), bgGrad);
  vec3 darkBg  = mix(vec3(0.043, 0.055, 0.078), vec3(0.078, 0.106, 0.161), bgGrad);

  // 2. Flowing Gemini-style volumetric light ribbons (5 layered waves)
  float r0 = ribbonLayer(uv + parallax * 0.4, mouse, t, 0.0, cursorInfluence);
  float r1 = ribbonLayer(uv + parallax * 0.7, mouse, t, 1.0, cursorInfluence);
  float r2 = ribbonLayer(uv + parallax * 1.0, mouse, t, 2.0, cursorInfluence);
  float r3 = ribbonLayer(uv + parallax * 1.3, mouse, t, 3.0, cursorInfluence);
  float r4 = ribbonLayer(uv + parallax * 1.6, mouse, t, 4.0, cursorInfluence);

  float focusBoost = 1.0 + 0.18 * u_focus;

  // Light Mode Ribbons: sculpted sky-blue, slate-azure, and crisp white-glass highlights
  vec3 lightRibbonCol =
    r0 * vec3(0.16, 0.50, 0.73) * 0.16 +
    r1 * vec3(0.22, 0.58, 0.85) * 0.22 +
    r2 * vec3(0.36, 0.67, 0.92) * 0.26 +
    r3 * vec3(0.45, 0.58, 0.88) * 0.18 +
    r4 * vec3(0.16, 0.50, 0.73) * 0.14;

  // Dark Mode Ribbons: luminous cobalt, ice-blue, and subtle indigo currents
  vec3 darkRibbonCol =
    r0 * vec3(0.12, 0.32, 0.68) * 0.45 +
    r1 * vec3(0.20, 0.50, 0.92) * 0.58 +
    r2 * vec3(0.34, 0.65, 1.00) * 0.68 +
    r3 * vec3(0.44, 0.48, 0.95) * 0.46 +
    r4 * vec3(0.18, 0.45, 0.82) * 0.38;

  // 3. Architectural dot matrix + drifting 3D micro-particles
  float matrix = dotMatrix(uv + parallax * 0.25, mouse);
  float pNear = particleLayer(uv + parallax * 1.8 + vec2(t * 0.015, -t * 0.01), mouse, t, 7.5, 11.0);
  float pFar  = particleLayer(uv + parallax * 0.8 + vec2(-t * 0.01, t * 0.008), mouse, t * 0.8, 13.0, 47.0);

  float particles = pNear * 0.65 + pFar * 0.42;

  vec3 lightScene = lightBg;
  // Blend ribbons softly into light background (glass/light-wave look)
  lightScene = mix(lightScene, vec3(0.20, 0.52, 0.78), clamp(length(lightRibbonCol) * 0.42 * focusBoost, 0.0, 0.42));
  lightScene += lightRibbonCol * 0.18 * focusBoost;
  lightScene = mix(lightScene, vec3(0.16, 0.45, 0.70), clamp(matrix * 0.75, 0.0, 0.25));
  lightScene = mix(lightScene, vec3(0.16, 0.50, 0.76), clamp(particles * 0.48, 0.0, 0.55));

  vec3 darkScene = darkBg + darkRibbonCol * focusBoost;
  darkScene += vec3(0.35, 0.62, 0.95) * matrix * 0.55;
  darkScene += vec3(0.55, 0.78, 1.00) * particles * 0.52;

  // Cursor ambient glow
  darkScene += vec3(0.22, 0.48, 0.85) * cursorInfluence * (0.08 + 0.06 * u_focus);
  lightScene = mix(lightScene, vec3(0.84, 0.91, 0.98), cursorInfluence * (0.22 + 0.10 * u_focus));

  // Subtle vignette
  float vignette = 1.0 - smoothstep(0.55, 1.45, length(uv));
  darkScene *= mix(0.78, 1.04, vignette);
  lightScene = mix(lightScene * 0.97, lightScene, vignette);

  vec3 finalColor = mix(lightScene, darkScene, u_theme);
  finalColor += dither(gl_FragCoord.xy);

  outColor = vec4(clamp(finalColor, 0.0, 1.0), 1.0);
}
`;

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

export function AmbientFluidCanvas({
  isFocused = false,
}: AmbientFluidCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const [webglSupported, setWebglSupported] = useState(true);

  const targetThemeRef = useRef(0);
  const targetFocusRef = useRef(0);

  useEffect(() => {
    targetThemeRef.current = resolvedTheme === "dark" ? 1 : 0;
  }, [resolvedTheme]);

  useEffect(() => {
    targetFocusRef.current = isFocused ? 1 : 0;
  }, [isFocused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });

    if (!gl) {
      setWebglSupported(false);
      return;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      setWebglSupported(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      setWebglSupported(false);
      return;
    }

    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      setWebglSupported(false);
      return;
    }

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uTheme = gl.getUniformLocation(program, "u_theme");
    const uFocus = gl.getUniformLocation(program, "u_focus");

    gl.useProgram(program);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const width = Math.max(1, Math.floor(window.innerWidth * dpr));
      const height = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const mouseTarget = { x: 0.5, y: 0.5 };
    const mouseCurrent = { x: 0.5, y: 0.5 };
    let currentTheme = targetThemeRef.current;
    let currentFocus = targetFocusRef.current;

    const onPointerMove = (e: PointerEvent) => {
      mouseTarget.x = e.clientX / Math.max(window.innerWidth, 1);
      mouseTarget.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let prefersReducedMotion = reducedMotionQuery.matches;

    let rafId = 0;
    let startTime = performance.now();
    let elapsedOffset = 0;
    let isHidden = document.visibilityState === "hidden";

    const renderFrame = (now: number) => {
      const elapsed = prefersReducedMotion
        ? 4.0
        : (now - startTime) * 0.001 + elapsedOffset;

      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.055;
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.055;
      currentTheme += (targetThemeRef.current - currentTheme) * 0.08;
      currentFocus += (targetFocusRef.current - currentFocus) * 0.08;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mouseCurrent.x, mouseCurrent.y);
      gl.uniform1f(uTheme, currentTheme);
      gl.uniform1f(uFocus, currentFocus);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReducedMotion && !isHidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        isHidden = true;
        elapsedOffset += (performance.now() - startTime) * 0.001;
        cancelAnimationFrame(rafId);
      } else {
        isHidden = false;
        startTime = performance.now();
        if (!prefersReducedMotion) {
          rafId = requestAnimationFrame(renderFrame);
        }
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      cancelAnimationFrame(rafId);
      if (prefersReducedMotion) {
        renderFrame(performance.now());
      } else if (!isHidden) {
        startTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotionQuery.addEventListener("change", onMotionChange);

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotionQuery.removeEventListener("change", onMotionChange);
      gl.deleteBuffer(positionBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, []);

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-primary)/12%,transparent_55%),radial-gradient(ellipse_at_bottom_left,var(--color-primary)/8%,transparent_60%)]"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
