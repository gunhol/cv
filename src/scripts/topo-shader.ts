/**
 * Live WebGL2 Swisstopo-inspired topographic contour shader.
 * Renders crisp fBm elevation isolines with screen-space derivative anti-aliasing,
 * spring-damped pointer ridge elevation, scroll drift, and smooth Daylight/Obsidian morphing.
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
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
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

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    value += amp * noise(p);
    p = rot * p * 2.02 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = vec2(uv.x * aspect, uv.y);

  // Slow glacial drift + gentle scroll elevation offset
  vec2 drift = vec2(uTime * 0.014, uTime * 0.009 - uScroll * 0.12);
  float elev = fbm(p * 2.15 + drift);

  // Subtle ridge lift around active pointer
  vec2 pointerPos = vec2(uPointer.x * aspect, 1.0 - uPointer.y);
  float dist = length(p - pointerPos);
  float ridge = exp(-dist * dist * 5.5) * 0.24 * uPointerEnergy;
  elev += ridge;

  // Screen-space derivative anti-aliased Swisstopo isolines
  float bands = elev * 14.0;
  float minorDist = abs(fract(bands - 0.5) - 0.5) / max(fwidth(bands), 0.0001);
  float minorLine = 1.0 - smoothstep(0.0, 1.35, minorDist);

  float majorBands = elev * 2.8;
  float majorDist = abs(fract(majorBands - 0.5) - 0.5) / max(fwidth(majorBands), 0.0001);
  float majorLine = 1.0 - smoothstep(0.0, 1.65, majorDist);

  // Subtle vermilion accent on index contours near pointer ridge
  float accentMask = exp(-dist * dist * 3.8) * uPointerEnergy;

  // Light (Daylight Paper) vs Dark (Obsidian Studio) line inks
  vec3 lightMinor = vec3(0.68, 0.65, 0.61);
  vec3 lightMajor = vec3(0.50, 0.47, 0.43);
  vec3 darkMinor  = vec3(0.32, 0.30, 0.28);
  vec3 darkMajor  = vec3(0.46, 0.43, 0.39);
  vec3 vermilion  = vec3(0.77, 0.24, 0.14);

  vec3 minorCol = mix(lightMinor, darkMinor, uTheme);
  vec3 majorCol = mix(lightMajor, darkMajor, uTheme);
  majorCol = mix(majorCol, vermilion, accentMask * 0.72);

  float alpha = minorLine * mix(0.24, 0.28, uTheme) + majorLine * mix(0.36, 0.42, uTheme);
  vec3 col = mix(minorCol, majorCol, clamp(majorLine * 1.4, 0.0, 1.0));

  // Fade softly toward the left edge so editorial headline contrast stays pristine
  float leftFade = smoothstep(0.02, 0.48, uv.x);
  alpha *= leftFade;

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
  let pointerY = 0.42;
  let targetX = 0.72;
  let targetY = 0.42;
  let pointerEnergy = 0.15;
  let targetEnergy = 0.15;

  let currentTheme = document.documentElement.dataset.theme === 'dark' ? 1.0 : 0.0;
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
    pointerX += (targetX - pointerX) * 0.08;
    pointerY += (targetY - pointerY) * 0.08;
    pointerEnergy += (targetEnergy - pointerEnergy) * 0.06;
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

  const masthead = host.closest('.profile-masthead') as HTMLElement | null;
  if (masthead) {
    masthead.addEventListener('pointermove', (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      targetY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      targetEnergy = 1.0;
    }, { passive: true });

    masthead.addEventListener('pointerleave', () => {
      targetEnergy = 0.2;
    }, { passive: true });
  }

  window.addEventListener('cv-theme-change', (event: Event) => {
    const custom = event as CustomEvent<{ theme?: string }>;
    targetTheme = custom.detail?.theme === 'dark' ? 1.0 : 0.0;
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
