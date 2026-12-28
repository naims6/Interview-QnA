"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

interface AmbientFluidCanvasProps {
  /** Subtle elevation/focus shift when a workspace item is hovered */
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

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    value += amp * noise(p);
    p = rot * p * 1.95;
    amp *= 0.5;
  }
  return value;
}

float dither(vec2 coord) {
  float r = fract(sin(dot(coord, vec2(12.9898, 78.233))) * 43758.5453);
  return (r - 0.5) / 255.0;
}

void main() {
  vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
  vec2 uv = (v_uv - 0.5) * aspect;
  vec2 mouse = (u_mouse - 0.5) * aspect;

  float t = u_time * 0.018;

  // Calm, slow-breathing organic terrain elevation
  vec2 p = uv * 1.25 + vec2(t * 0.30, -t * 0.18);
  vec2 warp = vec2(
    fbm(p + vec2(1.4, 2.9)),
    fbm(p + vec2(6.2, 4.1) - t * 0.12)
  );
  float elevation = fbm(p + warp * 0.58);

  // Ultra-gentle, damped cursor presence (no fast ripples)
  float mDist = length(uv - mouse);
  float dome = exp(-mDist * mDist * 2.4) * (0.055 + 0.025 * u_focus);
  elevation += dome;

  // Anti-aliased 1px architectural contour lines via screen-space derivatives
  float majorFreq = 10.0;
  float minorFreq = 20.0;

  float majorField = elevation * majorFreq;
  float majorDist = abs(fract(majorField - 0.5) - 0.5) / max(fwidth(majorField), 0.0001);
  float majorLine = 1.0 - smoothstep(0.0, 1.35, majorDist);

  float minorField = elevation * minorFreq;
  float minorDist = abs(fract(minorField - 0.5) - 0.5) / max(fwidth(minorField), 0.0001);
  float minorLine = (1.0 - smoothstep(0.0, 1.25, minorDist)) * 0.25;

  float contour = clamp(majorLine + minorLine, 0.0, 1.0);

  // Softly quiet the center workspace area & outer edges for maximum readability
  float edgeFade = 1.0 - smoothstep(0.45, 1.35, length(uv));
  float centerQuiet = smoothstep(0.18, 0.65, length(uv * vec2(1.0, 0.85)));
  float visibilityMask = mix(0.45, 1.0, centerQuiet) * mix(0.65, 1.0, edgeFade);
  float cursorHighlight = exp(-mDist * 2.0);

  // Light Mode: crisp alabaster paper + quiet slate/cobalt hairlines
  vec3 lightBase = mix(
    vec3(0.933, 0.945, 0.953), // #eef1f3
    vec3(0.969, 0.976, 0.984), // #f7f9fb
    smoothstep(-0.6, 0.7, uv.y - uv.x * 0.3)
  );
  vec3 lightInk = mix(
    vec3(0.785, 0.815, 0.845),
    vec3(0.161, 0.502, 0.725), // #2980b9 accent near cursor
    cursorHighlight * (0.35 + 0.15 * u_focus)
  );
  float lightLineStrength = (0.26 + 0.18 * cursorHighlight) * visibilityMask;
  vec3 lightScene = mix(lightBase, lightInk, contour * lightLineStrength);
  lightScene = mix(lightScene, vec3(0.988, 0.992, 0.996), cursorHighlight * 0.10);

  // Dark Mode: matte obsidian-slate + quiet graphite/ice hairlines
  vec3 darkBase = mix(
    vec3(0.067, 0.075, 0.090), // #111317
    vec3(0.088, 0.102, 0.128), // #161a21
    smoothstep(-0.6, 0.7, uv.y - uv.x * 0.3)
  );
  vec3 darkInk = mix(
    vec3(0.195, 0.225, 0.275),
    vec3(0.345, 0.651, 1.000), // #58a6ff accent near cursor
    cursorHighlight * (0.35 + 0.15 * u_focus)
  );
  float darkLineStrength = (0.30 + 0.20 * cursorHighlight) * visibilityMask;
  vec3 darkScene = mix(darkBase, darkInk, contour * darkLineStrength);
  darkScene += vec3(0.345, 0.651, 1.000) * cursorHighlight * (0.018 + 0.012 * u_focus);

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
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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

      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.012;
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.012;
      currentTheme += (targetThemeRef.current - currentTheme) * 0.08;
      currentFocus += (targetFocusRef.current - currentFocus) * 0.04;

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
        className="pointer-events-none fixed inset-0 z-0 bg-background"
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
