import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import gsap from 'gsap'

const rand = (a, b) => a + Math.random() * (b - a)

function radialTexture(inner, outer, size = 128) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grd.addColorStop(0, inner)
  grd.addColorStop(1, outer)
  g.fillStyle = grd
  g.fillRect(0, 0, size, size)
  const t = new THREE.CanvasTexture(c)
  t.encoding = THREE.sRGBEncoding
  return t
}

// ——— Geometry builders ———
function buildHandi(env) {
  const group = new THREE.Group()
  const copper = new THREE.MeshStandardMaterial({ color: 0xa8521f, metalness: 1, roughness: 0.3, envMap: env, envMapIntensity: 0.75 })
  const brass = new THREE.MeshStandardMaterial({ color: 0xc99a3e, metalness: 1, roughness: 0.25, envMap: env, envMapIntensity: 0.8 })
  const inner = new THREE.MeshStandardMaterial({ color: 0x3a1a0c, metalness: 0.6, roughness: 0.6, side: THREE.BackSide, envMap: env })

  // Pot silhouette: flat base → round belly → narrow neck → flared rim
  const profile = [
    [0.0, 0.0], [0.7, 0.0], [1.15, 0.08], [1.45, 0.3], [1.62, 0.62], [1.66, 0.95],
    [1.58, 1.3], [1.38, 1.6], [1.18, 1.78], [1.1, 1.9], [1.14, 2.0], [1.28, 2.08], [1.3, 2.13],
  ].map(([x, y]) => new THREE.Vector2(x, y))
  const body = new THREE.Mesh(new THREE.LatheGeometry(profile, 96), copper)
  const innerProfile = profile.map((v) => new THREE.Vector2(Math.max(0, v.x - 0.06), v.y + 0.02))
  const bodyIn = new THREE.Mesh(new THREE.LatheGeometry(innerProfile, 64), inner)
  group.add(body, bodyIn)

  const band = new THREE.Mesh(new THREE.TorusGeometry(1.655, 0.045, 12, 120), brass)
  band.rotation.x = Math.PI / 2
  band.position.y = 0.95
  const band2 = band.clone()
  band2.scale.setScalar(0.955)
  band2.position.y = 1.32
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.29, 0.05, 12, 120), brass)
  rim.rotation.x = Math.PI / 2
  rim.position.y = 2.13
  group.add(band, band2, rim)

  // Engraved dots around the belly
  const dotGeo = new THREE.SphereGeometry(0.035, 10, 10)
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2
    const d = new THREE.Mesh(dotGeo, brass)
    d.position.set(Math.cos(a) * 1.64, 1.14, Math.sin(a) * 1.64)
    group.add(d)
  }

  // Ring handles
  const handleGeo = new THREE.TorusGeometry(0.28, 0.055, 14, 40)
  ;[-1, 1].forEach((s) => {
    const h = new THREE.Mesh(handleGeo, brass)
    h.position.set(s * 1.66, 1.38, 0)
    h.rotation.y = Math.PI / 2
    group.add(h)
  })
  return group
}

function buildLid(env) {
  const group = new THREE.Group()
  const copper = new THREE.MeshStandardMaterial({ color: 0xb05a24, metalness: 1, roughness: 0.28, envMap: env, envMapIntensity: 0.75 })
  const brass = new THREE.MeshStandardMaterial({ color: 0xcfa04a, metalness: 1, roughness: 0.22, envMap: env, envMapIntensity: 0.85 })
  const pts = [[1.38, 0], [1.36, 0.05], [1.2, 0.16], [0.9, 0.34], [0.55, 0.46], [0.22, 0.52], [0, 0.53]]
    .map(([x, y]) => new THREE.Vector2(x, y))
  const dome = new THREE.Mesh(new THREE.LatheGeometry(pts, 96), copper)
  const under = new THREE.Mesh(new THREE.LatheGeometry(pts, 64), new THREE.MeshStandardMaterial({ color: 0x2a1208, metalness: 0.5, roughness: 0.5, side: THREE.BackSide }))
  const lip = new THREE.Mesh(new THREE.TorusGeometry(1.37, 0.045, 10, 100), brass)
  lip.rotation.x = Math.PI / 2
  const knobPts = [[0, 0], [0.16, 0], [0.09, 0.1], [0.1, 0.18], [0.2, 0.26], [0.16, 0.36], [0, 0.4]].map(([x, y]) => new THREE.Vector2(x, y))
  const knob = new THREE.Mesh(new THREE.LatheGeometry(knobPts, 40), brass)
  knob.position.y = 0.5
  group.add(dome, under, lip, knob)
  return group
}

function buildRice(env) {
  const group = new THREE.Group()
  const count = 1500
  const grainGeo = new THREE.SphereGeometry(0.05, 7, 5)
  grainGeo.scale(1, 0.32, 0.32)
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0, envMap: env, envMapIntensity: 0.4 })
  const mesh = new THREE.InstancedMesh(grainGeo, mat, count)
  const palette = [
    ...Array(14).fill(new THREE.Color('#f7eedb')),
    ...Array(4).fill(new THREE.Color('#f3b13c')),
    ...Array(2).fill(new THREE.Color('#e0671d')),
  ]
  const R = 1.12
  const dummy = new THREE.Object3D()
  for (let i = 0; i < count; i++) {
    const r = Math.sqrt(Math.random()) * R
    const a = Math.random() * Math.PI * 2
    const y = 1.92 + Math.sqrt(Math.max(0, 1 - (r * r) / (R * R))) * 0.42 + rand(-0.02, 0.03)
    dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r)
    dummy.rotation.set(rand(-0.6, 0.6), rand(0, Math.PI * 2), rand(-0.4, 0.4))
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
    mesh.setColorAt(i, palette[(Math.random() * palette.length) | 0])
  }
  group.add(mesh)

  // Masala-glazed chicken pieces
  const meatMat = new THREE.MeshStandardMaterial({ color: 0x6e220a, roughness: 0.5, metalness: 0.05, envMap: env, envMapIntensity: 0.35 })
  const meatGeo = new THREE.DodecahedronGeometry(0.2, 1)
  const pos = meatGeo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i)
    v.multiplyScalar(1 + (Math.sin(v.x * 21) + Math.cos(v.y * 17)) * 0.07)
    pos.setXYZ(i, v.x, v.y * 0.75, v.z)
  }
  meatGeo.computeVertexNormals()
  const spots = [[0.2, 0.15], [-0.45, 0.3], [0.5, -0.35], [-0.2, -0.55], [0.65, 0.4], [-0.7, -0.1]]
  spots.forEach(([x, z], i) => {
    const m = new THREE.Mesh(meatGeo, meatMat)
    const r2 = x * x + z * z
    m.position.set(x, 1.95 + Math.sqrt(Math.max(0, 1 - r2 / (R * R))) * 0.42, z)
    m.rotation.set(rand(0, 3), rand(0, 3), rand(0, 3))
    m.scale.setScalar(i % 2 ? 1 : 1.25)
    group.add(m)
  })

  // Mint leaves & boiled egg half for garnish
  const leafShape = new THREE.Shape()
  leafShape.moveTo(0, 0)
  leafShape.quadraticCurveTo(0.09, 0.08, 0, 0.2)
  leafShape.quadraticCurveTo(-0.09, 0.08, 0, 0)
  const leafGeo = new THREE.ShapeGeometry(leafShape)
  const mintMat = new THREE.MeshStandardMaterial({ color: 0x3f8a2c, roughness: 0.5, side: THREE.DoubleSide })
  for (let i = 0; i < 14; i++) {
    const l = new THREE.Mesh(leafGeo, mintMat)
    const r = rand(0, 0.9)
    const a = rand(0, Math.PI * 2)
    l.position.set(Math.cos(a) * r, 2.0 + Math.sqrt(Math.max(0, 1 - (r * r) / (R * R))) * 0.42, Math.sin(a) * r)
    l.rotation.set(-Math.PI / 2 + rand(-0.4, 0.4), 0, rand(0, Math.PI * 2))
    group.add(l)
  }
  // Halved boiled eggs, cut side up
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfaf6ec, roughness: 0.35 })
  const yolkMat = new THREE.MeshStandardMaterial({ color: 0xf2a91c, roughness: 0.6 })
  const makeEgg = () => {
    const egg = new THREE.Group()
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), whiteMat)
    shell.rotation.x = Math.PI
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.2, 28), whiteMat)
    face.rotation.x = -Math.PI / 2
    const yolk = new THREE.Mesh(new THREE.CircleGeometry(0.1, 24), yolkMat)
    yolk.rotation.x = -Math.PI / 2
    yolk.position.y = 0.004
    egg.add(shell, face, yolk)
    egg.scale.set(1, 1, 1.35)
    return egg
  }
  ;[[-0.05, 2.44, 0.38, 0.25], [0.42, 2.38, -0.15, -0.2]].forEach(([x, y, z, tilt]) => {
    const e = makeEgg()
    e.position.set(x, y, z)
    e.rotation.set(tilt, rand(0, 3), tilt * 0.5)
    group.add(e)
  })
  return group
}

function buildChilli() {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.18, -0.25, 0), new THREE.Vector3(0.22, -0.6, 0.02), new THREE.Vector3(0.08, -0.9, 0.05),
  ])
  const seg = 40
  const radial = 12
  const geo = new THREE.TubeGeometry(curve, seg, 0.075, radial, false)
  const pos = geo.attributes.position
  for (let i = 0; i <= seg; i++) {
    const t = i / seg
    const c = curve.getPointAt(t)
    const taper = 0.25 + 0.95 * Math.sin(Math.min(1, (1 - t) * 1.25) * Math.PI * 0.5)
    for (let j = 0; j <= radial; j++) {
      const k = i * (radial + 1) + j
      const v = new THREE.Vector3().fromBufferAttribute(pos, k).sub(c).multiplyScalar(taper).add(c)
      pos.setXYZ(k, v.x, v.y, v.z)
    }
  }
  geo.computeVertexNormals()
  const g = new THREE.Group()
  g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xc81d0e, roughness: 0.18, metalness: 0.05 })))
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.22, 8), new THREE.MeshStandardMaterial({ color: 0x3e7a1e, roughness: 0.5 }))
  stem.position.y = 0.1
  stem.rotation.z = -0.3
  g.add(stem)
  g.position.y = 0.45
  const wrap = new THREE.Group()
  wrap.add(g)
  return wrap
}

function buildStarAnise() {
  const s = new THREE.Shape()
  const n = 8
  for (let i = 0; i <= n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2
    const r = i % 2 === 0 ? 0.32 : 0.1
    const x = Math.cos(a) * r
    const y = Math.sin(a) * r
    if (i === 0) s.moveTo(x, y)
    else s.lineTo(x, y)
  }
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 3 })
  geo.center()
  return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x6b3518, roughness: 0.75 }))
}

function buildBayLeaf() {
  const s = new THREE.Shape()
  s.moveTo(0, -0.45)
  s.bezierCurveTo(0.22, -0.2, 0.2, 0.25, 0, 0.5)
  s.bezierCurveTo(-0.2, 0.25, -0.22, -0.2, 0, -0.45)
  const geo = new THREE.ShapeGeometry(s, 16)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.pow(pos.getX(i), 2) * 1.6)
  geo.computeVertexNormals()
  return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x7c8a35, roughness: 0.55, side: THREE.DoubleSide }))
}

function buildCardamom() {
  const geo = new THREE.SphereGeometry(0.11, 18, 14)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i)
    const ridge = 1 + Math.cos(Math.atan2(v.z, v.x) * 3) * 0.08
    pos.setXYZ(i, v.x * ridge, v.y * 1.7, v.z * ridge)
  }
  geo.computeVertexNormals()
  return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x95ab4c, roughness: 0.6 }))
}

function buildCinnamon() {
  const g = new THREE.Group()
  const mat = new THREE.MeshStandardMaterial({ color: 0x8b4a24, roughness: 0.85, side: THREE.DoubleSide })
  const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.9, 20, 1, true, 0, Math.PI * 1.7), mat)
  const roll2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.9, 20, 1, true, Math.PI * 0.4, Math.PI * 1.6), mat)
  g.add(roll, roll2)
  return g
}

function buildCashew() {
  return new THREE.Mesh(
    new THREE.TorusGeometry(0.13, 0.075, 14, 24, Math.PI * 1.15),
    new THREE.MeshStandardMaterial({ color: 0xe9c88d, roughness: 0.4 }),
  )
}

function buildClove() {
  const g = new THREE.Group()
  const mat = new THREE.MeshStandardMaterial({ color: 0x3d1e10, roughness: 0.7 })
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.012, 0.3, 8), mat)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), mat)
  head.position.y = 0.17
  g.add(stem, head)
  return g
}

// ——— Scene ———
export function createBiryaniScene(canvas, { reducedMotion = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  renderer.outputEncoding = THREE.sRGBEncoding
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.9

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
  camera.position.set(0, 3.2, 10)
  const lookTarget = new THREE.Vector3(0, 1.3, 0)

  // Lights: warm key, ember rim, glow from inside the pot
  scene.add(new THREE.HemisphereLight(0xffe3c0, 0x1a0904, 0.3))
  const key = new THREE.SpotLight(0xffd6a3, 1.5, 40, Math.PI / 6, 0.6, 1.2)
  key.position.set(4, 9, 6)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0xff6a1f, 1.3)
  rim.position.set(-6, 4, -6)
  scene.add(rim)
  const fill = new THREE.DirectionalLight(0xffb070, 0.3)
  fill.position.set(-4, 1, 6)
  scene.add(fill)
  const potGlow = new THREE.PointLight(0xff8a2a, 0, 6, 2)
  potGlow.position.set(0, 2.9, 0)
  scene.add(potGlow)

  const world = new THREE.Group()
  scene.add(world)
  const stage = new THREE.Group()
  world.add(stage)

  const handi = buildHandi(env)
  const rice = buildRice(env)
  const lid = buildLid(env)
  lid.position.y = 2.13
  const lidPivot = new THREE.Group()
  lidPivot.add(lid)
  stage.add(handi, rice, lidPivot)

  // Soft contact shadow + warm floor glow
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(5.5, 5.5),
    new THREE.MeshBasicMaterial({ map: radialTexture('rgba(0,0,0,0.75)', 'rgba(0,0,0,0)'), transparent: true, depthWrite: false }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.01
  stage.add(shadow)
  const floorGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(11, 11),
    new THREE.MeshBasicMaterial({ map: radialTexture('rgba(255,140,40,0.22)', 'rgba(255,120,30,0)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  )
  floorGlow.rotation.x = -Math.PI / 2
  floorGlow.position.y = 0.005
  stage.add(floorGlow)

  // Orbiting spices
  const builders = [buildChilli, buildStarAnise, buildBayLeaf, buildCardamom, buildCinnamon, buildCashew, buildClove]
  const spices = []
  const spiceCount = 24
  for (let i = 0; i < spiceCount; i++) {
    const make = builders[i % builders.length]
    const obj = make()
    const holder = new THREE.Group()
    holder.add(obj)
    const angle = (i / spiceCount) * Math.PI * 2 + rand(-0.15, 0.15)
    const radius = rand(2.4, 3.4)
    const height = rand(0.3, 3.9)
    const s = rand(0.9, 1.4)
    obj.scale.setScalar(s)
    obj.rotation.set(rand(0, 6), rand(0, 6), rand(0, 6))
    holder.userData = {
      angle, radius, height, speed: rand(0.05, 0.12) * (i % 2 ? 1 : -0.6),
      spin: new THREE.Vector3(rand(-0.8, 0.8), rand(-0.8, 0.8), rand(-0.5, 0.5)),
      bob: rand(0, Math.PI * 2), emerge: 0,
    }
    spices.push(holder)
    stage.add(holder)
  }

  // Steam sprites
  const steamTex = radialTexture('rgba(255,245,230,0.55)', 'rgba(255,245,230,0)')
  const steam = []
  for (let i = 0; i < 46; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, transparent: true, depthWrite: false, opacity: 0 }))
    sp.userData = { life: Math.random(), speed: rand(0.12, 0.22), drift: rand(-0.4, 0.4), phase: rand(0, 6), r: rand(0, 0.8), a: rand(0, 6.28) }
    steam.push(sp)
    stage.add(sp)
  }

  // Embers
  const emberCount = 160
  const emberGeo = new THREE.BufferGeometry()
  const emberPos = new Float32Array(emberCount * 3)
  const emberSpeed = new Float32Array(emberCount)
  for (let i = 0; i < emberCount; i++) {
    emberPos[i * 3] = rand(-6, 6)
    emberPos[i * 3 + 1] = rand(-1, 7)
    emberPos[i * 3 + 2] = rand(-5, 3)
    emberSpeed[i] = rand(0.15, 0.5)
  }
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3))
  const embers = new THREE.Points(emberGeo, new THREE.PointsMaterial({
    size: 0.07, map: radialTexture('rgba(255,200,120,1)', 'rgba(255,120,30,0)', 64), color: 0xffb35c,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85,
  }))
  scene.add(embers)

  // ——— State ———
  const state = { steam: 0, lidOpen: 0, progress: 0, layout: { x: 2.1, scale: 1, camZ: 10 } }
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const drag = { active: false, lastX: 0, vel: 0, rot: 0 }

  function applyLid() {
    const t = state.lidOpen
    lidPivot.position.set(-1.1 * t, 1.25 * t, 0.2 * t)
    lidPivot.rotation.z = 0.75 * t
    lidPivot.rotation.x = -0.12 * t
  }

  function resize() {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const mobile = w < 760
    state.layout = mobile ? { x: 0, y: 0, scale: 0.7, camZ: 12 } : { x: camera.aspect > 1.6 ? 2.9 : 2.2, y: -0.35, scale: 0.8, camZ: 11.5 }
    camera.updateProjectionMatrix()
  }

  const onPointerMove = (e) => {
    const r = canvas.getBoundingClientRect()
    pointer.tx = ((e.clientX - r.left) / r.width) * 2 - 1
    pointer.ty = ((e.clientY - r.top) / r.height) * 2 - 1
    if (drag.active) {
      const dx = e.clientX - drag.lastX
      drag.vel = dx * 0.006
      drag.rot += drag.vel
      drag.lastX = e.clientX
    }
  }
  const onPointerDown = (e) => {
    drag.active = true
    drag.lastX = e.clientX
    canvas.style.cursor = 'grabbing'
  }
  const onPointerUp = () => {
    drag.active = false
    canvas.style.cursor = 'grab'
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  canvas.addEventListener('pointerdown', onPointerDown)
  window.addEventListener('pointerup', onPointerUp)
  canvas.style.cursor = 'grab'

  // ——— Loop ———
  const clock = new THREE.Clock()
  let running = true
  let raf = 0

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05)
    const t = clock.elapsedTime
    const p = state.progress

    pointer.x += (pointer.tx - pointer.x) * 0.05
    pointer.y += (pointer.ty - pointer.y) * 0.05
    if (!drag.active) {
      drag.vel *= 0.95
      drag.rot += drag.vel
    }

    const L = state.layout
    world.position.set(L.x * (1 - p * 0.6), (L.y || 0) - p * 0.6, 0)
    world.scale.setScalar(L.scale * (1 + p * 0.18))
    stage.rotation.y = (reducedMotion ? 0 : t * 0.12) + drag.rot + p * 1.4 + pointer.x * 0.25
    stage.rotation.x = pointer.y * 0.06
    stage.position.y = reducedMotion ? 0 : Math.sin(t * 1.1) * 0.06

    camera.position.set(pointer.x * 0.6, 3.2 + pointer.y * -0.4 + p * 1.6, L.camZ - p * 1.5)
    camera.lookAt(lookTarget.x + L.x * 0.0, lookTarget.y + (L.y || 0) * 0.5, 0)

    applyLid()
    if (!reducedMotion && state.lidOpen > 0.9) lidPivot.position.y += Math.sin(t * 1.6) * 0.05

    potGlow.intensity = state.steam * (1.6 + Math.sin(t * 7) * 0.15 + Math.sin(t * 13) * 0.1)

    spices.forEach((s) => {
      const d = s.userData
      d.angle += d.speed * dt * (reducedMotion ? 0 : 1)
      const r = d.radius * (0.25 + 0.75 * d.emerge) * (1 + p * 0.5)
      const y = 2.2 + (d.height - 2.2) * d.emerge + Math.sin(t * 0.9 + d.bob) * 0.18
      s.position.set(Math.cos(d.angle) * r, y, Math.sin(d.angle) * r)
      s.scale.setScalar(Math.max(0.001, d.emerge))
      if (!reducedMotion) {
        s.rotation.x += d.spin.x * dt
        s.rotation.y += d.spin.y * dt
        s.rotation.z += d.spin.z * dt
      }
    })

    steam.forEach((sp) => {
      const d = sp.userData
      d.life += dt * d.speed * (reducedMotion ? 0.3 : 1)
      if (d.life > 1) {
        d.life = 0
        d.r = rand(0, 0.8)
        d.a = rand(0, 6.28)
      }
      const L2 = d.life
      sp.position.set(Math.cos(d.a) * d.r + Math.sin(t + d.phase) * 0.25 * L2 + d.drift * L2, 2.35 + L2 * 3.4, Math.sin(d.a) * d.r)
      sp.scale.setScalar(0.5 + L2 * 1.8)
      sp.material.opacity = state.steam * Math.sin(L2 * Math.PI) * 0.16
    })

    const ep = emberGeo.attributes.position
    for (let i = 0; i < emberCount; i++) {
      let y = ep.getY(i) + emberSpeed[i] * dt
      if (y > 7) y = -1
      ep.setY(i, y)
      ep.setX(i, ep.getX(i) + Math.sin(t + i) * 0.002)
    }
    ep.needsUpdate = true

    renderer.render(scene, camera)
  }

  function loop() {
    if (!running) return
    frame()
    raf = requestAnimationFrame(loop)
  }

  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  loop()

  // ——— Public API ———
  function intro(delay = 0) {
    const tl = gsap.timeline({ delay })
    if (reducedMotion) {
      state.lidOpen = 1
      state.steam = 1
      spices.forEach((s) => (s.userData.emerge = 1))
      return tl
    }
    stage.scale.setScalar(0.001)
    tl.to(stage.scale, { x: 1, y: 1, z: 1, duration: 1.4, ease: 'expo.out' })
      .from(stage.rotation, { y: -2.5, duration: 1.6, ease: 'expo.out' }, 0)
      .to(state, { lidOpen: 1, duration: 1.3, ease: 'back.out(1.6)' }, 0.7)
      .to(state, { steam: 1, duration: 1.6, ease: 'power2.out' }, 0.9)
    spices.forEach((s, i) => {
      tl.to(s.userData, { emerge: 1, duration: 1.6, ease: 'elastic.out(1, 0.6)' }, 0.95 + i * 0.03)
    })
    return tl
  }

  return {
    intro,
    setProgress(v) { state.progress = v },
    pause() {
      if (!running) return
      running = false
      cancelAnimationFrame(raf)
    },
    resume() {
      if (running) return
      running = true
      clock.getDelta()
      loop()
    },
    dispose() {
      running = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointerdown', onPointerDown)
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material]
          mats.forEach((m) => { if (m.map) m.map.dispose(); m.dispose() })
        }
      })
      env.dispose()
      pmrem.dispose()
      renderer.dispose()
    },
  }
}
