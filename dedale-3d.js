import * as THREE from './egouts/vendor/three.module.js';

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
  let points = {}, lamps = [], waters = [], drops = [], doors = [], worm = null;
  let pointer = {x:0, y:0}, look = {x:0, y:0}, lost = false;
  let positions = [], normals = [], uvs = [], colors = [];
  const baseBox = new THREE.BoxGeometry(1, 1, 1);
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
  const fireMat = new THREE.MeshBasicMaterial({color:0xffd996});
  const crest = new THREE.TextureLoader().load('/images/putride/blason-orne-dedale.webp',
    undefined, undefined, e => console.error('Le dedale : blason indisponible.', e));
  crest.colorSpace = THREE.SRGBColorSpace;
  const crestMat = new THREE.MeshLambertMaterial({map:crest, color:0xb6c99f, emissive:0x10180c, transparent:true, depthWrite:false});
  const verCanvas = document.createElement('canvas'); verCanvas.width = 256; verCanvas.height = 512;
  const verContext = verCanvas.getContext('2d');
  const verTexture = new THREE.CanvasTexture(verCanvas); verTexture.colorSpace = THREE.SRGBColorSpace;
  const verMat = new THREE.MeshBasicMaterial({map:verTexture, transparent:true, depthWrite:false});
  const blood = new THREE.MeshLambertMaterial({color:0x641e29});

  // Static masonry is merged once per room, not redrawn stone by stone every frame.
  function bake(geometry, x, y, z, color, rx = 0, ry = 0, rz = 0, scale = [1, 1, 1]) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    const m = new THREE.Matrix4().compose(V(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(...scale));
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
    const g = new THREE.CylinderGeometry(radius, radius, diff.length(), 8);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), diff.clone().normalize()));
    bake(g, ...va.add(vb).multiplyScalar(.5).toArray(), color); g.dispose();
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
  function wall(w, h, x, z, color, holes = [], rotation = 0) {
    const blockH = .46;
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
        for (let edge = lo; edge < hi - .015;) {
          const blockW = Math.min(.62 + random() * .48, hi - edge), u = edge + blockW / 2;
          const xx = x + u * Math.cos(rotation), zz = z - u * Math.sin(rotation);
          box(xx - Math.sin(rotation) * .3, y, zz - Math.cos(rotation) * .3,
            blockW + .01, blockH + .01, .17, 0x303e43, rotation);
          box(xx, y, zz, Math.max(.01, blockW - .018), blockH - .018,
            .5 + random() * .025, shade(color, .18), rotation);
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
  function torch(x, y, z, color = 0xffbb73, intensity = 24) {
    rod([x, y - .45, z - .13], [x, y, z], .045, 0x3c3330);
    cylinder(x, y - .025, z, .13, .15, 0x453b30, .17, 8);
    const flame = new THREE.Mesh(new THREE.SphereGeometry(.1, 8, 8), fireMat);
    flame.position.set(x, y + .15, z); flame.scale.set(.75, 2, .75); room.add(flame);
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
  function heraldry(x, y, z, size) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size * 536 / 627, size), crestMat);
    mesh.position.set(x, y, z); room.add(mesh);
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
      if (kind === 'huysmans' || kind === 'fontaines') book(x, y, z, kind === 'fontaines');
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
  }
  function build(type, trace) {
    if (room) {
      scene.remove(room);
      room.traverse(o => { if (o.isMesh) o.geometry.dispose(); if (o.isLight && o.shadow) o.shadow.dispose(); });
      waters.forEach(o => o.material.dispose());
    }
    room = new THREE.Group(); scene.add(room);
    points = {}; lamps = []; waters = []; drops = []; doors = []; worm = null; goal = null;
    seed = [...type].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 17);
    const gothic = type === 'chateau' || type === 'porte';
    const sewer = type === 'egouts' || type === 'collecteur' || type === 'bouche';
    const wet = sewer || type === 'reservoir' || type === 'partage' || type === 'aqueduc';
    const color = gothic ? 0x718595 : type === 'caves' ? 0x777260 : 0x61797b;
    let w = gothic ? 14 : 12, h = gothic ? 13 : 7, spring = gothic ? 4.1 : 3.25, rise = gothic ? 7.5 : 3.25;
    let portals = [];
    base = V(gothic ? .7 : .3, 2.4, 9.8); aim = V(0, gothic ? 3.5 : 2.85, -5);
    scene.fog.color.set(sewer ? 0x102321 : 0x101c24);
    renderer.setClearColor(scene.fog.color);
    const ambient = new THREE.HemisphereLight(0x91b2d1, 0x303c3e, 1.5); room.add(ambient);
    const keyLight = new THREE.DirectionalLight(gothic ? 0x93b4e2 : 0x9db8bf, 1.1);
    keyLight.position.set(-4, 8, 4); keyLight.target.position.set(1, 1, -6);
    keyLight.castShadow = true; keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, {left:-11, right:11, top:12, bottom:-8, near:.1, far:40});
    keyLight.shadow.bias = -.0006; keyLight.shadow.normalBias = .04;
    room.add(keyLight, keyLight.target);

    if (type === 'chateau' || type === 'roman' || type === 'caves') {
      portals = [passage('g', -2.65, 0, -6.5, .92, gothic ? 2.35 : 1.9, gothic ? 1.6 : .92),
        passage('d', 2.65, 0, -6.5, .92, gothic ? 2.35 : 1.9, gothic ? 1.6 : .92)];
      if (type === 'caves') { spring = 2.4; rise = 2.6; h = 6; }
    } else if (type === 'aqueduc') {
      w = 8; h = 5.5; spring = 2.1; rise = 2.8; aim.y = 2.2;
      base.set(-.45, 1.55, 6.1); aim.set(-.25, 1.95, -4.5);
      portals = [passage('g', -1.75, 0, -6.5, .78, 1.65, .8), passage('d', 1.85, .9, -6.5, .7, 1.6, .7)];
      stairs(1.8, -1, 1.85, -6.1, 0, .9, 1.4, 7);
      water(-1.3, .04, 1, .65, 19, 0x27464a);
    } else if (type === 'partage') {
      base.set(1, 2.4, 8.3); aim.set(0, 2.1, -3.8);
      portals = [passage('g', -3.1, 0, -6.5, .8, 1.9, .8), passage('d', 3.1, 0, -6.5, .8, 1.9, .8),
        passage('annexe', 0, .5, -6.5, .65, 1.5, .75)];
      cylinder(0, .33, -.1, 1.7, .6, 0x526a64, 1.7, 8);
      cylinder(0, .62, -.1, 1.49, .025, 0x182c29, 1.49, 8);
      water(0, .65, -.1, 2.3, 2.3, 0x294b3c);
      for (const x of [-3.1, 0, 3.1]) {
        rod([x, .12, -6.2], [x * .28, .12, -1.3], .13, 0x3f534e);
      }
      stairs(0, -3.6, 0, -6.3, 0, .5, 1.3, 4);
      wall(3, 7, -5.3, -4.8, color, [], PI / 4);
      wall(3, 7, 5.3, -4.8, color, [], -PI / 4);
    } else if (type === 'reservoir' || type === 'egouts') {
      w = 16; h = 12; spring = 5.3; rise = 5.4; aim.y = 3.6;
      base.set(1.15, 3.3, 9.3); aim.set(-.2, 4.1, -5);
      portals = [passage('g', -3.1, 1.45, -6.5, .85, 2.1, 1.25), passage('d', 3.2, .32, -6.5, .95, 2, 1.1)];
      water(0, -.1, -1, 16, 23, sewer ? 0x344f2a : 0x214649);
      box(2.6, .12, 2, 2.6, .3, 17, 0x526a6a);
      box(-.5, 1.26, -4.8, 8, .35, 2.5, 0x536b6b);
      stairs(2.7, .9, 2.7, -4.4, .28, 1.44, 2, 9);
      rail([-4.4, 1.44, -3.5], [1.6, 1.44, -3.5]);
      for (const x of [-6.6, -.1, 6.6]) pillar(x, -5.2, 8.2, color, true);
      if (sewer) {
        water(5.7, 3.55, -5.7, 1.4, 7.2, 0x48632d, true);
        box(5.7, 7.25, -6.1, 1.95, .32, 1.2, 0x4e6153);
        heraldry(1.25, 5.7, -6.44, 1.45);
      }
    } else if (type === 'regard') {
      w = 9; h = 14; spring = 11; rise = 3.1; aim.y = 3.35;
      base.set(.75, 2, 7.8); aim.set(0, 4.15, -3);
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
      heraldry(-2.1, 4.9, -6.17, .6);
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
      portals = [passage('', 0, .1, -6.5, 1.75, 1.5, 1.75)];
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
      water(0, .02, 1, 1.5, 17, 0x315232);
      const green = new THREE.PointLight(0x7bab51, 32, 12, 1.6);
      green.position.set(0, 1.3, -6.5); room.add(green);
      hotspot('bouche', 0, 2.12, -5.7, 3.55, 3.6);
    }
    const flooded = type === 'reservoir' || type === 'egouts' || type === 'collecteur';
    if (!flooded) paving(w, -14, 15, 0, gothic ? 0x67737c : 0x485e5d);
    else box(0, -.7, 0, w, .4, 30, 0x243337);
    wall(w, h, 0, -6.8, color, portals);
    wall(24, h, -w / 2, 2, shade(color), [], PI / 2);
    wall(24, h, w / 2, 2, shade(color), [], -PI / 2);
    vault(w, spring, rise, -6.5, 13, shade(color, .05));
    for (const p of portals) corridor(p, color);
    if (gothic) {
      box(3.7, 4.7, -5.6, 5.7, .24, 1.9, 0x788997);
      box(3.7, 5.63, -4.7, 5.7, .15, .26, 0x819098);
      for (let x = 1; x < 6.5; x += .52) {
        arch(x + .25, 4.82, -4.7, .2, .25, .36, 0x758794, .075, .2, false);
      }
      for (const x of [1.5, 3.7, 5.7]) for (let n = 0; n < 3; n++) {
        box(x, 4.3 + n * .12, -5.3, .3 + n * .08, .12, .5 + n * .3, 0x647d8d);
      }
      for (const z of [-6, -1, 4, 10]) for (const x of [-5.9, 5.9]) pillar(x, z, 4.1, color, true);
      for (let z = -6; z < 10; z += 5) for (const direction of [-1, 1]) {
        const curve = [];
        for (let i = 0; i <= 24; i++) {
          const x = -w / 2 + w * i / 24;
          curve.push(V(x, spring + archY(x, w / 2, rise) - .06, z + (direction === 1 ? i / 24 : 1 - i / 24) * 5));
        }
        const rib = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curve), 32, .12, 8, false);
        bake(rib, 0, 0, 0, 0x819098); rib.dispose();
      }
      for (const x of [-1.4, 1.4]) {
        const shape = new THREE.Shape();
        shape.moveTo(-.47, 0); shape.lineTo(-.47, 1.6);
        for (let i = 0; i <= 20; i++) {
          const u = -.47 + .94 * i / 20; shape.lineTo(u, 1.6 + archY(u, .47, .9));
        }
        shape.lineTo(.47, 0); shape.closePath();
        const glass = new THREE.ShapeGeometry(shape);
        bake(glass, x, 5.1, -6.4, 0x345a7e); glass.dispose();
        arch(x, 5.1, -6.35, .47, 1.6, .9, 0x8898a1, .13, .15);
        rod([x, 5.1, -6.17], [x, 7.35, -6.17], .035, 0x606c70);
      }
      torch(-4.4, 2.4, -4.8, 0xffb865, 27);
      torch(4.6, 2.5, .3, 0xf2b572, 26);
    } else {
      torch(-w / 2 + .7, 2.1, -4.4, 0xdcbd86, wet ? 15 : 23);
      torch(w / 2 - .7, 2.4, 1.1, 0xadc5b1, 11);
    }
    if (type === 'caves' || type === 'partage') heraldry(1.5, 3.8, -6.44, .38);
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
  function set(type, trace) {
    if (type !== key) { key = type; build(type, trace); }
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
