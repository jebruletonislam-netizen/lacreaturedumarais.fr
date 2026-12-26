import * as THREE from './egouts/vendor/three.dedale.min.js';

const PI = Math.PI;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function cree(canvas, calme) {
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:false, powerPreference:'low-power'});
  renderer.setClearColor(0x10171c);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const camera = new THREE.PerspectiveCamera(52, 1, .1, 90);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x101c24, 16, 43);
  let seed = 1, room, key = '', width = 1, height = 1, bottom = 0, base, aim, goal;
  let points = {}, lamps = [], waters = [], drops = [], doors = [], worm = null, stream = null, posters = [];
  let pointer = {x:0, y:0}, look = {x:0, y:0}, lost = false;
  let positions = [], normals = [], uvs = [], colors = [];
  const baseBox = new THREE.BoxGeometry(1, 1, 1);
  const baseRod = new THREE.CylinderGeometry(1, 1, 1, 8);
  const gray = new THREE.Color();
  function random() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
  function texture(kind) {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = kind === 'water' ? '#7a8380' : '#c3c8c7'; ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1700; i++) {
      const x = random() * 256, y = random() * 256;
      ctx.fillStyle = `rgba(${kind === 'water' ? '206,220,210' : '70,65,54'},${random() * .07})`;
      ctx.fillRect(x, y, kind === 'water' ? 18 + random() * 50 : 1 + random() * 3, 1 + random() * 3);
    }
    if (kind === 'stone') {
      // Le grain et le chanfrein se répètent sur chaque pierre, sans carte de relief.
      for (let i = 0; i < 3400; i++) {
        const d = 1 + random() ** 4 * 28;
        ctx.fillStyle = i % 3 ? '#29251f13' : '#efe6bf19';
        ctx.fillRect(random() * 256, random() * 256, d, d * .54);
      }
      for (let i = 0; i < 7; i++) {
        ctx.strokeStyle = `rgba(18,14,11,${.24 / (i + 1)})`;
        ctx.strokeRect(i + .5, i + .5, 255 - 2 * i, 255 - 2 * i);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = kind === 'water' ? THREE.NoColorSpace : THREE.SRGBColorSpace;
    return t;
  }
  const stoneMap = texture('stone'), waterMap = texture('water');
  waterMap.repeat.set(4, 8);
  const flowCanvas = document.createElement('canvas'); flowCanvas.width = flowCanvas.height = 256;
  const flowContext = flowCanvas.getContext('2d');
  flowContext.fillStyle = '#a2b591'; flowContext.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 22; i++) {
    const x = i * 12, bend = Math.sin(i * 3) * 12;
    flowContext.strokeStyle = i % 3 ? '#ccd4a55c' : '#304a3e63'; flowContext.lineWidth = 2 + i % 4;
    flowContext.beginPath(); flowContext.moveTo(x, 0);
    flowContext.bezierCurveTo(x + bend, 80, x - bend, 176, x, 256); flowContext.stroke();
  }
  const flowMap = new THREE.CanvasTexture(flowCanvas);
  flowMap.colorSpace = THREE.SRGBColorSpace; flowMap.wrapT = THREE.RepeatWrapping; flowMap.repeat.y = 3;
  const stone = new THREE.MeshLambertMaterial({map:stoneMap, vertexColors:true});
  const dark = new THREE.MeshLambertMaterial({color:0x111a1d});
  const fireMat = new THREE.MeshBasicMaterial({color:0xffda84});
  const glassMat = new THREE.MeshBasicMaterial({vertexColors:true, toneMapped:false, side:THREE.DoubleSide});
  const hazeMat = new THREE.MeshBasicMaterial({vertexColors:true, transparent:true, depthWrite:false,
    side:THREE.DoubleSide, forceSinglePass:true, toneMapped:false});
  const crest = new THREE.TextureLoader().load('/images/putride/blason-orne-dedale.webp',
    undefined, undefined, e => console.error('Le dedale : blason indisponible.', e));
  crest.colorSpace = THREE.SRGBColorSpace;
  const crestMat = new THREE.MeshLambertMaterial({map:crest, color:0xb6c99f, emissive:0x10180c, transparent:true, depthWrite:false});
  const verCanvas = document.createElement('canvas'); verCanvas.width = 256; verCanvas.height = 512;
  const verContext = verCanvas.getContext('2d');
  const verTexture = new THREE.CanvasTexture(verCanvas); verTexture.colorSpace = THREE.SRGBColorSpace;
  const verMat = new THREE.MeshBasicMaterial({map:verTexture, transparent:true, depthWrite:false});
  const blood = new THREE.MeshLambertMaterial({color:0x641e29});

  // Le fluide d'égout : une lave verte calculée sur un seul plan, rigole creusée comprise.
  // La distance aux tronçons unit le tronc et ses deux bras sans couture ni recouvrement.
  const STREAM = 48;
  const streamMat = new THREE.ShaderMaterial({
    uniforms:THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      uTime:{value:0}, uCount:{value:0}, uLip:{value:.1}, uGlow:{value:.3}, uSang:{value:0},
      uSeg:{value:Array.from({length:STREAM}, () => new THREE.Vector4())},
      uWid:{value:Array.from({length:STREAM}, () => new THREE.Vector2())}
    }]),
    defines:{NSEG:STREAM},
    fog:true, transparent:true, depthWrite:false,
    vertexShader:`
      #include <fog_pars_vertex>
      varying vec2 vP;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vP = world.xz;
        vec4 mvPosition = viewMatrix * world;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader:`
      #include <fog_pars_fragment>
      uniform float uTime, uLip, uGlow, uSang;
      uniform int uCount;
      uniform vec4 uSeg[NSEG];
      uniform vec2 uWid[NSEG];
      varying vec2 vP;
      // Sous le baptistère, le vert du fluide passe au rouge du sang.
      vec3 hue(vec3 c) { return mix(c, vec3(c.g * 1.05 + c.r * .2, c.r * .3 + c.b * .1, c.b * .45 + c.r * .1), uSang); }
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float s = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(3.1, 1.7); a *= 0.5; }
        return s;
      }
      float lava(vec2 p) {
        vec2 q = vec2(fbm(p * 0.9 + vec2(0.0, uTime * 0.07)), fbm(p * 0.9 + vec2(5.2, 1.3) - vec2(0.0, uTime * 0.05)));
        return fbm(p * 1.7 + q * 1.6);
      }
      void main() {
        float d = 1e3, hw = 0.1;
        vec2 dir = vec2(0.0);
        for (int i = 0; i < NSEG; i++) {
          if (i >= uCount) break;
          vec2 a = uSeg[i].xy, ab = uSeg[i].zw - a;
          float h = clamp(dot(vP - a, ab) / dot(ab, ab), 0.0, 1.0);
          float r = mix(uWid[i].x, uWid[i].y, h);
          float di = length(vP - a - ab * h) - r;
          float m = clamp(0.5 + 0.5 * (d - di) / 0.12, 0.0, 1.0);
          d = mix(d, di, m) - 0.12 * m * (1.0 - m);
          hw = mix(hw, r, m);
          dir += normalize(ab) * exp(-max(di, 0.0) * 14.0);
        }
        if (d > uLip + uGlow) discard;
        dir = length(dir) > 1e-4 ? normalize(dir) : vec2(0.0, -1.0);
        vec3 col; float alpha = 1.0;
        if (d < 0.0) {
          float f0 = fract(uTime * 0.22), f1 = fract(uTime * 0.22 + 0.5), w0 = 1.0 - abs(2.0 * f0 - 1.0);
          vec2 p = vP * 2.6;
          float n = mix(lava(p - dir * f1 * 2.4 + vec2(4.7, 2.9)), lava(p - dir * f0 * 2.4), w0);
          float depth = clamp(-d / max(hw, 0.04), 0.0, 1.0);
          float heat = 0.6 + 0.4 * smoothstep(0.0, 0.75, depth);
          float crust = smoothstep(0.47, 0.68, n);
          float veins = (1.0 - smoothstep(0.0, 0.035, abs(n - 0.49))) * (1.0 - crust * 0.6);
          vec3 glow = vec3(0.07, 0.5, 0.11) * heat;
          col = mix(glow, glow * 0.22 + vec3(0.008, 0.03, 0.012), crust * 0.85);
          col += vec3(0.4, 1.2, 0.3) * veins * heat;
          col = mix(col, vec3(0.02, 0.07, 0.03), (1.0 - smoothstep(0.0, 0.3, depth)) * 0.45);
          col *= 0.92 + 0.08 * sin(uTime * 1.7 + vP.x * 3.0 + vP.y * 2.0);
          col = hue(col);
        } else if (d < uLip) {
          float e = d / uLip, near = (1.0 - e) * (1.0 - e);
          float rim = smoothstep(0.76, 0.88, e) * (1.0 - smoothstep(0.9, 0.98, e)), o = smoothstep(0.9, 1.0, e);
          col = vec3(0.012, 0.016, 0.014) + hue(vec3(0.07, 0.44, 0.11)) * near;
          alpha = mix(1.0, 0.62, smoothstep(0.35, 0.8, e));
          col = mix(col, vec3(0.32, 0.35, 0.31), rim * 0.6);
          alpha = mix(alpha, 0.22, rim);
          col = mix(col, hue(vec3(0.08, 0.55, 0.12)), o);
          alpha = mix(alpha, 0.16, o);
        } else {
          float g = 1.0 - (d - uLip) / uGlow;
          col = hue(vec3(0.08, 0.55, 0.12));
          alpha = 0.16 * g * g;
        }
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`
  });
  const bubbleMat = new THREE.MeshPhongMaterial({color:0x1b4d1d, emissive:0x2fb83a, specular:0xcfffc4, shininess:80});
  const sparkMat = new THREE.MeshBasicMaterial({color:new THREE.Color(.6, 2.1, .45)});
  const bloodBubbleMat = new THREE.MeshPhongMaterial({color:0x4a1016, emissive:0x9c1c24, specular:0xffc4c4, shininess:80});
  const bloodSparkMat = new THREE.MeshBasicMaterial({color:new THREE.Color(2.1, .35, .3)});
  const posterMats = {};
  const posterShadow = new THREE.MeshBasicMaterial({color:0, transparent:true, opacity:.38, depthWrite:false});
  const placer = new THREE.Object3D();

  // Static masonry is merged once per room, not redrawn stone by stone every frame.
  function bake(geometry, x, y, z, color, rx = 0, ry = 0, rz = 0, scale = [1, 1, 1], rotation) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    const m = new THREE.Matrix4().compose(V(x, y, z),
      rotation || new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(...scale));
    g.applyMatrix4(m);
    const p = g.getAttribute('position'), n = g.getAttribute('normal'), uv = g.getAttribute('uv');
    gray.set(color);
    for (let i = 0; i < p.count; i++) {
      positions.push(p.getX(i), p.getY(i), p.getZ(i));
      normals.push(n.getX(i), n.getY(i), n.getZ(i));
      uvs.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0);
      colors.push(gray.r, gray.g, gray.b);
    }
    g.dispose();
  }
  function box(x, y, z, w, h, d, color, ry = 0, rz = 0) {
    bake(baseBox, x, y, z, color, 0, ry, rz, [w, h, d]);
  }
  function cylinder(x, y, z, r, h, color, top = r, sides = 12) {
    const g = new THREE.CylinderGeometry(top, r, h, sides);
    bake(g, x, y, z, color); g.dispose();
  }
  function rod(a, b, radius, color) {
    const va = V(...a), vb = V(...b), diff = vb.clone().sub(va);
    bake(baseRod, ...va.add(vb).multiplyScalar(.5).toArray(), color, 0, 0, 0, [radius, diff.length(), radius],
      new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), diff.normalize()));
  }
  function ring(x, y, z, r, thick, color, rx = 0, ry = 0) {
    const g = new THREE.TorusGeometry(r, thick, 6, 40);
    bake(g, x, y, z, color, rx, ry); g.dispose();
  }
  function shade(color, variation = .12) {
    const c = new THREE.Color(color).multiplyScalar(1 - variation / 2 + random() * variation);
    return c.getHex();
  }
  function archY(x, r, rise) {
    if (rise <= r) return rise * Math.sqrt(Math.max(0, 1 - x * x / (r * r)));
    const R = (r * r + rise * rise) / (2 * r);
    return Math.sqrt(Math.max(0, R * R - (Math.abs(x) + R - r) ** 2));
  }
  function arch(x, y, z, r, spring, rise, color, thick = .25, depth = .4, joints = true) {
    for (const side of [-1, 1]) {
      for (let h = 0; h < spring; h += .46) {
        const hh = Math.min(.44, spring - h);
        box(x + side * (r + thick / 2), y + h + hh / 2, z, thick, hh, depth, shade(color));
      }
    }
    for (let i = 0; i < 22; i++) {
      const gap = joints ? .003 : 0;
      const a = -1 + i / 11 + gap, b = -1 + (i + 1) / 11 - gap;
      const shape = new THREE.Shape();
      shape.moveTo(a * r, spring + archY(a * r, r, rise));
      shape.lineTo(b * r, spring + archY(b * r, r, rise));
      shape.lineTo(b * (r + thick), spring + archY(b * (r + thick), r + thick, rise + thick));
      shape.lineTo(a * (r + thick), spring + archY(a * (r + thick), r + thick, rise + thick));
      shape.closePath();
      const g = new THREE.ExtrudeGeometry(shape, {depth, bevelEnabled:false, steps:1});
      bake(g, x, y, z - depth / 2, shade(color)); g.dispose();
    }
  }
  function wall(w, h, x, z, color, holes = [], rotation = 0, brick = false) {
    const blockH = brick ? .25 : .46;
    for (let row = 0; row < h / blockH; row++) {
      const y = (row + .5) * blockH;
      let intervals = [[-w / 2, w / 2]];
      for (const p of holes) {
        if (y + blockH / 2 <= p.y || y - blockH / 2 >= p.y + p.spring + p.rise) continue;
        const dy = Math.max(0, y - blockH / 2 - p.y - p.spring);
        const R = (p.r * p.r + p.rise * p.rise) / (2 * p.r);
        const half = p.rise <= p.r ? p.r * Math.sqrt(Math.max(0, 1 - dy * dy / (p.rise * p.rise))) :
          Math.sqrt(Math.max(0, R * R - dy * dy)) - (R - p.r);
        const a = p.x - x - half, b = p.x - x + half;
        intervals = intervals.flatMap(([lo, hi]) => {
          if (b <= lo || a >= hi) return [[lo, hi]];
          return [[lo, Math.min(hi, a)], [Math.max(lo, b), hi]].filter(s => s[1] - s[0] > .015);
        });
      }
      for (const [lo, hi] of intervals) {
        const mid = (lo + hi) / 2;
        box(x + mid * Math.cos(rotation) - Math.sin(rotation) * .3, y,
          z - mid * Math.sin(rotation) - Math.cos(rotation) * .3,
          hi - lo, blockH + .01, .17, brick ? 0x473935 : 0x303e43, rotation);
        for (let edge = lo; edge < hi - .015;) {
          const blockW = Math.min(brick ? .45 + random() * .18 : .62 + random() * .48, hi - edge), u = edge + blockW / 2;
          const xx = x + u * Math.cos(rotation), zz = z - u * Math.sin(rotation);
          box(xx, y, zz, Math.max(.01, blockW - .018), blockH - .018,
            .5 + random() * .04, shade(color, brick ? .56 : .28), rotation);
          edge += blockW;
        }
      }
    }
  }
  function paving(w, z0, z1, y, color) {
    box(0, y - .21, (z0 + z1) / 2, w, .35, z1 - z0, shade(color, .03));
    for (let z = z0; z < z1; z += 1.2) {
      for (let x = -w / 2 + .6; x < w / 2; x += 1.2) {
        box(x, y - .025 + random() * .008, z + .6, 1.18, .07, 1.18, shade(color, .18));
      }
    }
  }
  function vault(w, spring, rise, z0, z1, color) {
    const r = w / 2;
    for (let z = z0; z < z1; z += 1.25) {
      arch(0, 0, z + .625, r, spring, rise, color, .16, 1.255, false);
    }
    for (let z = z0 + .1; z < z1; z += 4) {
      arch(0, 0, z, r - .12, spring, rise - .1, shade(color), .3, .32);
    }
  }
  function pillar(x, z, h, color, gothic = false) {
    cylinder(x, h / 2, z, .3, h, color, .25);
    for (const y of [.15, h - .2]) {
      cylinder(x, y, z, .47, .24, shade(color), .4);
      box(x, y + .17, z, 1, .13, 1, shade(color));
    }
    if (gothic) for (let i = 0; i < 4; i++) {
      const a = i * PI / 2;
      cylinder(x + Math.cos(a) * .26, h / 2, z + Math.sin(a) * .26, .1, h - .3, shade(color), .08, 8);
    }
  }
  function rail(a, b, h = .8) {
    rod([a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], .032, 0x363e3b);
    const length = V(...a).distanceTo(V(...b)), n = Math.ceil(length / .6);
    for (let i = 0; i <= n; i++) {
      const p = V(...a).lerp(V(...b), i / n);
      rod(p.toArray(), [p.x, p.y + h, p.z], .025, 0x3d4340);
    }
  }
  function stairs(x0, z0, x1, z1, y0, y1, w, n) {
    const length = Math.hypot(x1 - x0, z1 - z0), angle = Math.atan2(x1 - x0, z1 - z0);
    for (let i = 0; i < n; i++) {
      const k = (i + .5) / n, y = y0 + (y1 - y0) * (i + 1) / n;
      box(x0 + (x1 - x0) * k, y / 2, z0 + (z1 - z0) * k, w, y, length / n + .015, shade(0x657174), angle);
    }
    const dx = Math.cos(angle) * w / 2, dz = -Math.sin(angle) * w / 2;
    rail([x0 + dx, y0, z0 + dz], [x1 + dx, y1, z1 + dz]);
  }
  // Tous les halos et rais d'une salle partagent un seul lot de triangles translucides.
  const rays = [], tints = [];
  function glow(x, y, z, rx, ry, color, opacity) {
    gray.set(color);
    for (let i = 0; i < 24; i++) {
      rays.push(x, y, z);
      tints.push(gray.r, gray.g, gray.b, opacity);
      for (const k of [i, i + 1]) {
        rays.push(x + rx * Math.cos(k * PI / 12), y + ry * Math.sin(k * PI / 12), z);
        tints.push(gray.r, gray.g, gray.b, 0);
      }
    }
  }
  function shaft(x, y, w, color) {
    gray.set(color);
    for (const k of [-.8, -.46, .12, .75]) {
      const u = x + k * w, d = w * (k === .12 ? .49 : .15);
      rays.push(u - d, y, -6, u + d, y, -6, u - 3 + d, .05, 3,
        u - d, y, -6, u - 3 + d, .05, 3, u - 3 - d, .05, 3);
      for (const a of [.12, .12, 0, .12, 0, 0]) tints.push(gray.r, gray.g, gray.b, a);
    }
  }
  function lancets(openings) {
    // Un seul vitrail de verre et de plomb, étiré pour la lancette médiane.
    const panes = [], hues = [];
    function pane(color, ...corners) {
      gray.set(color);
      for (let i = 1; i < corners.length - 1; i++) {
        for (const [x, y] of [corners[0], corners[i], corners[i + 1]]) {
          panes.push(x, y, 0);
          hues.push(gray.r, gray.g, gray.b);
        }
      }
    }
    const blue = [0x2256ae, 0x60bef2, 0x3967d4, 0x92e5ff], red = [0xd43452, 0xffbc67];
    for (let i = 0; i < 8; i++) {
      const y = .21 + i * .4;
      for (let j = -2; j <= 2; j++) {
        const x = j * .39, d = j % 2 ? .17 : .18;
        pane(j % 2 ? blue[(i + j + 2) % 4] : red[(i + j) & 1],
          [x - d, y], [x, y - .19], [x + d, y], [x, y + .19]);
        if (j < 2 && i < 7) pane(blue[(i - j + 2) % 4],
          [x + .02, y + .2], [x + .195, y + .02], [x + .37, y + .2], [x + .195, y + .38]);
      }
    }
    const radial = (angle, r) => [Math.cos(angle) * r, 4 + Math.sin(angle) * r];
    for (let i = 0; i < 12; i++) {
      const a = i * PI / 6;
      pane(i % 2 ? 0xffbe58 : 0xff4860, radial(a, .13), radial(a - .24, .43), radial(a, .73), radial(a + .24, .43));
      pane(blue[i % 4], radial(a + .05, .77), radial(a + .26, .47), radial(a + .47, .77));
      pane(0xffefb2, [0, 4], radial(a, .11), radial(a + PI / 6, .11));
    }
    for (const s of [-1, 1]) for (let i = 0; i < 8; i++) {
      const a = i / 8, b = a + .106;
      pane(blue[i % 4], [s * a, 4 + archY(a, 1, 1.4)], [s * b, 4 + archY(b, 1, 1.4)],
        radial((1 - s * b) * PI / 2, .85), radial((1 - s * a) * PI / 2, .85));
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(panes, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(hues, 3));
    const glass = new THREE.InstancedMesh(geometry, glassMat, openings.length);
    openings.forEach(({x, y, r, spring, rise}, i) => {
      placer.position.set(x, y, -6.69); placer.scale.set(r, r, 1); placer.updateMatrix();
      glass.setMatrixAt(i, placer.matrix);
      arch(x, y, -6.43, r, spring, rise, 0x91a3b0, .17, .46);
      box(x, y - .07, -6.35, r * 2 + .48, .16, .68, 0x8394a0);
      ring(x, y + spring, -6.52, r * .81, .055, 0x8898a1);
      for (const side of [-1, 1]) {
        const u = x + side * .58 * r;
        box(u, y + 1.71 * r, -6.52, .055, 3.42 * r, .15, 0x677d8a);
      }
      glow(x, y + r * 2.8, -6.09, 2.2 * r, 3.8 * r, 0x467ee7, .17);
      shaft(x, y + spring, r, 0x78aeff);
    });
    room.add(glass);
  }
  function vent(x, y, r, color) {
    const grille = 0x302e26;
    const opening = new THREE.CircleGeometry(r, 40);
    bake(opening, x, y, -6.48, 0x99aba3); opening.dispose();
    ring(x, y, -6.25, r, r * .12, 0x887565);
    ring(x, y, -6.16, r * .84, .06, grille);
    for (let i = -4; i <= 4; i++) {
      const d = i * .185 * r, h = Math.sqrt(.76 * r * r - d * d);
      box(x + d, y, -6.2, .048 * r, 2 * h, .1, grille);
    }
    for (const s of [-1, 1]) box(x, y + s * .39 * r, -6.14, 1.55 * r, .06 * r, .12, grille);
    const light = new THREE.PointLight(color, 9 * r, 6 * r, 1.7);
    light.position.set(x, y + .15, -6.41); room.add(light);
    glow(x, y, -6.09, 1.5 * r, 1.5 * r, color, .21);
    shaft(x, y + r * .3, r * .86, color);
  }
  function torch(x, y, z, color = 0xffbb73, intensity = 24) {
    if (z > -6 && z < -4.5) {
      box(x, y - .44, -6.44, .32, .69, .19, 0x55493b);
      rod([x, y - .64, -6.42], [x, y - .32, z - .06], .055, 0x4c3930);
    }
    rod([x, y - .45, z - .13], [x, y, z], .045, 0x3c3330);
    cylinder(x, y - .025, z, .13, .15, 0x453b30, .17, 8);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(.115, .23, 7), fireMat);
    flame.position.set(x, y + .15, z); flame.scale.set(.75, 2, .75); room.add(flame);
    glow(x, y + .13, z + .12, .74, .86, color, .33);
    glow(x, y + .13, z + .13, .27, .42, 0xffce74, .64);
    const light = new THREE.PointLight(color, intensity, 11, 1.8);
    light.position.set(x, y + .3, z + .3); room.add(light);
    lamps.push({light, flame, intensity, phase:random() * 6});
  }
  function water(x, y, z, w, d, color = 0x254849, vertical = false) {
    const material = new THREE.MeshPhongMaterial({color, specular:0x698278, shininess:65,
      map:vertical ? flowMap : null, bumpMap:waterMap, bumpScale:.11, transparent:true, opacity:.91, side:THREE.DoubleSide});
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material);
    mesh.position.set(x, y, z); if (!vertical) mesh.rotation.x = -PI / 2;
    room.add(mesh); waters.push(mesh);
  }
  function curve(points, steps) {
    return new THREE.CatmullRomCurve3(points.map(([x, z]) => V(x, 0, z)), false, 'centripetal')
      .getPoints(steps).map(p => [p.x, p.z]);
  }
  // Un point au hasard sur un bras, entre deux profondeurs, avec la direction du courant.
  function along(pts, zmin, zmax) {
    const lengths = [0];
    for (let i = 1; i < pts.length; i++) {
      lengths.push(lengths[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    }
    for (let tries = 0; tries < 60; tries++) {
      const s = random() * lengths[lengths.length - 1];
      let i = 1; while (i < lengths.length - 1 && lengths[i] < s) i++;
      const L = lengths[i] - lengths[i - 1] || 1, k = (s - lengths[i - 1]) / L;
      const dx = (pts[i][0] - pts[i - 1][0]) / L, dz = (pts[i][1] - pts[i - 1][1]) / L;
      const x = pts[i - 1][0] + dx * L * k, z = pts[i - 1][1] + dz * L * k;
      if (z >= zmin && z <= zmax) return {x, z, dx, dz, k:(i - 1 + k) / (pts.length - 1)};
    }
    return null;
  }
  // Le tronc et ses bras : [bulles, éclats] par bras ; le bras qui rapproche de la bouche en a un tiers de plus.
  function fluid(width, y, branches, glowAt, {sang = false, zone = [-6.3, 3.5]} = {}) {
    const hw = width / 2, seg = streamMat.uniforms.uSeg.value, wid = streamMat.uniforms.uWid.value;
    let n = 0, x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    const bubbles = [], sparks = [];
    for (const b of branches) {
      const last = b.pts.length - 1;
      b.pts.forEach(([x, z], i) => {
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z);
        if (i === last || n >= STREAM) return;
        seg[n].set(x, z, b.pts[i + 1][0], b.pts[i + 1][1]);
        wid[n].set(hw * (b.w0 + (b.w1 - b.w0) * i / last), hw * (b.w0 + (b.w1 - b.w0) * (i + 1) / last));
        n++;
      });
      for (let i = 0; i < b.n[0] + b.n[1]; i++) {
        const p = along(b.pts, zone[0], zone[1]); if (!p) continue;
        const local = hw * (b.w0 + (b.w1 - b.w0) * p.k), side = (random() * 2 - 1) * .55 * local;
        p.x -= p.dz * side; p.z += p.dx * side; p.phase = random(); p.period = 1.5 + random() * 1.8;
        if (i < b.n[0]) {
          p.r = Math.min(.15, Math.max(.035, local * .24)) * (.65 + random() * .7); p.drift = local * .5;
          bubbles.push(p);
        } else {
          p.s = Math.max(.011, local * .045) * (.7 + random() * .6); p.h = .1 + local * .45 * (.6 + random() * .8);
          p.period += .4; sparks.push(p);
        }
      }
    }
    const lip = .05 + width * .1, glow = .16 + width * .22, pad = hw + lip + glow + .05;
    const u = streamMat.uniforms;
    u.uCount.value = n; u.uLip.value = lip; u.uGlow.value = glow; u.uSang.value = sang ? 1 : 0;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0 + 2 * pad, z1 - z0 + 2 * pad), streamMat);
    plane.rotation.x = -PI / 2; plane.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); room.add(plane);
    const domes = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 6, 0, PI * 2, 0, PI / 2),
      sang ? bloodBubbleMat : bubbleMat, bubbles.length);
    const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 4), sang ? bloodSparkMat : sparkMat, sparks.length);
    domes.frustumCulled = beads.frustumCulled = false; room.add(domes, beads);
    const light = new THREE.PointLight(sang ? 0xe8464c : 0x5fe86c, 3 + 7 * width, 2.2 + 3 * width, 1.6);
    light.position.set(glowAt[0], y + .6, glowAt[1]); room.add(light);
    return {y, bubbles, sparks, domes, beads, light, intensity:light.intensity};
  }
  function animateStream(time) {
    if (!stream) return;
    streamMat.uniforms.uTime.value = time;
    const {y, bubbles, sparks, domes, beads} = stream;
    bubbles.forEach((b, i) => {
      const u = (time / b.period + b.phase) % 1, grow = Math.min(1, u / .82);
      const s = u < .82 ? b.r * Math.pow(grow * grow * (3 - 2 * grow), .6) : u < .87 ? b.r * (1 + (u - .82) * 4) : 0;
      placer.position.set(b.x + b.dx * u * b.drift, y, b.z + b.dz * u * b.drift);
      placer.scale.set(s, s * .72, s); placer.updateMatrix(); domes.setMatrixAt(i, placer.matrix);
    });
    sparks.forEach((p, i) => {
      const u = (time / p.period + p.phase) % 1, k = u / .32;
      const s = calme || u >= .32 ? 0 : p.s * (1 - .4 * k);
      placer.position.set(p.x + p.dx * k * p.h * .8, y + 4 * p.h * k * (1 - k), p.z + p.dz * k * p.h * .8);
      placer.scale.setScalar(s); placer.updateMatrix(); beads.setMatrixAt(i, placer.matrix);
    });
    domes.instanceMatrix.needsUpdate = beads.instanceMatrix.needsUpdate = true;
    stream.light.intensity = stream.intensity * (calme ? 1 : .92 + .08 * Math.sin(time * 2.3) * Math.sin(time * 1.7 + 1));
  }
  // Une rigole par carrefour principal : elle s'élargit d'un niveau à l'autre jusqu'à la bouche.
  function rigole(type, width, good) {
    const plain = [9, 6], more = [12, 8];
    if (type === 'bouche') {
      stream = fluid(width, .03, [{pts:[[0, 14], [0, -13.4]], w0:1, w1:1, n:more}], [0, 1]);
      return;
    }
    const sewer = type === 'egouts', y = sewer ? .29 : .03, fz = sewer ? -1.5 : -1;
    const arm = (px, side) => ({
      pts:[...curve([[0, fz], [px * .2, fz - 1.4], [px * .66, fz - 3.3], [px * .95, -5.7], [px, -6.6]], 14), [px, -13.4]],
      w0:.85, w1:.8, n:side === good ? more : plain
    });
    const branches = [{pts:[[0, 14], [0, fz]], w0:1, w1:1, n:plain}, arm(sewer ? -3.1 : -2.65, 'g'), arm(sewer ? 3.2 : 2.65, 'd')];
    if (sewer) causeway(branches, width);
    stream = fluid(width, y, branches, [0, fz]);
  }
  // Hors du chemin, un filet plus fin court d'une salle à l'autre ; sous le baptistère, il charrie le sang du Ver.
  function filet(type) {
    const line = (pts, n = [5, 3]) => ({pts, w0:1, w1:1, n});
    const route = {
      aqueduc:{width:.4, glow:[-.6, 1.4], branches:[line([[-1.3, 14], [-1.3, -13.4]]),
        line([...curve([[-1.3, 2.6], [-.5, 1.2], [1, .2], [1.75, -.9]], 10), [1.8, -1.7]])]},
      partage:{width:.4, glow:[0, 2.4], branches:[line([[0, 14], [0, 1]]),
        ...[-1, 1].map(s => line([...curve([[s * .87, -1.3], [s * 2.1, -3.4], [s * 2.95, -5.5], [s * 3.1, -6.6]], 10),
          [s * 3.1, -13.4]]))]},
      reservoir:{width:.4, y:.28, glow:[1.5, 2.5], zone:[-6.3, 6], branches:[line([[1.5, 10.4], [1.5, -6.6]], [7, 4])]},
      regard:{width:.4, glow:[1.2, 3.6], branches:[line([[1.2, 14], [1.2, 3.6]]),
        line([...curve([[1.2, 3.6], [-.4, 4.1], [-2.4, 3.6], [-3.3, 2.2], [-3.3, -3]], 14), [-2.8, -6.5], [-2.8, -13.4]]),
        line([...curve([[1.2, 3.6], [2.3, 2.6], [2.9, 1]], 8), [2.9, -6.9]])]},
      baptistere:{width:.45, sang:true, glow:[0, -4.6], branches:[line([[0, -2.7], [0, -6.9]], [5, 4]), line([[0, -2.7], [0, 14]])]},
      remise:{width:.3, glow:[0, -2], branches:[line([[0, 14], [0, -6.9]])]},
      kitz:{width:.3, glow:[1.45, -3], branches:[line([[1.45, 14], [1.45, -6.9]])]},
      porte:{width:.3, glow:[0, -3], branches:[line([[0, 14], [0, -13.4]])]}
    }[type];
    if (route) stream = fluid(route.width, route.y || .03, route.branches, route.glow, route);
  }
  // Aux égouts, la rigole court sur une chaussée de pierre qui traverse l'eau jusqu'au quai.
  function causeway(branches, width) {
    const half = width / 2 + .05 + width * .1 + .16;
    for (const b of branches) for (let i = 0; i < b.pts.length - 1; i++) {
      const [ax, az] = b.pts[i], [bx, bz] = b.pts[i + 1];
      if (Math.min(az, bz) < -6.7) continue;
      box((ax + bx) / 2, -.115, (az + bz) / 2, half * 2, .77, Math.hypot(bx - ax, bz - az), shade(0x536b6b, .06),
        Math.atan2(bx - ax, bz - az));
      cylinder(bx, -.115, bz, half, .77, 0x536b6b, half, 14);
    }
  }
  // Les affiches tiennent par deux punaises ; le bas ondule dans les courants d'air.
  function poster(name, ratio, x, y, z, height, ry = 0) {
    if (!posterMats[name]) {
      const map = new THREE.TextureLoader().load(`/images/putride/${name}.webp`, undefined, undefined,
        e => console.error('Le dedale : affiche indisponible.', e));
      map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
      posterMats[name] = new THREE.MeshLambertMaterial({map, color:0xb3ae9b, side:THREE.DoubleSide});
    }
    const w = height * ratio, geometry = new THREE.PlaneGeometry(w, height, 2, 8);
    const mesh = new THREE.Mesh(geometry, posterMats[name]);
    mesh.position.set(x, y, z); mesh.rotation.y = ry; mesh.receiveShadow = true; room.add(mesh);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.03, height * 1.02), posterShadow);
    back.position.set(.025, -.035, -.012); mesh.add(back);
    const c = Math.cos(ry), s = Math.sin(ry);
    for (const side of [-1, 1]) {
      const lx = side * (w / 2 - .05), px = x + lx * c, pz = z - lx * s, py = y + height / 2 - .05;
      rod([px - s * .03, py, pz - c * .03], [px + s * .016, py, pz + c * .016], .017, 0x8f8559);
    }
    const p = {mesh, base:geometry.attributes.position.array.slice(), w, h:height, phase:random() * 6, f:1.2 + random() * .6};
    posters.push(p); sway(0);
  }
  function sway(time) {
    for (const p of posters) {
      const position = p.mesh.geometry.attributes.position, a = position.array, b = p.base;
      for (let i = 0; i < position.count; i++) {
        const x = b[i * 3], k = (p.h / 2 - b[i * 3 + 1]) / p.h, edge = Math.abs(x) / (p.w / 2);
        a[i * 3] = x + .01 * k * k * Math.sin(time * p.f * .7 + p.phase);
        a[i * 3 + 2] = .045 * Math.pow(k, 1.5) * (.6 + .4 * Math.sin(time * p.f + p.phase + k * 1.6)) +
          .018 * k * k * edge * (.5 + .5 * Math.sin(time * p.f * 1.9 + p.phase * 2 + x * 4));
      }
      position.needsUpdate = true; p.mesh.geometry.computeVertexNormals();
    }
  }
  function hotspot(name, x, y, z, w, h, d = .2) { points[name] = {x, y, z, w, h, d}; }
  function passage(name, x, y, z, r = .86, spring = 1.95, rise = 1.05) {
    return {name, x, y, z, r, spring, rise};
  }
  function corridor(p, color) {
    const {x, y, z, r, spring, rise, name} = p;
    arch(x, y, z + .22, r, spring, rise, shade(color), .47, .75);
    arch(x, y, z - 2.5, r, spring, rise, shade(color), .2, .4);
    arch(x, y, z - 5, r, spring, rise, shade(color), .18, .4);
    for (const s of [-1, 1]) box(x + s * (r + .18), y + spring / 2, z - 3.5, .35, spring, 7, color);
    box(x, y - .09, z - 3.5, r * 2, .18, 7, 0x3b494a);
    box(x, y + 1.8, z - 7.2, r * 2 + .3, 4, .2, 0x12212a);
    torch(x + r - .2, y + 1.6, z - 3.8, 0xa3b5c2, 5);
    if (name) hotspot(name, x, y + (spring + rise) / 2, z + .45, r * 1.95, spring + rise);
  }
  function vessel(x, y, z, color = 0x75715e) {
    cylinder(x, y + .16, z, .13, .3, color, .2);
    cylinder(x, y + .31, z, .205, .04, 0x343c37, .205);
    ring(x + .2, y + .18, z, .12, .025, color);
  }
  function book(x, y, z, chained = false) {
    box(x, y, z, .45, .13, .61, 0x3a302b, -.2);
    box(x, y + .045, z, .4, .06, .56, 0x9b9072, -.2);
    box(x, y + .083, z, .45, .025, .61, 0x423e32, -.2);
    if (chained) for (let i = 0; i < 8; i++) ring(x + .19 + i * .07, y + .03 - i * .035, z, .048, .012, 0x676e65, 0, i % 2 * PI / 2);
  }
  function relic(kind) {
    let x = -3.3, y = .62, z = -1.7;
    if (kind === 'charon' || kind === 'sonnette') return;
    if (kind === 'gaalor') {
      x = -2.5; y = .55; z = -2;
      rod([x, 0, z], [x, 2.2, z], .16, 0x514c3c);
      ring(x, y, z + .22, .25, .045, 0x6a684d);
      for (let i = 0; i < 4; i++) {
        const a = i * PI / 2;
        rod([x, y, z + .22], [x + Math.cos(a) * .24, y + Math.sin(a) * .24, z + .22], .025, 0x686651);
      }
    } else {
      if (kind === 'conards') { x = -.45; z = 2; }
      if (kind === 'billet') { x = -1.8; y = .9; z = -.5; }
      for (const offset of [-.57, .57]) box(x + offset, y / 2 - .06, z, .17, y - .12, .52, shade(0x56666a));
      box(x, y - .09, z, 1.55, .13, .72, 0x708084);
      if (kind === 'bosquet' || kind === 'fontaines') book(x, y, z, kind === 'fontaines');
      else if (kind === 'billet') {
        box(x, y + .01, z, .38, .012, .47, 0xb5a682, -.2);
        box(x + .1, y + .02, z + .12, .085, .017, .12, 0x612b33, -.2);
      } else if (kind === 'conards') {
        cylinder(x, y + .12, z, .16, .22, 0x8f845b, .05);
        ring(x, y + .28, z, .065, .014, 0x8f845b);
      } else vessel(x, y, z, kind === 'pot' ? 0x697b68 : 0x878474);
    }
    hotspot('relique', x, y + .12, z + .22, .62, .65, .55);
  }
  function boat() {
    const outline = [[-1.7, 0], [-1.15, -.65], [1.15, -.65], [1.7, 0], [1.15, .65], [-1.15, .65]];
    for (let i = 0; i < 6; i++) {
      const a = outline[i], b = outline[(i + 1) % 6];
      rod([a[0], .47, a[1] + 1], [b[0], .47, b[1] + 1], .055, 0x63533e);
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([
        a[0], .47, a[1] + 1, b[0], .47, b[1] + 1, b[0] * .73, .04, b[1] * .73 + 1,
        a[0], .47, a[1] + 1, b[0] * .73, .04, b[1] * .73 + 1, a[0] * .73, .04, a[1] * .73 + 1
      ], 3)); g.computeVertexNormals(); bake(g, 0, 0, 0, shade(0x4e4337)); g.dispose();
    }
    box(0, .12, 1, 2.4, .12, .8, 0x3f3a30);
    for (const x of [-.75, .6]) box(x, .42, 1, .3, .12, 1.1, 0x736045);
    rod([-1.8, .25, 2.8], [1.7, .52, .15], .032, 0x938168);
    box(-1.8, .25, 2.8, .28, .04, .62, 0x6e5f45, -.9);
    cylinder(.6, .5, 1, .08, .018, 0xa89659, .08, 12);
    hotspot('relique', .6, .55, 1, .75, .6, .8);
  }
  function tricycle() {
    const front = [0, .67, -1.1], back = [[-.65, .38, .8], [.65, .38, .8]];
    for (const [x, y, z] of [front, ...back]) {
      ring(x, y, z, y - .03, .055, 0x292f30, 0, PI / 2);
      for (let i = 0; i < 10; i++) {
        const a = i * PI / 5;
        rod([x, y, z], [x, y + Math.sin(a) * (y - .06), z + Math.cos(a) * (y - .06)], .012, 0x8b938e);
      }
    }
    rod(back[0], back[1], .045, 0x777d74);
    rod(front, [0, 1.4, -.7], .04, 0x8b7961);
    rod([0, .42, .8], [0, 1.15, .3], .038, 0x8b7961);
    rod([0, 1.15, .3], [0, 1.4, -.7], .04, 0x8b7961);
    rod([0, .42, .8], front, .04, 0x8b7961);
    rod([-.42, 1.52, -.7], [.42, 1.52, -.7], .03, 0x82877f);
    box(0, 1.18, .3, .36, .1, .32, 0x4a3330);
    cylinder(.27, 1.57, -.7, .08, .05, 0xa29158, .06);
    hotspot('relique', .27, 1.57, -.7, .55, .55, .4);
    for (const x of [-.65, 0, .65]) box(x, .012, 3.9, .055, .012, 5.5, 0x343c36);
  }
  function flush() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.computeBoundingSphere();
    const mesh = new THREE.Mesh(geometry, stone); mesh.castShadow = mesh.receiveShadow = true;
    room.add(mesh); positions = []; normals = []; uvs = []; colors = [];
    const haze = new THREE.BufferGeometry();
    haze.setAttribute('position', new THREE.Float32BufferAttribute(rays, 3));
    haze.setAttribute('color', new THREE.Float32BufferAttribute(tints, 4));
    room.add(new THREE.Mesh(haze, hazeMat));
    rays.length = tints.length = 0;
  }
  function build(type, trace, good) {
    if (room) {
      scene.remove(room);
      room.traverse(o => {
        if (o.isMesh) o.geometry.dispose();
        if (o.isInstancedMesh) o.dispose();
        if (o.isLight && o.shadow) o.shadow.dispose();
      });
      waters.forEach(o => o.material.dispose());
    }
    room = new THREE.Group(); scene.add(room);
    points = {}; lamps = []; waters = []; drops = []; doors = []; worm = null; goal = null; stream = null; posters = [];
    seed = [...type].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 17);
    const gothic = type === 'chateau' || type === 'porte';
    const sewer = type === 'egouts' || type === 'collecteur' || type === 'bouche';
    const wet = sewer || type === 'reservoir' || type === 'partage' || type === 'aqueduc';
    const cellar = type === 'caves';
    const color = gothic ? 0x8292a9 : cellar ? 0x9c795f : type === 'roman' ? 0x9c876c : 0x637e80;
    let w = gothic ? 14 : 12, h = gothic ? 13 : 7, spring = gothic ? 4.1 : 3.25, rise = gothic ? 7.5 : 3.25;
    let portals = [];
    base = V(gothic ? .7 : .3, 2.4, 9.8); aim = V(0, gothic ? 3.5 : 2.85, -5);
    scene.fog.color.set(sewer ? 0x122a25 : cellar ? 0x201414 : 0x101c24);
    renderer.setClearColor(scene.fog.color);
    const ambient = new THREE.HemisphereLight(gothic ? 0x94affe : 0x91b2d1, 0x394346, gothic ? .88 : 1.5); room.add(ambient);
    const keyLight = new THREE.DirectionalLight(gothic ? 0x83bcff : 0x9db8bf, gothic ? 4.5 : 1.1);
    if (gothic) {
      keyLight.position.set(0, 8, -7); keyLight.target.position.set(-3, 0, 2);
    } else {
      keyLight.position.set(-4, 8, 4); keyLight.target.position.set(1, 1, -6);
    }
    keyLight.castShadow = true; keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, {left:-11, right:11, top:12, bottom:-8, near:.1, far:40});
    keyLight.shadow.bias = -.0006; keyLight.shadow.normalBias = .04;
    room.add(keyLight, keyLight.target);

    if (type === 'chateau' || type === 'roman' || type === 'caves') {
      portals = [passage('g', -2.65, 0, -6.5, .92, gothic ? 2.35 : 1.9, gothic ? 1.6 : .92),
        passage('d', 2.65, 0, -6.5, .92, gothic ? 2.35 : 1.9, gothic ? 1.6 : .92)];
      if (cellar) {
        spring = 2.4; rise = 2.6; h = 6;
        base.set(-.27, 1.8, 8.25); aim.set(0, 1.95, -5);
        vent(0, 3.67, .87, 0x9ad9cd);
        for (const z of [-5.9, -2.4, 1.1, 4.6]) {
          arch(0, 0, z, 5.35, 2.1, 2.55, 0x815747, .43, .61);
          for (const s of [-1, 1]) {
            box(s * 5.49, 2.04, z, .82, .22, .87, 0x978575);
            box(s * 5.49, .21, z, .92, .42, .94, 0x66564b);
          }
        }
      } else if (type === 'roman') {
        base.set(.9, 2, 8.3); aim.y = 2.4;
        for (const z of [-5.85, -1.5, 2.85]) {
          for (const x of [-4.8, 4.8]) pillar(x, z, 3.25, color);
          arch(0, 3.25, z, 4.55, 0, 2.82, color, .47, .56);
        }
      }
    } else if (type === 'aqueduc') {
      w = 8; h = 5.5; spring = 2.1; rise = 2.8; aim.y = 2.2;
      base.set(-.45, 1.55, 6.1); aim.set(-.25, 1.95, -4.5);
      portals = [passage('g', -1.75, 0, -6.5, .78, 1.65, .8), passage('d', 1.85, .9, -6.5, .7, 1.6, .7)];
      stairs(1.8, -1, 1.85, -6.1, 0, .9, 1.4, 7);
    } else if (type === 'partage') {
      base.set(1, 2.4, 8.3); aim.set(0, 2.1, -3.8);
      portals = [passage('g', -3.1, 0, -6.5, .8, 1.9, .8), passage('d', 3.1, 0, -6.5, .8, 1.9, .8),
        passage('annexe', 0, .5, -6.5, .65, 1.5, .75)];
      cylinder(0, .33, -.1, 1.7, .6, 0x526a64, 1.7, 8);
      cylinder(0, .62, -.1, 1.49, .025, 0x182c29, 1.49, 8);
      water(0, .65, -.1, 2.3, 2.3, 0x294b3c);
      rod([0, .12, -6.2], [0, .12, -1.3], .13, 0x3f534e);
      stairs(0, -3.6, 0, -6.3, 0, .5, 1.3, 4);
      wall(3, 7, -5.3, -4.8, color, [], PI / 4);
      wall(3, 7, 5.3, -4.8, color, [], -PI / 4);
    } else if (type === 'reservoir' || type === 'egouts') {
      w = 16; h = 12; spring = 5.3; rise = 5.4; aim.y = 3.6;
      base.set(1.15, 3.3, 9.3); aim.set(-.2, 4.1, -5);
      water(0, -.1, -1, 16, 23, sewer ? 0x344f2a : 0x214649);
      if (sewer) {
        // Les deux passages s'ouvrent au ras du quai : la rigole y entre de plain-pied.
        portals = [passage('g', -3.1, .27, -6.5, .85, 2.1, 1.25), passage('d', 3.2, .27, -6.5, .95, 2, 1.1)];
        box(-.05, -.115, -5.48, 9.9, .77, 2.16, 0x536b6b);
      } else {
        base.set(1.15, 2.7, 10.1); aim.y = 2.65;
        vent(-3.15, 7.2, 1.45, 0xa4ceff);
        portals = [passage('g', -3.1, 1.45, -6.5, .85, 2.1, 1.25), passage('d', 3.2, .32, -6.5, .95, 2, 1.1)];
        box(2.6, .12, 2, 2.6, .3, 17, 0x526a6a);
        box(-.5, 1.26, -4.8, 8, .35, 2.5, 0x536b6b);
        stairs(2.7, .9, 2.7, -4.4, .28, 1.44, 2, 9);
        rail([-4.4, 1.44, -3.5], [1.6, 1.44, -3.5]);
      }
      for (const x of sewer ? [-6.6, 6.6] : [-6.6, -.1, 6.6]) pillar(x, -5.2, 8.2, color, true);
      if (sewer) {
        vent(0, 6.96, 2.36, 0x70ffe0);
        box(0, 4.15, -5.61, 13.4, .18, 1.62, 0x475957);
        rail([-6.6, 4.24, -4.85], [6.6, 4.24, -4.85]);
        for (const side of [-1, 1]) {
          const x = side * 6.87;
          for (const y of [4.52, 5.39]) {
            rod([x, y, -6.6], [x, y, 10], .35, 0x84604c);
            for (let z = -5; z < 9; z += 3.4) {
              bake(baseRod, x, y, z, 0x3c4340, PI / 2, 0, 0, [.43, .16, .43]);
              box(x + side * .5, y, z, .75, .3, .16, 0x4d4a3e);
            }
          }
        }
        water(5.7, 3.55, -5.7, 1.4, 7.2, 0x48632d, true);
        box(5.7, 7.25, -6.1, 1.95, .32, 1.2, 0x4e6153);
      }
    } else if (type === 'regard') {
      w = 9; h = 14; spring = 11; rise = 3.1; aim.y = 3.35;
      base.set(.75, 2, 7.8); aim.set(0, 3.6, -3);
      portals = [passage('g', -2.8, 0, -6.5, .7, 1.8, .85), passage('d', .25, 2.5, -6.5, .7, 1.75, .9),
        passage('annexe', 2.9, .35, -6.5, .6, 1.55, .6)];
      stairs(-1, 3, -1.75, -1, 0, 1.1, 1.8, 8);
      box(-1, 1, -1.25, 3.1, .2, 1.2, 0x647777);
      stairs(.25, -1.5, .25, -6.3, 1.1, 2.5, 1.6, 9);
      for (let z = -5; z < 3; z += .6) rod([-3, 10.5, z], [3, 10.5, z], .035, 0x657c7c);
      const daylight = new THREE.PointLight(0xc3e2dc, 80, 20, 1.7); daylight.position.set(0, 9.5, -2); room.add(daylight);
    } else if (type === 'baptistere') {
      w = 10; h = 8; spring = 3.8; rise = 3.5; aim.y = 3.5;
      base.set(-.3, 2.8, 7.5); aim.set(0, 3.7, -2);
      for (const x of [-2.35, 2.35]) pillar(x, -3.3, 6.25, color);
      cylinder(0, 6.4, -3.3, 2.5, .55, 0x777877, 2.35, 24);
      ring(0, 6.1, -3.3, 1.15, .13, 0x333a38, PI / 2);
      const hole = new THREE.Mesh(new THREE.CircleGeometry(1.05, 32), dark);
      hole.rotation.x = PI / 2; hole.position.set(0, 6.11, -3.3); room.add(hole);
      worm = new THREE.Mesh(new THREE.PlaneGeometry(1.65, 3.3), verMat);
      worm.position.set(0, 4.4, -2.65); room.add(worm);
      hotspot('ver', 0, 4.3, -2.65, 1.15, 3.2);
      for (let i = 0; i < 5; i++) {
        const drop = new THREE.Mesh(new THREE.SphereGeometry(.027, 6, 6), blood);
        drop.scale.y = 1.8; drop.position.set((i - 2) * .28, 4, -2.85);
        room.add(drop); drops.push(drop);
      }
      water(0, .07, -2.7, 1.2, 1.7, 0x3e1820);
      torch(-3, 1.6, -3.2, 0xe4a075, 14); torch(3, 1.6, -3.2, 0xe4a075, 14);
    } else if (type === 'collecteur') {
      w = 16; h = 10; spring = 4; rise = 5.5; aim.y = 3;
      base.set(-.7, 1.75, 7.4); aim.set(0, 3.3, -5);
      portals = [-4.7, 0, 4.7].map(x => passage('', x, -.5, -6.5, 1.6, 2.4, 1.6));
      water(0, -.1, -1, 17, 24, 0x253e38); boat();
      const head = new THREE.IcosahedronGeometry(.75, 1);
      bake(head, 0, 5.7, -6.1, 0x627e72, 0, 0, 0, [1, 1.15, .9]); head.dispose();
      for (const x of [-.57, .57]) {
        const horn = new THREE.ConeGeometry(.16, .75, 5);
        bake(horn, x, 6.5, -6.05, 0x667d70, 0, 0, x * -.6); horn.dispose();
      }
      box(0, 5.42, -5.65, .7, .32, .55, 0x5e7565);
      water(0, 2.5, -5.45, .32, 5, 0x526b3a, true);
    } else if (type === 'remise') {
      w = 9; h = 6; spring = 2.5; rise = 3;
      base.set(-.6, 1.8, 6.5); aim.set(.1, 2.1, -3.3);
      for (const side of [-1, 1]) {
        for (const y of [.7, 1.65, 2.6]) {
          box(side * 2.6, y, -4.4, 2.7, .13, 1, 0x655441);
          for (let i = 0; i < 4; i++) {
            const x = side * (1.6 + i * .59), tall = .27 + random() * .23;
            cylinder(x, y + tall / 2 + .06, -4.3, .095, tall, shade(0x4a3533), .08, 8);
            cylinder(x, y + tall + .13, -4.3, .032, .17, 0x493b30, .032, 8);
          }
        }
        box(side * 3.9, 1.5, -4.4, .12, 3, 1, 0x554736);
      }
      torch(-1.7, 2.1, -3, 0xffbe7c, 23); torch(2, 3.4, -4, 0xeeb074, 16);
    } else if (type === 'kitz') {
      w = 9; h = 6; spring = 2.6; rise = 3;
      base.set(.7, 1.5, 6.4); aim.set(0, 1.6, -2);
      arch(0, 0, -6.2, 1.8, 2.1, 1.8, color);
      for (let x = -1.65; x < 1.7; x += .3) rod([x, .05, -6], [x, 2.1 + archY(x, 1.8, 1.8), -6], .035, 0x424b48);
      rod([-1.7, .85, -6], [1.7, .85, -6], .04, 0x444b47);
      tricycle();
    } else if (type === 'porte') {
      w = 12;
      portals = [passage('', 0, 0, -6.5, 1.6, 2.25, 1.7)];
      for (const side of [-1, 1]) {
        const hinge = new THREE.Group(); hinge.position.set(side * 1.55, 0, -5.7); room.add(hinge);
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.53, 3.3, .15), dark);
        leaf.position.set(-side * .76, 1.65, 0); leaf.castShadow = true; hinge.add(leaf);
        for (let i = 0; i < 5; i++) {
          const bar = new THREE.Mesh(new THREE.BoxGeometry(.035, 3.25, .1), dark);
          bar.position.set(-side * (.14 + i * .3), 1.65, .12); hinge.add(bar);
        }
        doors.push({hinge, side});
      }
      hotspot('lettres', 0, 4.3, -5.8, 3.7, .36);
      torch(-2.2, 2.6, -5.3); torch(2.2, 2.6, -5.3);
    } else if (type === 'bouche') {
      w = 12; h = 8; spring = 3.2; rise = 3.8; aim.y = 2.85;
      portals = [passage('', 0, 0, -6.5, 1.75, 1.5, 1.75)];
      for (const r of [1.9, 2.08]) ring(0, 2.12, -5.95, r, .095, 0x52665b);
      for (let i = 0; i < 16; i++) {
        const a = i * PI / 8;
        cylinder(Math.cos(a) * 2, 2.12 + Math.sin(a) * 2, -5.88, .08, .1, 0x82917a, .08, 6);
      }
      const coverGeometry = new THREE.CylinderGeometry(1.77, 1.77, .15, 40); coverGeometry.rotateX(PI / 2);
      const cover = new THREE.Mesh(coverGeometry, dark);
      cover.rotation.y = .32; cover.position.set(3.1, 1.84, -4.9); room.add(cover);
      const badge = new THREE.Mesh(new THREE.PlaneGeometry(1.65 * 536 / 627, 1.65), crestMat);
      badge.position.z = .09; cover.add(badge);
      const green = new THREE.PointLight(0x7bab51, 32, 12, 1.6);
      green.position.set(0, 1.3, -6.5); room.add(green);
      hotspot('bouche', 0, 2.12, -5.7, 3.55, 3.6);
    }
    const flooded = type === 'reservoir' || type === 'egouts' || type === 'collecteur';
    if (!flooded) paving(w, -14, 15, 0, gothic ? 0x67737c : 0x485e5d);
    else box(0, -.7, 0, w, .4, 30, 0x243337);
    const openings = gothic ? [-2.24, 0, 2.24].map(x => {
      const r = x ? .76 : .99;
      return passage('', x, 4.96, -6.8, r, r * 4, r * 1.4);
    }) : [];
    const masonry = cellar ? 0x9c5945 : color;
    wall(w, h, 0, -6.8, masonry, [...portals, ...openings], 0, cellar);
    for (const s of [-1, 1]) wall(21, h, s * w / 2, 3.5, shade(masonry), [], -s * PI / 2, cellar);
    vault(w, spring, rise, -6.5, 13, shade(color, .05));
    for (const p of portals) corridor(p, color);
    if (gothic) {
      lancets(openings);
      const moon = new THREE.PointLight(0x739eff, 72, 10, 1.8);
      moon.position.set(-1.55, 7.8, -5.1); room.add(moon);
      box(3.7, 4.7, -5.6, 5.7, .24, 1.9, 0x788997);
      box(3.7, 5.63, -4.7, 5.7, .15, .26, 0x819098);
      for (let x = 1; x < 6.5; x += .52) {
        arch(x + .25, 4.82, -4.7, .2, .25, .36, 0x758794, .075, .2, false);
      }
      for (const x of [1.5, 3.7, 5.7]) for (let n = 0; n < 3; n++) {
        box(x, 4.3 + n * .12, -5.3, .3 + n * .08, .12, .5 + n * .3, 0x647d8d);
      }
      for (const z of [-6, -1, 4, 10]) {
        for (const x of [-5.9, 5.9]) pillar(x, z, 4.1, color, true);
        arch(0, 4.18, z, 5.72, 0, 7.12, 0x8293a4, .34, .43);
      }
      for (let z = -6; z < 10; z += 5) for (const direction of [-1, 1]) {
        const curve = [];
        for (let i = 0; i <= 24; i++) {
          const x = -w / 2 + w * i / 24;
          curve.push(V(x, spring + archY(x, w / 2, rise) - .06, z + (direction === 1 ? i / 24 : 1 - i / 24) * 5));
        }
        const rib = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curve), 32, .12, 8, false);
        bake(rib, 0, 0, 0, 0x819098); rib.dispose();
      }
      torch(-4.4, 2.57, -5.42, 0xff9a42, 48);
      torch(4.4, 2.57, -5.42, 0xff9a42, 31);
    } else if (cellar || type === 'roman' || type === 'egouts') {
      torch(-4.47, 2.1, -4.85, 0xffad58, 40);
      torch(4.53, 2.23, -4.9, wet ? 0xb4ffd6 : 0xff914a, 28);
    } else {
      torch(-w / 2 + .7, 2.1, -4.4, 0xdcbd86, wet ? 15 : 23);
      torch(w / 2 - .7, 2.4, 1.1, 0xadc5b1, 11);
    }
    const largeur = {chateau:.3, roman:.6, caves:.9, egouts:1.2, bouche:1.5}[type];
    if (largeur) rigole(type, largeur, good);
    else filet(type);
    if (type === 'caves') poster('affiche-theses-secte-vampirique', 640 / 889, 0, 1.95, -6.52, 1.15);
    if (type === 'egouts') poster('affiche-tyran-satanique', 640 / 905, -1.2, 2.1, -6.52, 1.25);
    if (trace) relic(trace);
    flush();
    renderer.shadowMap.needsUpdate = true;
    camera.position.copy(base); camera.lookAt(aim); camera.updateMatrixWorld();
  }
  function size(w, h, dpr, footer) {
    const margin = h < 500 ? Math.min(footer, h * .3) : 0;
    if (w === width && h === height && margin === bottom) return;
    width = w; height = h; bottom = margin;
    renderer.setPixelRatio(Math.min(dpr, 1.5, Math.sqrt(2e6 / (w * h))));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(26 * PI / 180) / Math.min(1, camera.aspect / 1.15)));
    camera.setViewOffset(w, h, 0, margin * .55, w, h);
    camera.updateProjectionMatrix();
  }
  function set(type, trace, good = '') {
    if (type !== key) { key = type; build(type, trace, good); }
  }
  function rect(name) {
    const p = points[name]; if (!p) return null;
    const bounds = {x:Infinity, y:Infinity, right:-Infinity, bottom:-Infinity};
    for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) {
      const v = V(p.x + a * p.w / 2, p.y + b * p.h / 2, p.z + c * p.d / 2).project(camera);
      const x = (v.x + 1) * width / 2, y = (1 - v.y) * height / 2;
      bounds.x = Math.min(bounds.x, x); bounds.y = Math.min(bounds.y, y);
      bounds.right = Math.max(bounds.right, x); bounds.bottom = Math.max(bounds.bottom, y);
    }
    return bounds;
  }
  function move(name) { goal = points[name] || null; }
  function draw(t, cam, opened, blocked) {
    if (lost) return;
    if (!calme && !blocked) {
      look.x += (pointer.x - look.x) * .035; look.y += (pointer.y - look.y) * .035;
    } else { look.x *= .9; look.y *= .9; }
    camera.position.copy(base);
    const target = aim.clone();
    if (cam.z > 1 && goal) {
      const k = Math.min(1, (cam.z - 1) / 7);
      camera.position.lerp(V(goal.x, goal.y - goal.h / 2 + 1.55, goal.z + 1), k);
      target.lerp(V(goal.x, goal.y, goal.z - 3), k);
    } else if (cam.z < 1) camera.position.z += (1 - cam.z) * 1.8;
    camera.position.x += look.x * .11; target.x += look.x * .18; target.y += look.y * .09;
    camera.lookAt(target); camera.updateMatrixWorld();
    const time = calme ? 0 : t;
    waterMap.offset.set(time * .008, time * .019);
    flowMap.offset.y = time * .23;
    animateStream(time);
    if (!calme) sway(time);
    for (const l of lamps) {
      const f = calme ? 1 : 1 + Math.sin(t * 7 + l.phase) * .035 + Math.sin(t * 11 + l.phase) * .025;
      l.light.intensity = l.intensity * f; l.flame.scale.y = 2 * f;
    }
    if (worm && window.Ver) {
      verContext.clearRect(0, 0, 256, 512);
      window.Ver.suspendu(verContext, 128, 18, 365, 19, time);
      verTexture.needsUpdate = true; worm.quaternion.copy(camera.quaternion);
      drops.forEach((drop, i) => { drop.position.y = 5.85 - ((time * .6 + i * .19) % 1) ** 2 * 5.7; });
    }
    doors.forEach(d => { d.hinge.rotation.y = d.side * opened * PI * .47; });
    if (opened > 0) renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
  }
  function onPointer(e) {
    if (e.pointerType !== 'mouse') return;
    pointer = {x:Math.max(-1, Math.min(1, e.clientX / width * 2 - 1)), y:1 - e.clientY / height * 2};
  }
  window.addEventListener('pointermove', onPointer, {passive:true});
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault(); lost = true; window.dispatchEvent(new Event('dedale:3d-perdu'));
  });
  canvas.addEventListener('webglcontextrestored', () => {
    lost = false; window.dispatchEvent(new Event('dedale:3d-retabli'));
  });
  return {size, set, rect, move, draw};
}
