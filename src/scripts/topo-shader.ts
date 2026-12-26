/**
 * Live 3D Perspective WebGL2 Swiss Alpine Topographic Horizon Shader.
 * Projects ridged multi-octave fBm terrain onto a tilted 3D coordinate plane
 * with screen-space derivative anti-aliased isolines, receding Swisstopo survey
 * gridlines, an atmospheric elevation scanner, and smooth Obsidian/Daylight morphing.
 */

const VERTEX_SHADER = `#version 300 es
precision highp float;
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPointerEnergy;
uniform float uScroll;
uniform float uTheme;

out vec4 fragColor;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.45);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Ridged multi-octave fBm for crisp Alpine mountain crests
float alpineRidge(vec2 p) {
  float sum = 0.0;
  float amp = 0.52;
  float prev = 1.0;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    float n = 1.0 - abs(noise(p) * 2.0 - 1.0);
    n = n * n;
    sum += n * amp * prev;
    prev = n * 0.85 + 0.15;
    p = rot * p * 2.05 + vec2(1.9, 7.3);
    amp *= 0.5;
  }
  return sum;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  float aspect = uResolution.x / max(uResolution.y, 1.0);

  // Subtle 3D perspective projection receding toward an upper horizon
  vec2 pShift = (uPointer - 0.5) * vec2(0.32, 0.16) * uPointerEnergy;
  float horizonY = clamp(0.92 - uv.y * 0.68 + pShift.y * 0.12, 0.12, 1.2);
  float depth = 1.0 / horizonY;

  vec2 world = vec2((uv.x - 0.5) * aspect * depth * 1.45, depth * 1.35);
  world += vec2(uTime * 0.025 + pShift.x, -uTime * 0.018 + uScroll * 0.55);

  float elev = alpineRidge(world * 1.28);

  // Pointer ridge lift in projected space
  vec2 pointerScreen = vec2((uPointer.x - 0.5) * aspect, 1.0 - uPointer.y);
  vec2 curScreen = vec2((uv.x - 0.5) * aspect, uv.y);
  float pointerDist = length(curScreen - pointerScreen);
  float ridgeBoost = exp(-pointerDist * pointerDist * 5.0) * 0.22 * uPointerEnergy;
  elev += ridgeBoost;

  // Screen-space derivative anti-aliased Swisstopo isolines
  float minorBands = elev * 15.0;
  float minorDist = abs(fract(minorBands - 0.5) - 0.5) / max(fwidth(minorBands), 0.0001);
  float minorLine = 1.0 - smoothstep(0.0, 1.35, minorDist);

  float majorBands = elev * 3.0;
  float majorDist = abs(fract(majorBands - 0.5) - 0.5) / max(fwidth(majorBands), 0.0001);
  float majorLine = 1.0 - smoothstep(0.0, 1.65, majorDist);

  // Subtle Swisstopo survey gridlines receding with perspective
  vec2 grid = abs(fract(world * 0.85 - 0.5) - 0.5) / max(fwidth(world * 0.85), vec2(0.0001));
  float gridLine = 1.0 - smoothstep(0.0, 1.2, min(grid.x, grid.y));

  // Serene elevation scanner pulse sweeping across contour bands
  float scannerBand = sin(elev * 8.0 - uTime * 0.75) * 0.5 + 0.5;
  float scanner = pow(scannerBand, 8.0) * 0.45;
  float accentMask = clamp(exp(-pointerDist * pointerDist * 3.4) * uPointerEnergy + scanner, 0.0, 1.0);

  // Dual-theme palette: uTheme = 1.0 (Obsidian Monolith) vs 0.0 (Daylight Alabaster)
  vec3 lightMinor = vec3(0.62, 0.59, 0.55);
  vec3 lightMajor = vec3(0.42, 0.39, 0.36);
  vec3 darkMinor  = vec3(0.36, 0.34, 0.31);
  vec3 darkMajor  = vec3(0.54, 0.50, 0.46);
  vec3 vermilion  = vec3(0.84, 0.27, 0.15);

  vec3 minorCol = mix(lightMinor, darkMinor, uTheme);
  vec3 majorCol = mix(lightMajor, darkMajor, uTheme);
  majorCol = mix(majorCol, vermilion, accentMask * 0.75);

  float lineStrength = minorLine * mix(0.20, 0.28, uTheme)
                     + majorLine * mix(0.34, 0.48, uTheme)
                     + gridLine * mix(0.06, 0.09, uTheme);

  vec3 col = mix(minorCol, majorCol, clamp(majorLine * 1.35 + accentMask * 0.35, 0.0, 1.0));

  // Distance fog + left-side editorial readability clearing
  float horizonFade = smoothstep(0.98, 0.42, uv.y) * smoothstep(0.0, 0.18, uv.y);
  float editorialClear = mix(0.38, 1.0, smoothstep(0.08, 0.68, uv.x));
  float alpha = clamp(lineStrength * horizonFade * editorialClear, 0.0, 0.75);

  // Strictly premultiplied alpha output for zero washout in Obsidian or Daylight
  fragColor = vec4(col * alpha, alpha);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader | null {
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

export function initTopoCanvas(canvas: HTMLCanvasElement | null, host: HTMLElement | null): void {
  if (!canvas || !host) return;

  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    powerPreference: 'low-power'
  });

  if (!gl) {
    host.setAttribute('data-fallback', 'svg');
    return;
  }

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vs || !fs) {
    host.setAttribute('data-fallback', 'svg');
    return;
  }

  const program = gl.createProgram();
  if (!program) {
    host.setAttribute('data-fallback', 'svg');
    return;
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    host.setAttribute('data-fallback', 'svg');
    return;
  }

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const posLoc = gl.getAttribLocation(program, 'aPosition');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uResolution = gl.getUniformLocation(program, 'uResolution');
  const uTime = gl.getUniformLocation(program, 'uTime');
  const uPointer = gl.getUniformLocation(program, 'uPointer');
  const uPointerEnergy = gl.getUniformLocation(program, 'uPointerEnergy');
  const uScroll = gl.getUniformLocation(program, 'uScroll');
  const uTheme = gl.getUniformLocation(program, 'uTheme');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pointerX = 0.72;
  let pointerY = 0.38;
  let targetX = 0.72;
  let targetY = 0.38;
  let pointerEnergy = 0.25;
  let targetEnergy = 0.25;

  let currentTheme = document.documentElement.dataset.theme === 'light' ? 0.0 : 1.0;
  let targetTheme = currentTheme;

  let isVisible = true;
  let rafId = 0;
  const startTime = performance.now();

  const resize = () => {
    const rect = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  };

  const renderFrame = (now: number) => {
    const elapsed = (now - startTime) * 0.001;
    pointerX += (targetX - pointerX) * 0.07;
    pointerY += (targetY - pointerY) * 0.07;
    pointerEnergy += (targetEnergy - pointerEnergy) * 0.05;
    currentTheme += (targetTheme - currentTheme) * 0.12;

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollNorm = window.scrollY / maxScroll;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.uniform2f(uResolution, canvas.width, canvas.height);
    gl.uniform1f(uTime, reducedMotion ? 0.0 : elapsed);
    gl.uniform2f(uPointer, pointerX, pointerY);
    gl.uniform1f(uPointerEnergy, pointerEnergy);
    gl.uniform1f(uScroll, scrollNorm);
    gl.uniform1f(uTheme, currentTheme);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };

  const loop = (now: number) => {
    if (!isVisible || document.visibilityState === 'hidden') {
      rafId = 0;
      return;
    }
    renderFrame(now);
    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = 0;
    }
  };

  const startLoop = () => {
    if (reducedMotion) {
      renderFrame(performance.now());
      return;
    }
    if (!rafId && isVisible && document.visibilityState === 'visible') {
      rafId = requestAnimationFrame(loop);
    }
  };

  resize();
  const resizeObserver = new ResizeObserver(() => {
    resize();
    if (reducedMotion) renderFrame(performance.now());
  });
  resizeObserver.observe(host);

  const stage = host.closest('.hero-stage') as HTMLElement | null;
  if (stage) {
    stage.addEventListener('pointermove', (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      targetY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      targetEnergy = 1.0;
    }, { passive: true });

    stage.addEventListener('pointerleave', () => {
      targetEnergy = 0.25;
    }, { passive: true });
  }

  window.addEventListener('cv-theme-change', (event: Event) => {
    const custom = event as CustomEvent<{ theme?: string }>;
    targetTheme = custom.detail?.theme === 'light' ? 0.0 : 1.0;
    if (reducedMotion) {
      currentTheme = targetTheme;
      renderFrame(performance.now());
    }
  });

  if ('IntersectionObserver' in window) {
    const visObserver = new IntersectionObserver((entries) => {
      isVisible = entries.some((entry) => entry.isIntersecting);
      if (isVisible) startLoop();
    }, { threshold: 0.01 });
    visObserver.observe(host);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') startLoop();
  });

  startLoop();
}
