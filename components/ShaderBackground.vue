<template>
  <canvas ref="canvas" class="pointer-events-none fixed inset-0 -z-10 h-full w-full" aria-hidden="true" />
</template>

<script setup lang="ts">
// Liquid-gold silk shader — raw WebGL, no dependencies.
// Domain-warped fBm noise shaded on a charcoal → bronze → champagne ramp.
const canvas = ref<HTMLCanvasElement | null>(null)

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.52;
  }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - u_res) / min(u_res.x, u_res.y);
  float t = u_time * 0.045;
  vec2 m = u_mouse * 0.22;

  // two-level domain warp = flowing silk
  vec2 q = vec2(
    fbm(uv * 1.1 + vec2(t, -t * 0.6)),
    fbm(uv * 1.1 + vec2(-t * 0.8, t * 0.5) + 3.7)
  );
  vec2 r = vec2(
    fbm(uv * 1.4 + q * 1.9 + vec2(1.7, 9.2) + m),
    fbm(uv * 1.4 + q * 1.9 + vec2(8.3, 2.8) - m * 0.7)
  );
  float f = fbm(uv * 1.2 + r * 1.7);

  // fine thread-like striations along the flow
  float threads = sin((f + r.x) * 22.0 + t * 2.0) * 0.5 + 0.5;
  threads = pow(threads, 6.0) * smoothstep(0.35, 0.75, f);

  vec3 base      = vec3(0.043, 0.039, 0.031); // #0b0a08
  vec3 umber     = vec3(0.16, 0.12, 0.07);
  vec3 bronze    = vec3(0.42, 0.31, 0.16);    // #6b4f2a
  vec3 champagne = vec3(0.79, 0.66, 0.42);    // #c9a86a
  vec3 ivory     = vec3(0.95, 0.90, 0.76);    // #f3e5c3

  vec3 col = base;
  col = mix(col, umber, smoothstep(0.15, 0.5, f));
  col = mix(col, bronze, smoothstep(0.42, 0.72, f) * (0.55 + 0.45 * q.y));
  col = mix(col, champagne, smoothstep(0.62, 0.92, f) * (0.35 + 0.65 * r.x) * 0.85);
  col += ivory * pow(clamp(f - 0.68, 0.0, 1.0) / 0.32, 3.0) * 0.5;
  col += champagne * threads * 0.12;

  // gentle top-right key light, deep vignette bottom-left
  float vig = 1.0 - dot(uv * 0.55, uv * 0.55);
  col *= clamp(vig, 0.25, 1.0);
  col *= 0.92 + 0.08 * smoothstep(-1.2, 1.4, uv.x + uv.y);

  gl_FragColor = vec4(col, 1.0);
}
`

onMounted(() => {
  const el = canvas.value
  if (!el) return
  const gl = el.getContext('webgl', { antialias: false, alpha: false })
  if (!gl) return

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return s
  }
  const prog = gl.createProgram()!
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  gl.useProgram(prog)

  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'a_pos')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

  const uRes = gl.getUniformLocation(prog, 'u_res')
  const uTime = gl.getUniformLocation(prog, 'u_time')
  const uMouse = gl.getUniformLocation(prog, 'u_mouse')

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let raf = 0
  let running = true
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
  const start = performance.now()

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
    el.width = Math.floor(el.clientWidth * dpr)
    el.height = Math.floor(el.clientHeight * dpr)
    gl.viewport(0, 0, el.width, el.height)
  }

  const draw = () => {
    mouse.x += (mouse.tx - mouse.x) * 0.04
    mouse.y += (mouse.ty - mouse.y) * 0.04
    gl.uniform2f(uRes, el.width, el.height)
    gl.uniform1f(uTime, (performance.now() - start) / 1000)
    gl.uniform2f(uMouse, mouse.x, mouse.y)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const loop = () => {
    if (!running) return
    draw()
    raf = requestAnimationFrame(loop)
  }

  const onMove = (e: MouseEvent) => {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1
    mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1)
  }
  const onVis = () => {
    running = !document.hidden && !reduced
    if (running) loop()
    else cancelAnimationFrame(raf)
  }

  resize()
  window.addEventListener('resize', resize)
  window.addEventListener('mousemove', onMove, { passive: true })
  document.addEventListener('visibilitychange', onVis)

  if (reduced) {
    draw() // single static frame
  } else {
    loop()
  }

  onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    window.removeEventListener('mousemove', onMove)
    document.removeEventListener('visibilitychange', onVis)
  })
})
</script>
