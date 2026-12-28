"use client";

import { useEffect, useRef } from "react";

const FRAME_MS = 1000 / 30;
const INTRO_MS = 1800;
// The rise eases out, so by this point it is about 97% done
const REVEAL_MS = INTRO_MS * 0.7;

const VERTEX = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

// The canvas runs at one buffer pixel per CSS pixel, so each fragment is one grain.
const FRAGMENT = `
precision highp float;

uniform vec2 u_size;
uniform float u_dark;
uniform float u_time;
uniform float u_intro;  // 0 to 1, hero rises like a sunrise, footer rises from below
uniform float u_scroll; // 0 to 1, how far the hero has scrolled away
uniform float u_footer;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 ramp(float v) {
  vec3 c0 = mix(vec3(0.24, 0.09, 0.45), vec3(0.17, 0.09, 0.27), u_dark);
  vec3 c1 = mix(vec3(0.42, 0.20, 0.68), vec3(0.42, 0.20, 0.63), u_dark);
  vec3 c2 = mix(vec3(0.56, 0.31, 0.78), vec3(0.65, 0.39, 0.89), u_dark);
  vec3 c3 = mix(vec3(0.72, 0.53, 0.93), vec3(0.82, 0.65, 0.98), u_dark);
  vec3 c4 = mix(vec3(0.44, 0.70, 0.18), vec3(0.51, 0.82, 0.21), u_dark);
  vec3 c5 = mix(vec3(0.64, 0.90, 0.21), vec3(0.75, 0.95, 0.39), u_dark);
  vec3 c = mix(c0, c1, smoothstep(0.02, 0.09, v));
  c = mix(c, c2, smoothstep(0.08, 0.16, v));
  c = mix(c, c3, smoothstep(0.15, 0.22, v));
  c = mix(c, c4, smoothstep(0.21, 0.28, v));
  return mix(c, c5, smoothstep(0.27, 0.36, v));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, u_size.y - gl_FragCoord.y);
  vec2 cell = floor(p);
  float grain = hash(cell);
  float tint = hash(cell + 71.7) - 0.5;
  vec2 uv = p / u_size;

  float field;
  float density;
  if (u_footer > 0.5) {
    // Gradient rising from the bottom edge with a slight tilt, empty at the top edge
    // On arrival it climbs into place as loose grain that settles
    float rest = 1.0 - u_intro;
    uv.y += (hash(cell + 13.1) - 0.5) * rest * 0.9 - rest * 1.15;
    field = (uv.y + (uv.x - 0.5) * 0.22 - 0.12) * 0.42;
    density = smoothstep(0.0, 0.24, field);
    density *= density * (3.0 - 2.0 * density) * 0.45 + 0.55;
  } else {
    float edgeY = uv.y;

    // Scrolling shakes every grain loose
    vec2 scatter = vec2(hash(cell + 13.1), hash(cell + 37.9)) - 0.5;
    uv += scatter * vec2(0.18, 0.75) * u_scroll * u_scroll;

    // Light breaking over the edge of a planet. The radius follows the width,
    // so the curve looks the same on phones and wide screens.
    float aspect = u_size.x / u_size.y;
    vec2 c = (uv - 0.5) * vec2(aspect, 1.0);
    float radius = aspect * 0.72;
    float rest = 1.0 - u_intro;
    float crest = 0.06 + rest * 0.4;
    float d = length(c - vec2(0.0, crest + radius)) - radius;

    // The sun drifts along the curve, arriving from the left on load
    float sun = (uv.x - 0.5) - sin(u_time * 0.3 + 0.6) * 0.32 + rest * 0.5;
    float light = 0.25 + 0.75 * exp(-sun * sun * 14.0);
    float glow = d > 0.0 ? exp(-d * mix(8.0, 5.0, u_scroll)) : exp(d * 32.0);
    field = glow * 0.42 * light - 0.02;

    density = smoothstep(0.0, 0.22, field) * u_intro * (1.0 - u_scroll * 0.5);
    // Clear at both edges, so grain never meets the text above or below
    density *= smoothstep(0.0, 0.14, edgeY) * (1.0 - smoothstep(0.86, 1.0, edgeY));
  }

  if (grain >= density) discard;

  float v = field + uv.x * mix(0.03, 0.06, u_footer) + tint * 0.13;
  gl_FragColor = vec4(ramp(v) * (0.92 + tint * 0.22), 1.0);
}
`;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return program;
}

/** Calls back once the program has compiled, without blocking the page where the browser allows it. */
function whenLinked(gl: WebGLRenderingContext, program: WebGLProgram, done: () => void) {
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  let rafId = 0;
  const check = () => {
    if (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
      rafId = requestAnimationFrame(check);
    } else if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
      done();
    } else {
      console.error("Grain shader failed:", gl.getProgramInfoLog(program));
    }
  };
  check();
  return () => cancelAnimationFrame(rafId);
}

/** Calls back once the element is within a screen of the viewport. */
function whenNear(element: Element, done: () => void) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      done();
    },
    { rootMargin: "100% 0px" }
  );
  observer.observe(element);
  return () => observer.disconnect();
}

/** Times `[data-after-horizon]` elements to appear as the horizon, starting now, settles. */
function revealAfterHorizon(wait = REVEAL_MS) {
  document.querySelectorAll("[data-after-horizon]").forEach((element) => {
    const [animation] = element.getAnimations();
    // Skip anything already revealed by its fallback delay
    if (!animation?.effect || animation.effect.getComputedTiming().progress !== 0) return;
    if (Number(animation.currentTime) >= Number(animation.effect.getTiming().delay)) return;
    animation.effect.updateTiming({ delay: Number(animation.currentTime) + wait });
  });
}

type Variant = "horizon" | "footer";

/** Starts drawing on the canvas. Returns a function that stops it and frees the GPU resources. */
function startGrain(canvas: HTMLCanvasElement, variant: Variant) {
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) {
    // No horizon to wait for
    if (variant === "horizon") revealAfterHorizon(0);
    return;
  }

  const program = createProgram(gl);
  if (!program) return;

  let stop = () => {};
  const cancelLink = whenLinked(gl, program, () => {
    stop = run(gl, program, canvas, variant);
  });

  return () => {
    cancelLink();
    stop();
    gl.deleteProgram(program);
  };
}

function run(gl: WebGLRenderingContext, program: WebGLProgram, canvas: HTMLCanvasElement, variant: Variant) {
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a_pos");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uSize = gl.getUniformLocation(program, "u_size");
  const uDark = gl.getUniformLocation(program, "u_dark");
  const darkMql = window.matchMedia("(prefers-color-scheme: dark)");

  const uTime = gl.getUniformLocation(program, "u_time");
  const isFooter = variant === "footer";
  gl.uniform1f(gl.getUniformLocation(program, "u_footer"), isFooter ? 1 : 0);
  const motionMql = window.matchMedia("(prefers-reduced-motion: reduce)");

  const uIntro = gl.getUniformLocation(program, "u_intro");
  const uScroll = gl.getUniformLocation(program, "u_scroll");
  let introStart = 0;
  let intro = 0;
  let scroll = 0;

  const draw = () => {
    const width = Math.max(1, canvas.clientWidth);
    const height = Math.max(1, canvas.clientHeight);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform2f(uSize, width, height);
    gl.uniform1f(uDark, darkMql.matches ? 1 : 0);
    gl.uniform1f(uTime, motionMql.matches ? 2.4 : performance.now() * 0.0005);
    gl.uniform1f(uIntro, motionMql.matches ? 1 : intro);
    gl.uniform1f(uScroll, motionMql.matches ? 0 : scroll);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // Also fires once on observe, which does the first draw
  const resizeObserver = new ResizeObserver(draw);
  resizeObserver.observe(canvas);
  darkMql.addEventListener("change", draw);

  let rafId = 0;
  let lastDraw = 0;
  let visible = false;
  const tick = (now: number) => {
    if (!introStart) {
      introStart = now;
      if (!isFooter) revealAfterHorizon();
    }
    intro = 1 - Math.pow(1 - Math.min(1, (now - introStart) / INTRO_MS), 3);

    // Ease towards the scroll position so mouse wheel steps look smooth
    const travel = canvas.getBoundingClientRect().bottom + window.scrollY;
    const target = Math.min(1, Math.max(0, window.scrollY / travel));
    const moving = Math.abs(target - scroll) > 0.001;
    scroll = moving ? scroll + (target - scroll) * 0.18 : target;

    // Full frame rate only while something is reacting; the idle drift needs less
    if (moving || intro < 1 || now - lastDraw >= FRAME_MS - 2) {
      lastDraw = now;
      draw();
    }
    // The footer has nothing left to animate once it has settled
    rafId = isFooter && intro === 1 ? 0 : requestAnimationFrame(tick);
  };
  const updateLoop = () => {
    cancelAnimationFrame(rafId);
    if (motionMql.matches) draw();
    else if (visible && !(isFooter && intro === 1)) rafId = requestAnimationFrame(tick);
  };
  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      if (isFooter && !entry.isIntersecting) {
        // Fully out of view: rewind so the next visit plays it again
        introStart = 0;
        intro = 0;
      }
      const shouldRun = entry.isIntersecting && (!isFooter || visible || entry.intersectionRatio >= 0.25);
      if (shouldRun === visible) return;
      visible = shouldRun;
      updateLoop();
    },
    { threshold: [0, 0.25] }
  );
  intersectionObserver.observe(canvas);
  motionMql.addEventListener("change", updateLoop);

  return () => {
    cancelAnimationFrame(rafId);
    intersectionObserver.disconnect();
    motionMql.removeEventListener("change", updateLoop);
    resizeObserver.disconnect();
    darkMql.removeEventListener("change", draw);
    gl.deleteBuffer(buffer);
  };
}

/**
 * Grain that fills its positioned parent.
 * - "horizon": light over the edge of a planet, which rises on load and scatters on scroll
 * - "footer": a gradient that rises into place each time it scrolls into view, then stays still
 */
export default function Grain({ variant }: { variant: Variant }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (variant === "horizon") return startGrain(canvas, variant);

    // The footer is far below, so it costs nothing until someone gets close
    let stop: (() => void) | undefined;
    const cancel = whenNear(canvas, () => {
      stop = startGrain(canvas, variant);
    });
    return () => {
      cancel();
      stop?.();
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 block h-full w-full select-none"
    />
  );
}
