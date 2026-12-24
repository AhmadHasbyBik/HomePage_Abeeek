import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

// A voxel tuxedo cat with a jewelled crown and a sword, standing guard on a
// floating island while a red dragon circles overhead. Built from code.

const C = {
  black: '#25202a',
  white: '#f7f2ee',
  nose: '#f0a3ad',
  innerEar: '#f5a8bc',
  eye: '#8fd16a',
  pupil: '#121014',
  silver: '#e9e7ef',
  gold: '#d9a62e',
  grip: '#6b3d2a',
  emerald: '#2fae7f',
  rose: '#f27fa0',
  grass: ['#8fd07c', '#7cc46b', '#9bd98a', '#86c975'],
  dirt: ['#a8754f', '#9a6a46', '#b07e58'],
  stone: ['#a49aa6', '#968c99', '#b3aab4', '#8c8290'],
  flower: ['#ffffff', '#f5a8bc', '#ffd36e', '#e06386'],
  dragon: '#b8323f',
  dragonDark: '#7d1f2b',
  dragonBelly: '#ef9a6b',
  wing: '#d2505d',
  horn: '#f4e6d0',
  dragonEye: '#ffd166'
}

const unitBox = new THREE.BoxGeometry(1, 1, 1)
const tmp = new THREE.Object3D()
const tmpColor = new THREE.Color()
const pick = list => list[Math.floor(Math.random() * list.length)]

// Collects voxels, then turns them into one InstancedMesh
class VoxelSet {
  constructor() {
    this.items = new Map()
  }
  add(x, y, z, color) {
    this.items.set(`${x},${y},${z}`, { x, y, z, color })
  }
  remove(x, y, z) {
    this.items.delete(`${x},${y},${z}`)
  }
  fill(x0, x1, y0, y1, z0, z1, color) {
    for (let x = x0; x <= x1; x++)
      for (let y = y0; y <= y1; y++)
        for (let z = z0; z <= z1; z++)
          this.add(
            x,
            y,
            z,
            typeof color === 'function' ? color(x, y, z) : color
          )
  }
  toMesh(material, scale = 1) {
    const list = [...this.items.values()]
    const mesh = new THREE.InstancedMesh(unitBox, material, list.length)
    list.forEach((v, i) => {
      tmp.position.set(v.x, v.y, v.z)
      tmp.rotation.set(0, 0, 0)
      tmp.scale.setScalar(scale)
      tmp.updateMatrix()
      mesh.setMatrixAt(i, tmp.matrix)
      mesh.setColorAt(i, tmpColor.set(v.color))
    })
    mesh.castShadow = true
    mesh.receiveShadow = true
    return mesh
  }
}

const mat = (color, opts = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...opts })

const block = (w, h, d, material, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material)
  m.position.set(x, y, z)
  m.castShadow = true
  m.receiveShadow = true
  return m
}

// ---------------------------------------------------------------- island
function buildIsland() {
  const island = new THREE.Group()
  const v = new VoxelSet()
  const layers = [
    [0, 7.3, 'grass'],
    [-1, 6.8, 'dirt'],
    [-2, 5.8, 'stone'],
    [-3, 4.4, 'stone'],
    [-4, 2.8, 'stone'],
    [-5, 1.2, 'stone']
  ]
  for (const [y, r, kind] of layers)
    for (let x = -8; x <= 8; x++)
      for (let z = -8; z <= 8; z++)
        if (Math.hypot(x, z) <= r + (Math.random() - 0.5) * 0.6)
          v.add(x, y, z, pick(C[kind]))
  island.add(v.toMesh(mat('#ffffff', { roughness: 0.9 })))

  // Flowers and grass tufts
  const deco = new VoxelSet()
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2
    const r = 3.8 + Math.random() * 3
    const x = Math.round(Math.cos(a) * r)
    const z = Math.round(Math.sin(a) * r)
    deco.add(x, 1, z, Math.random() < 0.55 ? pick(C.flower) : pick(C.grass))
  }
  island.add(deco.toMesh(mat('#ffffff', { roughness: 0.8 }), 0.5))
  return island
}

// ---------------------------------------------------------------- cat
function buildCat() {
  const matte = mat('#ffffff', { roughness: 0.75 })
  const cat = new THREE.Group()

  // Body (sitting, chibi proportions)
  const body = new VoxelSet()
  body.fill(-3, 3, 0, 3, -3, 2, C.black)
  body.fill(-2, 2, 4, 4, -2, 1, C.black)
  body.fill(-1, 1, 0, 4, 2, 2, C.white)
  body.fill(-2, 2, 0, 1, 2, 2, C.white)
  body.fill(-4, -4, 0, 1, -2, 0, C.black)
  body.fill(4, 4, 0, 1, -2, 0, C.black)
  body.fill(1, 2, 0, 1, 3, 3, C.white) // left paw on the ground
  cat.add(body.toMesh(matte))

  // Tail
  const tail = new THREE.Group()
  tail.position.set(2.5, 0.5, -3.5)
  const tailVox = new VoxelSet()
  ;[
    [0, 0, 0],
    [1, 0, -1],
    [2, 1, -1],
    [3, 2, -1],
    [3, 3, -1],
    [3, 4, 0],
    [2, 5, 0]
  ].forEach(([x, y, z], i, arr) =>
    tailVox.add(x, y, z, i === arr.length - 1 ? C.white : C.black)
  )
  tail.add(tailVox.toMesh(matte))
  cat.add(tail)

  // Head
  const head = new THREE.Group()
  head.position.set(0, 5, 0)
  const headVox = new VoxelSet()
  headVox.fill(-4, 4, 0, 6, -3, 4, C.black)
  for (let y = 0; y <= 6; y += 6) {
    for (let x = -4; x <= 4; x++) {
      headVox.remove(x, y, -3)
      headVox.remove(x, y, 4)
    }
    for (let z = -3; z <= 4; z++) {
      headVox.remove(-4, y, z)
      headVox.remove(4, y, z)
    }
  }
  for (let y = 0; y <= 6; y++)
    for (const x of [-4, 4]) for (const z of [-3, 4]) headVox.remove(x, y, z)
  headVox.fill(-2, 2, 0, 2, 4, 4, C.white) // muzzle
  headVox.fill(-1, 1, 0, 0, 5, 5, C.white) // chin
  headVox.fill(0, 0, 3, 6, 4, 4, C.white) // blaze
  headVox.add(0, 2, 5, C.nose)
  headVox.fill(-5, -5, 1, 2, -1, 2, C.black)
  headVox.fill(5, 5, 1, 2, -1, 2, C.black)
  // ears, poking out on both sides of the crown
  for (const s of [-1, 1]) {
    headVox.fill(
      Math.min(3 * s, 4 * s),
      Math.max(3 * s, 4 * s),
      7,
      8,
      -1,
      1,
      C.black
    )
    headVox.add(4 * s, 9, 0, C.black)
    headVox.add(4 * s, 9, -1, C.black)
    headVox.remove(3 * s, 8, 1)
    headVox.add(3 * s, 7, 2, C.innerEar)
    headVox.add(3 * s, 8, 2, C.innerEar)
  }
  head.add(headVox.toMesh(matte))

  // Eyes
  const eyes = new THREE.Group()
  eyes.position.set(0, 3.5, 4.52)
  for (const s of [-1, 1]) {
    const eye = new THREE.Group()
    eye.position.x = 2.5 * s
    eye.add(
      new THREE.Mesh(
        new THREE.BoxGeometry(1.9, 1.9, 0.1),
        mat(C.eye, {
          roughness: 0.25,
          emissive: C.eye,
          emissiveIntensity: 0.25
        })
      )
    )
    const pupil = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 1.5, 0.12),
      mat(C.pupil, { roughness: 0.3 })
    )
    pupil.position.z = 0.02
    const glint = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.4, 0.14),
      new THREE.MeshBasicMaterial({ color: '#ffffff' })
    )
    glint.position.set(0.45, 0.45, 0.04)
    eye.add(pupil, glint)
    eyes.add(eye)
  }
  head.add(eyes)

  // Whiskers
  const whiskerMat = new THREE.MeshBasicMaterial({ color: '#ffffff' })
  for (const s of [-1, 1])
    for (const [dy, rot] of [
      [1.6, 0.14],
      [1.1, 0],
      [0.6, -0.14]
    ]) {
      const w = new THREE.Mesh(
        new THREE.BoxGeometry(3.4, 0.09, 0.09),
        whiskerMat
      )
      w.position.set(4.6 * s, dy, 4.6)
      w.rotation.z = rot * s
      head.add(w)
    }

  // Crown: silver band, spikes and gems
  const crown = new THREE.Group()
  crown.position.set(0, 7.1, 0.6)
  crown.rotation.z = -0.08
  const silver = mat(C.silver, { metalness: 1, roughness: 0.18 })
  const band = new THREE.Mesh(
    new THREE.CylinderGeometry(2.25, 2.45, 1.1, 8, 1, true),
    new THREE.MeshStandardMaterial({
      color: C.silver,
      metalness: 1,
      roughness: 0.18,
      side: THREE.DoubleSide,
      flatShading: true
    })
  )
  band.castShadow = true
  crown.add(band)
  const gemMat = color =>
    mat(color, {
      roughness: 0.05,
      metalness: 0.2,
      emissive: color,
      emissiveIntensity: 0.35,
      flatShading: true
    })
  const spikes = 8
  for (let i = 0; i < spikes; i++) {
    const a = (i / spikes) * Math.PI * 2
    const front = i === 0
    const h = front ? 2.4 : i % 2 ? 1.2 : 1.7
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.42, h, 4), silver)
    spike.position.set(Math.sin(a) * 2.3, 0.55 + h / 2, Math.cos(a) * 2.3)
    spike.castShadow = true
    crown.add(spike)
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(front ? 0.55 : 0.32),
      gemMat(front ? C.emerald : i % 2 ? C.rose : '#ffffff')
    )
    gem.position.set(Math.sin(a) * 2.3, 0.6 + h, Math.cos(a) * 2.3)
    crown.add(gem)
    // small gems on the band
    const bandGem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22),
      gemMat(i % 3 === 0 ? C.emerald : C.rose)
    )
    const b = a + Math.PI / spikes
    bandGem.position.set(Math.sin(b) * 2.42, 0, Math.cos(b) * 2.42)
    crown.add(bandGem)
  }
  head.add(crown)
  cat.add(head)

  // Sword arm (raised right paw holding the sword)
  const arm = new THREE.Group()
  arm.position.set(-3.1, 3.6, 1.2)
  const armMesh = block(
    1.5,
    1.5,
    3,
    mat(C.black, { roughness: 0.75 }),
    0,
    -0.2,
    1.4
  )
  armMesh.rotation.x = -0.35
  const paw = block(
    1.7,
    1.7,
    1.5,
    mat(C.white, { roughness: 0.75 }),
    0,
    -0.6,
    3
  )
  arm.add(armMesh, paw)

  const sword = new THREE.Group()
  sword.position.set(0, -0.4, 3.2)
  sword.rotation.set(-0.15, 0, 0.55)
  const steel = mat(C.silver, { metalness: 1, roughness: 0.12 })
  const goldMat = mat(C.gold, { metalness: 0.9, roughness: 0.3 })
  const blade = block(0.55, 8.5, 0.16, steel, 0, 5.1, 0)
  const fuller = block(
    0.14,
    7.6,
    0.2,
    mat('#c9c7d4', { metalness: 1, roughness: 0.3 }),
    0,
    4.9,
    0
  )
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.39, 1.1, 4), steel)
  tip.position.y = 9.9
  tip.rotation.y = Math.PI / 4
  tip.scale.z = 0.3
  tip.castShadow = true
  const guard = block(2.6, 0.38, 0.5, goldMat, 0, 0.75, 0)
  const grip = block(0.34, 1.7, 0.34, mat(C.grip), 0, -0.3, 0)
  const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.4), goldMat)
  pommel.position.y = -1.3
  const guardGem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.25),
    gemMat(C.emerald)
  )
  guardGem.position.set(0, 0.75, 0.3)
  sword.add(blade, fuller, tip, guard, grip, pommel, guardGem)
  arm.add(sword)
  cat.add(arm)

  // Slash trail (shown during a swing)
  const trail = new THREE.Mesh(
    new THREE.RingGeometry(7, 10.5, 40, 1, 0, Math.PI * 0.75),
    new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  )
  trail.position.set(-3, 5, 3)
  trail.rotation.set(0, Math.PI / 2, Math.PI * 0.35)
  cat.add(trail)

  return { cat, head, tail, eyes, arm, sword, trail }
}

// ---------------------------------------------------------------- dragon
function buildDragon() {
  const dragon = new THREE.Group() // moves along the flight path
  const rig = new THREE.Group() // rolls / banks
  dragon.add(rig)

  const red = mat(C.dragon, { roughness: 0.55, flatShading: true })
  const dark = mat(C.dragonDark, { roughness: 0.6, flatShading: true })
  const belly = mat(C.dragonBelly, { roughness: 0.6 })
  const horn = mat(C.horn, { roughness: 0.5 })

  rig.add(block(2.2, 1.9, 4.2, red, 0, 0, 0))
  rig.add(block(1.6, 0.4, 3.6, belly, 0, -0.95, 0.1))
  // spikes along the back
  for (let i = 0; i < 4; i++)
    rig.add(block(0.3, 0.6, 0.6, dark, 0, 1.15, 1.5 - i * 1))

  // neck + head
  const neck = new THREE.Group()
  neck.position.set(0, 0.6, 2)
  rig.add(neck)
  const neckMesh = block(1.2, 1.2, 2.2, red, 0, 0.5, 0.9)
  neckMesh.rotation.x = -0.5
  neck.add(neckMesh)
  const head = new THREE.Group()
  head.position.set(0, 1.4, 2.3)
  neck.add(head)
  head.add(block(1.7, 1.4, 2, red, 0, 0, 0))
  head.add(block(1.3, 0.85, 1.4, red, 0, -0.2, 1.5)) // snout
  const jaw = block(1.2, 0.35, 1.5, dark, 0, -0.75, 1.1)
  head.add(jaw)
  for (const s of [-1, 1]) {
    const h = block(0.3, 0.3, 1.4, horn, 0.55 * s, 0.85, -1)
    h.rotation.x = 0.6
    head.add(h)
    const eye = block(
      0.12,
      0.35,
      0.45,
      new THREE.MeshBasicMaterial({ color: C.dragonEye }),
      0.86 * s,
      0.25,
      0.4
    )
    head.add(eye)
    head.add(block(0.18, 0.18, 0.18, dark, 0.35 * s, 0.05, 2.25)) // nostrils
  }
  const mouth = new THREE.Object3D()
  mouth.position.set(0, -0.4, 2.4)
  head.add(mouth)

  // tail: chain of segments
  const tailSegs = []
  let parent = rig
  let z = -2.1
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Group()
    seg.position.set(0, 0, z)
    parent.add(seg)
    const s = 1.3 - i * 0.17
    seg.add(block(s, s * 0.9, 1.3, i % 2 ? dark : red, 0, 0, -0.65))
    tailSegs.push(seg)
    parent = seg
    z = -1.25
  }
  const spade = new THREE.Mesh(new THREE.OctahedronGeometry(0.75), dark)
  spade.position.z = -1.6
  spade.scale.set(1.2, 0.3, 1)
  parent.add(spade)

  // legs
  for (const [x, zz] of [
    [-0.9, 1.3],
    [0.9, 1.3],
    [-0.9, -1.3],
    [0.9, -1.3]
  ]) {
    const leg = block(0.5, 1, 0.6, red, x, -1.3, zz)
    leg.rotation.x = 0.6
    rig.add(leg)
  }

  // wings
  const wingShape = new THREE.Shape()
  wingShape.moveTo(0, 0.8)
  wingShape.lineTo(2.5, 2.2)
  wingShape.lineTo(5.2, 2.6)
  wingShape.lineTo(7, 1.4)
  wingShape.lineTo(5.6, 0.6)
  wingShape.lineTo(5.4, -0.6)
  wingShape.lineTo(4, -0.2)
  wingShape.lineTo(3.4, -1.4)
  wingShape.lineTo(2.2, -0.8)
  wingShape.lineTo(1.2, -1.8)
  wingShape.lineTo(0, -1.2)
  wingShape.closePath()
  const wingGeo = new THREE.ShapeGeometry(wingShape)
  wingGeo.rotateX(-Math.PI / 2)
  const membrane = new THREE.MeshStandardMaterial({
    color: C.wing,
    roughness: 0.7,
    side: THREE.DoubleSide,
    flatShading: true
  })
  const wings = []
  for (const s of [-1, 1]) {
    const wing = new THREE.Group()
    wing.position.set(1 * s, 0.8, 0.4)
    const m = new THREE.Mesh(wingGeo, membrane)
    m.scale.x = s
    m.castShadow = true
    wing.add(m)
    // bone along the leading edge
    const bone = block(5.6, 0.22, 0.22, dark, 2.8 * s, 0.05, -2)
    bone.rotation.y = 0.25 * s
    wing.add(bone)
    rig.add(wing)
    wings.push({ wing, side: s })
  }

  dragon.scale.setScalar(0.85)
  return { dragon, rig, neck, head, jaw, mouth, tailSegs, wings }
}

// ---------------------------------------------------------------- fire
function buildFire(scene) {
  const colors = ['#ffd166', '#ff9f43', '#ff6b4a', '#ffe8a3']
  const pool = []
  for (let i = 0; i < 36; i++) {
    const m = new THREE.Mesh(
      unitBox,
      new THREE.MeshBasicMaterial({
        color: pick(colors),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    )
    m.visible = false
    scene.add(m)
    pool.push({ mesh: m, life: 0, vel: new THREE.Vector3() })
  }
  return pool
}

/**
 * Mounts the scene into `container` and returns a cleanup function.
 * Throws if WebGL is not available.
 */
export function mountKnightCat(
  container,
  { interactive = true, padTop = 24, padBottom = 24 } = {}
) {
  // The scene always plays. It used to freeze when the OS asked for reduced
  // motion, which left the dragon parked in mid-air on iPhones with
  // Settings > Accessibility > Motion > Reduce Motion switched on (Android
  // browsers rarely report that setting, so it moved there).
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.domElement.style.display = 'block'
  renderer.domElement.style.touchAction = 'pan-y'
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTexture
  scene.environmentIntensity = 0.9

  // Camera
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 1000)
  const target = new THREE.Vector3(0, 6, 0)
  const radius = 45
  const startAngle = 0.22 * Math.PI
  camera.position.set(
    radius * Math.sin(startAngle),
    14,
    radius * Math.cos(startAngle)
  )
  camera.lookAt(target)

  let controls = null
  const CONTENT = 27 // units from the island bottom to the dragon's flight
  const resize = () => {
    const w = container.clientWidth || 1
    const h = container.clientHeight || 1
    const aspect = w / h
    const usable = Math.max(h - padTop - padBottom, h * 0.5)
    // keep the dragon's circle inside narrow (portrait) tiles too
    const pxPerUnit = Math.min(usable / CONTENT, w / 34)
    const frustum = h / (2 * pxPerUnit)
    camera.left = -frustum * aspect
    camera.right = frustum * aspect
    camera.top = frustum
    camera.bottom = -frustum
    camera.updateProjectionMatrix()
    target.y = 6 - (padBottom - padTop) / 2 / pxPerUnit
    if (controls) controls.target.copy(target)
    else camera.lookAt(target)
    renderer.setSize(w, h)
  }
  resize()

  // Lights
  scene.add(new THREE.HemisphereLight('#fff6f8', '#6a4a5a', 2))
  const sun = new THREE.DirectionalLight('#fff3e6', 2.6)
  sun.position.set(12, 26, 18)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, {
    left: -14,
    right: 14,
    top: 18,
    bottom: -8
  })
  sun.shadow.bias = -0.0005
  scene.add(sun)
  const fireLight = new THREE.PointLight('#ff8a3d', 0, 18, 1.5)
  scene.add(fireLight)

  // Objects
  const world = new THREE.Group()
  scene.add(world)
  const island = buildIsland()
  const { cat, head, tail, eyes, arm, sword, trail } = buildCat()
  cat.position.y = 1
  const d = buildDragon()
  world.add(island, cat, d.dragon)
  const fire = buildFire(scene)

  // Controls: drag to spin, no zoom/pan so the page still scrolls
  controls = new OrbitControls(camera, renderer.domElement)
  controls.target.copy(target)
  controls.enableZoom = false
  controls.enablePan = false
  controls.enableDamping = true
  controls.autoRotate = true
  controls.autoRotateSpeed = 0.7
  controls.minPolarAngle = Math.PI / 4
  controls.maxPolarAngle = Math.PI / 2.1
  controls.enabled = interactive
  controls.update()

  // ---- state
  const timer = new THREE.Timer()
  timer.connect(document) // no time jump after the tab was hidden
  let raf = 0
  let visible = true
  let introRunning = true
  let nextBlink = 2
  let slashStart = -10
  let nextAutoSlash = 4
  let rollStart = -10
  let nextFire = 6
  let fireUntil = -1
  const dragonPos = new THREE.Vector3()
  const dragonNext = new THREE.Vector3()
  const mouthPos = new THREE.Vector3()
  const forward = new THREE.Vector3()

  const flightPoint = (t, out) => {
    const a = t * 0.42
    return out.set(
      Math.cos(a) * 12.5,
      15.5 + Math.sin(t * 1.1) * 1.6 + Math.sin(a * 2) * 1.2,
      Math.sin(a) * 12.5
    )
  }

  const slash = now => {
    if (now - slashStart < 1) return
    slashStart = now
    // the dragon dodges with a barrel roll
    rollStart = now + 0.2
  }

  // Click / tap (not drag) to swing the sword
  let downAt = null
  const onDown = e => {
    downAt = { x: e.clientX, y: e.clientY }
  }
  const onUp = e => {
    if (!downAt) return
    const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y)
    downAt = null
    if (moved < 6) slash(timer.getElapsed())
  }
  renderer.domElement.addEventListener('pointerdown', onDown)
  renderer.domElement.addEventListener('pointerup', onUp)

  const ease = x => 1 - Math.pow(1 - x, 3)

  const animate = () => {
    raf = requestAnimationFrame(animate)
    if (!visible) return
    timer.update()
    const t = timer.getElapsed()

    // Intro: quick spin around the island
    if (introRunning) {
      const p = Math.min(1, t / 1.8)
      const a = startAngle - (1 - ease(p)) * Math.PI * 1.2
      camera.position.x = radius * Math.sin(a)
      camera.position.z = radius * Math.cos(a)
      camera.lookAt(target)
      if (p >= 1) introRunning = false
    }

    // ---- Dragon flight
    flightPoint(t, dragonPos)
    flightPoint(t + 0.05, dragonNext)
    d.dragon.position.copy(dragonPos)
    d.dragon.lookAt(dragonNext)
    // bank into the turn + barrel roll when the cat slashes
    const roll = t - rollStart
    d.rig.rotation.z =
      -0.35 + (roll > 0 && roll < 0.8 ? ease(roll / 0.8) * Math.PI * 2 : 0)
    d.rig.rotation.x = Math.sin(t * 1.1) * 0.08

    {
      const flap = Math.sin(t * 7)
      d.wings.forEach(({ wing, side }) => {
        wing.rotation.z = side * (0.15 + flap * 0.65)
      })
      d.rig.position.y = -flap * 0.25
      d.tailSegs.forEach((seg, i) => {
        seg.rotation.y = Math.sin(t * 3 - i * 0.6) * 0.22
        seg.rotation.x = Math.sin(t * 2 - i * 0.5) * 0.08
      })
      d.neck.rotation.x = Math.sin(t * 1.5) * 0.1
      d.head.rotation.y = Math.sin(t * 1.2) * 0.2
    }

    // ---- Fire breath
    if (t > nextFire) {
      fireUntil = t + 1.1
      nextFire = t + 6 + Math.random() * 4
    }
    const breathing = t < fireUntil
    d.jaw.position.y = breathing ? -1.05 : -0.75
    d.mouth.getWorldPosition(mouthPos)
    d.mouth.getWorldDirection(forward)
    fireLight.position.copy(mouthPos)
    fireLight.intensity = breathing ? 40 + Math.random() * 20 : 0
    for (const p of fire) {
      if (!p.mesh.visible && breathing && Math.random() < 0.6) {
        p.mesh.visible = true
        p.life = 1
        p.mesh.position.copy(mouthPos)
        p.vel
          .copy(forward)
          .multiplyScalar(9 + Math.random() * 4)
          .add(
            new THREE.Vector3(
              (Math.random() - 0.5) * 2,
              (Math.random() - 0.3) * 2,
              (Math.random() - 0.5) * 2
            )
          )
        break
      }
    }
    const dt = Math.min(timer.getDelta(), 0.05)
    for (const p of fire) {
      if (!p.mesh.visible) continue
      p.life -= dt * 1.6
      if (p.life <= 0) {
        p.mesh.visible = false
        continue
      }
      p.mesh.position.addScaledVector(p.vel, dt)
      p.mesh.scale.setScalar(0.35 + (1 - p.life) * 0.9)
      p.mesh.rotation.x += dt * 4
      p.mesh.rotation.y += dt * 3
      p.mesh.material.opacity = p.life
    }

    {
      // ---- Cat: breathe, watch the dragon, blink, swish tail
      cat.scale.y = 1 + Math.sin(t * 2) * 0.012
      tail.rotation.y = Math.sin(t * 2.2) * 0.35
      const look = Math.atan2(dragonPos.x, dragonPos.z)
      const yaw = THREE.MathUtils.clamp(look, -0.7, 0.7)
      head.rotation.y += (yaw - head.rotation.y) * 0.06
      head.rotation.x += (-0.18 - head.rotation.x) * 0.06
      if (t > nextBlink) {
        const k = (t - nextBlink) / 0.18
        eyes.scale.y = k < 1 ? Math.max(0.1, Math.abs(1 - 2 * k)) : 1
        if (k >= 1) nextBlink = t + 2 + Math.random() * 3
      }

      // ---- Sword: idle sway, auto slash every few seconds
      if (t > nextAutoSlash) {
        slash(t)
        nextAutoSlash = t + 5 + Math.random() * 3
      }
      const s = t - slashStart
      let ax = Math.sin(t * 1.6) * 0.05
      let az = 0
      if (s >= 0 && s < 1) {
        if (s < 0.25) {
          // wind up
          const k = ease(s / 0.25)
          ax = -0.7 * k
          az = 0.3 * k
        } else if (s < 0.4) {
          // strike
          const k = ease((s - 0.25) / 0.15)
          ax = -0.7 + 2.1 * k
          az = 0.3 - 0.9 * k
        } else {
          // recover
          const k = ease((s - 0.4) / 0.6)
          ax = 1.4 * (1 - k)
          az = -0.6 * (1 - k)
        }
      }
      arm.rotation.x = ax
      arm.rotation.z = az
      sword.rotation.y = Math.sin(t * 0.9) * 0.1
      trail.material.opacity =
        s > 0.25 && s < 0.6 ? 0.55 * (1 - (s - 0.25) / 0.35) : 0
    }

    controls.update()
    renderer.render(scene, camera)
  }
  animate()

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
  })
  io.observe(container)
  const ro = new ResizeObserver(resize)
  ro.observe(container)

  return () => {
    cancelAnimationFrame(raf)
    io.disconnect()
    ro.disconnect()
    renderer.domElement.removeEventListener('pointerdown', onDown)
    renderer.domElement.removeEventListener('pointerup', onUp)
    controls.dispose()
    timer.dispose()
    scene.traverse(obj => {
      if (obj.isMesh) {
        if (obj.geometry !== unitBox) obj.geometry.dispose()
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        mats.forEach(m => m.dispose())
      }
    })
    unitBox.dispose()
    envTexture.dispose()
    pmrem.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}
