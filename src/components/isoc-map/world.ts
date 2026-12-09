import data from "@/content/isoc-map.json";

/** The map as points on the GPU: land, night lights, ISoc cities and the links between them. */

export type MapCity = {
  name: string;
  x: number;
  z: number;
  /** One bit per directory region that has an ISoc here. */
  mask: number;
  isocs: { slug: string; name: string }[];
};

export type View = {
  /** Centre and half extents of the area to frame, in map units. */
  cx: number;
  cz: number;
  hx: number;
  hz: number;
  pitch: number;
  yaw: number;
  /** 1 moves the map aside to make room for the text, 0 keeps it centred. */
  aside: number;
  /** Region index to highlight, or -1 for every city. */
  group: number;
  links: number;
};

export type Frame = { matrix: Float32Array; width: number; height: number };

export type Scene = {
  from: View;
  to: View;
  mix: number;
  time: number;
  appear: number;
};

const FOV = (36 * Math.PI) / 180;
const CURVE = 0.07;
const STRIDE = 12;

const lift = (x: number, z: number) => -(x * x + z * z) * CURVE;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const VERTEX = `#version 300 es
precision highp float;
layout(location=0) in vec3 a_pos;
layout(location=1) in float a_size;
layout(location=2) in float a_layer;
layout(location=3) in float a_seed;
layout(location=4) in vec2 a_aux;
layout(location=5) in vec4 a_col;
uniform mat4 u_vp;
uniform float u_time, u_px, u_scale, u_appear, u_links, u_mix, u_from, u_to;
out vec4 v_col;
out float v_kind;

float inGroup(float mask, float group) {
  return group < 0. ? 1. : mod(floor(mask / exp2(group)), 2.);
}

void main() {
  int layer = int(a_layer + .5);
  vec4 col = a_col;
  float size = a_size, kind = 0., on = 1., cap = 4.5;
  if (layer == 1) { col.a *= .7 + .3 * sin(u_time * 1.2 + a_seed * 40.); cap = 5.; }
  if (layer >= 2) {
    on = smoothstep(a_seed * .7, a_seed * .7 + .3, u_appear);
    float lit = mix(inGroup(a_aux.x, u_from), inGroup(a_aux.x, u_to), u_mix);
    col.a *= mix(.16, 1., lit);
  }
  if (layer == 2) { kind = 1.; cap = 52.; size *= 1. + .12 * sin(u_time * 2.2 + a_seed * 30.); }
  if (layer == 3) {
    float f = fract(a_aux.y - u_time * .22);
    float pulse = smoothstep(0., .03, f) * (1. - smoothstep(.03, .18, f));
    col.a *= .85 + 1.5 * pulse;
    size *= 1. + 1.2 * pulse;
    on *= u_links;
    cap = 8.;
  }
  if (layer == 4) {
    kind = 2.;
    float age = fract(u_time * .38 + a_seed);
    size *= .4 + 1.5 * age;
    col.a *= (1. - age) * step(.01, u_time);
    cap = 64.;
  }
  vec4 clip = u_vp * vec4(a_pos, 1.);
  float px = clamp(size * u_scale / max(clip.w, .05), 1.2, cap);
  gl_Position = on * col.a < .003 ? vec4(2., 2., 2., 1.) : clip;
  gl_PointSize = px * u_px;
  v_col = vec4(col.rgb, col.a * on);
  v_kind = kind;
}`;

const FRAGMENT = `#version 300 es
precision mediump float;
in vec4 v_col;
in float v_kind;
out vec4 o;
void main() {
  vec2 c = gl_PointCoord * 2. - 1.;
  float r2 = dot(c, c);
  if (r2 > 1.) discard;
  float a;
  if (v_kind < .5) a = 1. - smoothstep(.2, 1., r2);
  else if (v_kind < 1.5) a = (1. - smoothstep(.08, .16, r2)) + .6 * exp(-r2 * 4.5);
  else a = smoothstep(.62, .8, r2) - smoothstep(.84, 1., r2);
  float k = v_col.a * a;
  o = vec4(v_col.rgb * k, k);
}`;

function decode(encoded: string): Int16Array {
  const bytes = Uint8Array.from(atob(encoded), (character) => character.charCodeAt(0));
  return new Int16Array(bytes.buffer);
}

/** Minimum spanning tree, so every city joins one network with the shortest total line. */
function links(cities: MapCity[]): [MapCity, MapCity][] {
  const [first, ...rest] = cities;
  if (!first) return [];
  const joined = [first];
  const pairs: [MapCity, MapCity][] = [];
  const waiting = new Set(rest);
  while (waiting.size > 0) {
    let best: [MapCity, MapCity] = [first, first];
    let length = Infinity;
    for (const a of joined) {
      for (const b of waiting) {
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        if (d < length) [best, length] = [[a, b], d];
      }
    }
    pairs.push(best);
    joined.push(best[1]);
    waiting.delete(best[1]);
  }
  return pairs;
}

function points(cities: MapCity[]): Float32Array {
  const out: number[] = [];
  let state = 11;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const add = (x: number, y: number, z: number, size: number, layer: number, aux: [number, number], rgba: number[]) => {
    out.push(x, y, z, size, layer, random(), ...aux, ...rgba);
  };

  const scatter = (encoded: string, size: number, layer: number, rgba: number[]) => {
    const values = decode(encoded);
    for (let i = 0; i < values.length; i += 2) {
      const x = values[i]! / data.scale;
      const z = values[i + 1]! / data.scale;
      add(x, lift(x, z), z, size, layer, [0, 0], rgba);
    }
  };
  scatter(data.land, 3.4, 0, [0.36, 0.55, 0.82, 0.42]);
  scatter(data.lights, 2.6, 1, [0.82, 0.88, 1, 0.2]);

  for (const [a, b] of links(cities)) {
    const length = Math.hypot(b.x - a.x, b.z - a.z);
    const steps = Math.max(32, Math.round(length * 520));
    const phase = random();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = lerp(a.x, b.x, t);
      const z = lerp(a.z, b.z, t);
      const y = lift(x, z) + Math.sin(Math.PI * t) * (0.012 + length * 0.22);
      add(x, y, z, 3.6, 3, [a.mask | b.mask, t * 0.9 + phase], [0.42, 0.68, 1, 0.8]);
    }
  }

  for (const city of cities) {
    const size = 18 + 7 * Math.sqrt(city.isocs.length);
    const y = lift(city.x, city.z) + 0.003;
    add(city.x, y, city.z, size, 2, [city.mask, 0], [1, 1, 1, 1]);
    add(city.x, y, city.z, size, 4, [city.mask, 0], [0.55, 0.76, 1, 0.6]);
  }
  return new Float32Array(out);
}

/** Camera for a blend of two views, fitted to the stage so each area fills the free space. */
function camera(from: View, to: View, mix: number, width: number, height: number): Float32Array {
  const aspect = width / height;
  const wide = aspect > 1;
  const half = Math.tan(FOV / 2);
  const fit = (view: View) => {
    const spanX = wide ? lerp(0.82, 0.46, view.aside) : 0.84;
    const spanY = wide ? 0.76 : 0.46;
    return Math.max((view.hz * Math.sin(view.pitch)) / (half * spanY), view.hx / (half * aspect * spanX));
  };
  const distance = lerp(fit(from), fit(to), mix);
  const pitch = lerp(from.pitch, to.pitch, mix);
  const yaw = lerp(from.yaw, to.yaw, mix);
  const aside = lerp(from.aside, to.aside, mix);
  const cx = lerp(from.cx, to.cx, mix);
  const cz = lerp(from.cz, to.cz, mix);

  const z = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)] as const;
  const x = [Math.cos(yaw), 0, -Math.sin(yaw)] as const;
  const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]] as const;
  const eye = [cx + z[0] * distance, lift(cx, cz) + z[1] * distance, cz + z[2] * distance] as const;
  const dot = (a: readonly [number, number, number]) => a[0] * eye[0] + a[1] * eye[1] + a[2] * eye[2];
  const view = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x), -dot(y), -dot(z), 1];

  // The third column shifts the picture on screen without turning the camera.
  const shiftX = wide ? 0.42 * aside : 0;
  const shiftY = wide ? -0.06 : 0.36 * aside + 0.08;
  const near = 0.01;
  const far = 20;
  const range = 1 / (near - far);
  const projection = [
    1 / (half * aspect), 0, 0, 0,
    0, 1 / half, 0, 0,
    -shiftX, -shiftY, (near + far) * range, -1,
    0, 0, 2 * near * far * range, 0,
  ];
  const matrix = new Float32Array(16);
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      let sum = 0;
      for (let k = 0; k < 4; k++) sum += projection[k * 4 + j]! * view[i * 4 + k]!;
      matrix[i * 4 + j] = sum;
    }
  }
  return matrix;
}

/** Stage pixel position of a point on the land. */
export function project({ matrix: m, width, height }: Frame, x: number, z: number): [number, number] {
  const y = lift(x, z);
  const w = m[3]! * x + m[7]! * y + m[11]! * z + m[15]!;
  const px = (m[0]! * x + m[4]! * y + m[8]! * z + m[12]!) / w;
  const py = (m[1]! * x + m[5]! * y + m[9]! * z + m[13]!) / w;
  return [(px * 0.5 + 0.5) * width, (0.5 - py * 0.5) * height];
}

function compile(gl: WebGL2RenderingContext): WebGLProgram {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`Map shader failed: ${gl.getProgramInfoLog(program)}`);
  }
  return program;
}

/**
 * Returns a draw function. It still computes the camera when WebGL2 is missing,
 * so the city labels and tooltips keep working over a plain background.
 */
export function createWorld(canvas: HTMLCanvasElement, cities: MapCity[]) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: true, depth: false });
  let paint: ((scene: Scene, frame: Frame) => void) | null = null;

  if (gl) {
    const program = compile(gl);
    const data = points(cities);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    let offset = 0;
    [3, 1, 1, 1, 2, 4].forEach((length, index) => {
      gl.enableVertexAttribArray(index);
      gl.vertexAttribPointer(index, length, gl.FLOAT, false, STRIDE * 4, offset * 4);
      offset += length;
    });
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = {
      matrix: at("u_vp"),
      time: at("u_time"),
      px: at("u_px"),
      scale: at("u_scale"),
      appear: at("u_appear"),
      links: at("u_links"),
      mix: at("u_mix"),
      from: at("u_from"),
      to: at("u_to"),
    };

    paint = (scene, frame) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniformMatrix4fv(uniforms.matrix, false, frame.matrix);
      gl.uniform1f(uniforms.time, scene.time);
      gl.uniform1f(uniforms.px, canvas.width / frame.width);
      gl.uniform1f(uniforms.scale, Math.min(frame.height, frame.width * 1.4) * 0.0017);
      gl.uniform1f(uniforms.appear, scene.appear);
      gl.uniform1f(uniforms.links, lerp(scene.from.links, scene.to.links, scene.mix));
      gl.uniform1f(uniforms.mix, scene.mix);
      gl.uniform1f(uniforms.from, scene.from.group);
      gl.uniform1f(uniforms.to, scene.to.group);
      gl.drawArrays(gl.POINTS, 0, data.length / STRIDE);
    };
  }

  return (scene: Scene): Frame => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    const frame = { matrix: camera(scene.from, scene.to, scene.mix, width, height), width, height };
    paint?.(scene, frame);
    return frame;
  };
}
