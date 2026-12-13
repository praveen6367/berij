"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Hero wave terrain — GPU version.
 *
 * Pattern from the Dribbble shot "Personal Finance Management Hero Section"
 * (Zain's Studio). A real 3D height-field mesh is displaced in the vertex
 * shader and viewed in perspective; the fragment shader draws anti-aliased
 * ridgelines across it, so the depth buffer handles occlusion and the CPU only
 * updates a few uniforms per frame.
 *
 *  - land rises on load, swells slowly, and lifts under the pointer
 *    (on touch screens a soft lift wanders on its own)
 *  - a bright pulse travels from the horizon toward the viewer
 *  - scrolling dollies the camera into the land, which rises to fill the frame
 *    (fully reversible — scrolling back returns to the opening view)
 *  - the horizon is always placed just below the hero copy
 */

const VERT = /* glsl */ `#version 300 es
precision highp float;
in vec2 aUV;
uniform mat4 uPV;
uniform float uTime, uRise, uShift, uPtrOn, uPtrX;
out float vH;
out float vV;

float g(float x, float c, float s) { return exp(-(x - c) * (x - c) / (2.0 * s * s)); }
float land(float u, float z, float t) {
  float mound = g(u, 0.5, 0.17) * g(z, 0.42, 0.3);
  float left  = g(u, 0.15, 0.12) * g(z, 0.62, 0.25) * 0.55;
  float right = g(u, 0.86, 0.13) * g(z, 0.55, 0.28) * 0.65;
  float swell = 0.12 * sin(u * 7.0 + z * 5.0 - t * 0.6) + 0.07 * sin(u * 15.0 - z * 9.0 + t * 0.9);
  float lift  = uPtrOn * g(u, uPtrX, 0.09) * g(z, 0.2, 0.2) * 0.55;
  return max(0.0, mound + left + right + lift + swell * (0.35 + mound));
}
void main() {
  float u = aUV.x, v = aUV.y;
  float h = land(u, v, uTime) * uRise;
  vec3 p = vec3((u - 0.5) * 7.0, h * 1.35, -v * 6.0);
  vH = h; vV = v;
  vec4 clip = uPV * vec4(p, 1.0);
  clip.y += uShift * clip.w;
  gl_Position = clip;
}`;

const FRAG = /* glsl */ `#version 300 es
precision highp float;
in float vH;
in float vV;
uniform float uTime, uRise, uRows;
out vec4 o;
void main() {
  float r = vV * uRows;
  float q = fract(r);
  float dist = min(q, 1.0 - q);
  float w = fwidth(r);
  float line = 1.0 - smoothstep(0.0, w * 1.3, dist);
  float halo = 1.0 - smoothstep(0.0, w * 5.0, dist);
  float moire = clamp(1.7 - w * 3.2, 0.0, 1.0);
  float fade = smoothstep(1.0, 0.55, vV) * smoothstep(-0.2, 0.02, vV);
  float hN = clamp(vH, 0.0, 1.0);
  float pos = 1.05 - fract(uTime * 0.07) * 1.3;
  float pulse = exp(-pow((vV - pos) * 8.0, 2.0));
  vec3 base = mix(vec3(0.55, 0.85, 0.60), vec3(0.18, 0.75, 0.24), pow(hN, 1.1));
  vec3 col = mix(base, vec3(0.07, 0.45, 0.17), smoothstep(0.72, 1.0, hN));
  float k = 0.12 + 0.88 * pow(hN, 1.3) + pulse * 0.5;
  float a = (line * k + halo * k * 0.14) * fade * moire * (0.3 + 0.7 * uRise);
  o = vec4(col * a, a);   // premultiplied — page colour shows through
}`;

type M4 = Float32Array;
const persp = (fovy: number, a: number, n: number, f: number): M4 => {
  const t = 1 / Math.tan(fovy / 2);
  return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0]);
};
const lookAt = (e: number[], c: number[]): M4 => {
  const nrm = (a: number[]) => {
    const l = Math.hypot(a[0], a[1], a[2]);
    return [a[0] / l, a[1] / l, a[2] / l];
  };
  const cross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const z = nrm([e[0] - c[0], e[1] - c[1], e[2] - c[2]]);
  const x = nrm(cross([0, 1, 0], z));
  const y = cross(z, x);
  const d = (a: number[]) => -(a[0] * e[0] + a[1] * e[1] + a[2] * e[2]);
  return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, d(x), d(y), d(z), 1]);
};
const mul = (a: M4, b: M4): M4 => {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++) {
      let s = 0;
      for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
      o[c * 4 + r] = s;
    }
  return o;
};
const ndcY = (m: M4, p: number[]) =>
  (m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]) / (m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15]);

export function WaveField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
    if (!gl) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(hover: none)").matches;
    const section = canvas.closest("section");

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
      return s;
    };
    const prog = gl.createProgram()!;
    try {
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link");
    } catch (e) {
      console.warn("[wave-field]", e);
      return;
    }
    gl.useProgram(prog);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uPV = U("uPV"), uTime = U("uTime"), uRise = U("uRise"), uShift = U("uShift");
    const uPtrX = U("uPtrX"), uPtrOn = U("uPtrOn"), uRows = U("uRows");

    // grid: u -0.25..1.25 (wider than the screen), v -0.15..1 (front → horizon)
    const NX = 200, NZ = 160;
    const uv = new Float32Array((NX + 1) * (NZ + 1) * 2);
    let k = 0;
    for (let j = 0; j <= NZ; j++)
      for (let i = 0; i <= NX; i++) {
        uv[k++] = -0.25 + (i / NX) * 1.5;
        uv[k++] = -0.15 + (j / NZ) * 1.15;
      }
    const idx = new Uint16Array(NX * NZ * 6);
    k = 0;
    for (let j = 0; j < NZ; j++)
      for (let i = 0; i < NX; i++) {
        const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1;
        idx[k++] = a; idx[k++] = c; idx[k++] = b;
        idx[k++] = b; idx[k++] = c; idx[k++] = d;
      }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aUV");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);

    let w = 1, h = 1, raf = 0, visible = true, scroll = 0, scrollC = 0, copyBottom = 0;
    const ptr = { x: 0.5, tx: 0.5, on: 0, ton: 0 };
    const delay = document.documentElement.classList.contains("vc-intro-running") ? 2500 : 150;
    let t0 = -1;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, r.width < 700 ? 2 : 1.75);
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const copy = section?.querySelector<HTMLElement>("[data-hero-copy]");
      copyBottom = copy ? copy.offsetTop + copy.offsetHeight : h * 0.5;
    };

    const frame = (now: number) => {
      if (t0 < 0) t0 = now + delay;
      const rise = reduced ? 1 : 1 - Math.pow(1 - Math.min(1, Math.max(0, (now - t0) / 2400)), 3);
      const t = reduced ? 3 : now / 1000;
      scrollC += (scroll - scrollC) * (reduced ? 1 : 0.12);
      if (touch && !reduced) {
        ptr.tx = 0.5 + Math.sin(t * 0.35) * 0.3;
        ptr.ton = 0.5;
      }
      ptr.x += (ptr.tx - ptr.x) * 0.06;
      ptr.on += (ptr.ton - ptr.on) * 0.05;

      const aspect = w / h;
      const portrait = aspect < 0.9;
      const fov = ((portrait ? 50 : aspect < 1.4 ? 44 : 34) * Math.PI) / 180;
      const s = scrollC;
      // portrait: step back and up so the whole range fits the narrow frame
      const back = portrait ? 4.6 : 2.0, up = portrait ? 2.4 : 1.7;
      const eye = [0, up - s * 0.6, back - s * (portrait ? 3.4 : 2.6)];
      const target = [0, 0.25 - s * 0.05, -3.2];
      const pv = mul(persp(fov, aspect, 0.1, 40), lookAt(eye, target));

      // anchor the tallest crest just under the copy (peak ≈ height 1.15 at depth .42),
      // then let the land rise toward the top of the frame as you scroll
      const peakNdc = ndcY(pv, [0, 1.35 * 1.15 * rise, -0.42 * 6]);
      const gapPx = portrait ? 34 : 40;
      const anchor = Math.min(0.82, (copyBottom + gapPx) / h);
      const shift = 1 - 2 * anchor - peakNdc + Math.min(1, s * 1.2) * 0.9;

      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(uPV, false, pv);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uRise, rise);
      gl.uniform1f(uShift, shift);
      gl.uniform1f(uPtrX, ptr.x);
      gl.uniform1f(uPtrOn, ptr.on);
      gl.uniform1f(uRows, portrait ? 56 : 76);
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (visible) frame(now);
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ptr.tx = (e.clientX - r.left) / r.width;
      ptr.ton = e.clientY > r.top + copyBottom - 40 && e.clientY < r.bottom ? 1 : 0;
    };
    const onLeave = () => (ptr.ton = 0);

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    const st = section
      ? ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom top",
          onUpdate: (self) => {
            scroll = self.progress;
            if (reduced) frame(performance.now());
          },
        })
      : null;

    if (reduced) frame(performance.now());
    else {
      raf = requestAnimationFrame(loop);
      if (!touch) {
        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerleave", onLeave);
      }
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      st?.kill();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      gl.deleteBuffer(vb);
      gl.deleteBuffer(ib);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
