import React, { useEffect, useRef } from 'react';
import { Mesh, Program, Renderer, Triangle } from 'ogl';

export interface LightPillarProps {
  topColor?: string;
  bottomColor?: string;
  intensity?: number;
  rotationSpeed?: number;
  glowAmount?: number;
  pillarWidth?: number;
  pillarHeight?: number;
  noiseIntensity?: number;
  className?: string;
}

const hexToRgb = (hex: string): [number, number, number] => {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex.trim());
  if (!m) return [0.22, 0.74, 0.97];
  return [
    parseInt(m[1], 16) / 255,
    parseInt(m[2], 16) / 255,
    parseInt(m[3], 16) / 255,
  ];
};

const VERTEX = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT = `
precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uTopColor;
uniform vec3 uBottomColor;
uniform float uIntensity;
uniform float uGlowAmount;
uniform float uPillarWidth;
uniform float uPillarHeight;
uniform float uNoiseIntensity;

varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 centered = (uv - 0.5) * vec2(aspect, 1.0);

  // Subtle breathing volumetric column + diagonal cinema stage sweep
  float sway = sin(uTime * 0.35 + centered.y * 1.4) * 0.06;
  float xDist = abs(centered.x - sway - centered.y * 0.14);

  float beamCore = exp(-pow(xDist / max(uPillarWidth * 0.18, 0.05), 2.0));
  float beamHalo = exp(-pow(xDist / max(uPillarWidth * 0.52, 0.12), 2.0)) * uGlowAmount;

  float verticalFade = smoothstep(0.0, uPillarHeight, 1.0 - abs(uv.y - 0.45));
  float horizonGlow = exp(-pow((uv.y - 0.12) * 3.2, 2.0)) * 0.35;

  float n = noise(uv * vec2(3.5, 6.0) + vec2(uTime * 0.08, -uTime * 0.12));
  float shimmer = 0.85 + 0.15 * n;

  float field = (beamCore * 0.55 + beamHalo + horizonGlow) * verticalFade * shimmer;
  vec3 col = mix(uBottomColor, uTopColor, clamp(uv.y * 1.15, 0.0, 1.0));
  col *= field * uIntensity;

  // Fine dither grain to prevent 8-bit gradient banding
  float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * uNoiseIntensity;
  col = max(col + grain, 0.0);

  gl_FragColor = vec4(col, clamp(field * uIntensity, 0.0, 1.0));
}
`;

export const LightPillar: React.FC<LightPillarProps> = ({
  topColor = '#38bdf8',
  bottomColor = '#f59e0b',
  intensity = 0.45,
  rotationSpeed = 0.35,
  glowAmount = 0.45,
  pillarWidth = 2.4,
  pillarHeight = 0.78,
  noiseIntensity = 0.025,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetTopRef = useRef(hexToRgb(topColor));
  const targetBottomRef = useRef(hexToRgb(bottomColor));
  const currentTopRef = useRef<[number, number, number]>(hexToRgb(topColor));
  const currentBottomRef = useRef<[number, number, number]>(hexToRgb(bottomColor));

  useEffect(() => {
    targetTopRef.current = hexToRgb(topColor);
    targetBottomRef.current = hexToRgb(bottomColor);
  }, [topColor, bottomColor]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: Renderer | null = null;
    let rafId = 0;

    try {
      renderer = new Renderer({
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 1.75),
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    gl.canvas.style.display = 'block';
    container.appendChild(gl.canvas);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: VERTEX,
      fragment: FRAGMENT,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [container.clientWidth || 1, container.clientHeight || 1] },
        uTopColor: { value: currentTopRef.current },
        uBottomColor: { value: currentBottomRef.current },
        uIntensity: { value: intensity },
        uGlowAmount: { value: glowAmount },
        uPillarWidth: { value: pillarWidth },
        uPillarHeight: { value: pillarHeight },
        uNoiseIntensity: { value: noiseIntensity },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      program.uniforms.uResolution.value = [w, h];
    };
    resize();
    window.addEventListener('resize', resize);

    const startTime = performance.now();
    const renderLoop = (now: number) => {
      rafId = requestAnimationFrame(renderLoop);
      const elapsed = ((now - startTime) / 1000) * rotationSpeed;
      program.uniforms.uTime.value = elapsed;

      // Smoothly lerp stage lighting colors across Acts
      const lerpFactor = 0.04;
      for (let i = 0; i < 3; i++) {
        currentTopRef.current[i] += (targetTopRef.current[i] - currentTopRef.current[i]) * lerpFactor;
        currentBottomRef.current[i] += (targetBottomRef.current[i] - currentBottomRef.current[i]) * lerpFactor;
      }

      renderer?.render({ scene: mesh });
    };
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [intensity, rotationSpeed, glowAmount, pillarWidth, pillarHeight, noiseIntensity]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(ellipse 65% 55% at 50% 42%, ${topColor}18, transparent 70%), radial-gradient(ellipse 80% 40% at 50% 100%, ${bottomColor}12, transparent 75%)`,
      }}
    />
  );
};

export default LightPillar;
