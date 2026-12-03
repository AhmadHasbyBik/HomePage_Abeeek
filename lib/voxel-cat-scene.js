import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

// A voxel tuxedo cat wearing a disco-ball helmet (like the site icon),
// sitting on a glowing dance floor. Built from code: no model file needed.

const C = {
  black: '#24202a',
  blackSoft: '#302a36',
  white: '#f6f1ef',
  pink: '#f39bb0',
  innerEar: '#f5b8c0',
  eye: '#9fd36b',
  pupil: '#141016',
  rim: '#d8434b'
}

const MIRROR = [
  '#f4f4f8',
  '#d9d9e3',
  '#c4c4d2',
  '#ffffff',
  '#b3b3c4',
  '#e6e6ee'
]
const MIRROR_TINT = ['#f5b8c0', '#b8a4f5', '#8fe3e0']
const FLOOR = ['#f5b8c0', '#ec8f9d', '#b8a4f5', '#8fe3e0', '#fcd3da', '#e06a7d']

const box = new THREE.BoxGeometry(1, 1, 1)
const tmp = new THREE.Object3D()
const tmpColor = new THREE.Color()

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
    const mesh = new THREE.InstancedMesh(box, material, list.length)
    list.forEach((v, i) => {
      tmp.position.set(v.x, v.y, v.z)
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

function buildCat() {
  const matte = new THREE.MeshStandardMaterial({
    roughness: 0.75,
    metalness: 0
  })
  const cat = new THREE.Group()

  // ---- Body (sitting, chibi proportions) ------------------------------
  const body = new VoxelSet()
  body.fill(-3, 3, 0, 3, -3, 2, C.black)
  body.fill(-2, 2, 4, 4, -2, 1, C.black)
  // white chest
  body.fill(-1, 1, 0, 4, 2, 2, C.white)
  body.fill(-2, 2, 0, 1, 2, 2, C.white)
  // haunches
  body.fill(-4, -4, 0, 1, -2, 0, C.black)
  body.fill(4, 4, 0, 1, -2, 0, C.black)
  // front paws (white socks)
  body.fill(-2, -1, 0, 1, 3, 3, C.white)
  body.fill(1, 2, 0, 1, 3, 3, C.white)
  cat.add(body.toMesh(matte))

  // ---- Tail (own group so it can swish) -------------------------------
  const tail = new THREE.Group()
  tail.position.set(2.5, 0.5, -3.5)
  const tailVox = new VoxelSet()
  const tailPath = [
    [0, 0, 0],
    [1, 0, -1],
    [2, 1, -1],
    [3, 2, -1],
    [3, 3, -1],
    [3, 4, 0],
    [2, 5, 0]
  ]
  tailPath.forEach(([x, y, z], i) =>
    tailVox.add(x, y, z, i === tailPath.length - 1 ? C.white : C.black)
  )
  tail.add(tailVox.toMesh(matte))
  cat.add(tail)

  // ---- Head (own group so it can bob) ---------------------------------
  const head = new THREE.Group()
  head.position.set(0, 5, 0)
  const headVox = new VoxelSet()
  headVox.fill(-4, 4, 0, 6, -3, 4, C.black)
  // round the edges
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
  // white muzzle, chin and blaze between the eyes
  headVox.fill(-2, 2, 0, 2, 4, 4, C.white)
  headVox.fill(-1, 1, 0, 0, 5, 5, C.white)
  headVox.fill(0, 0, 3, 5, 4, 4, C.white)
  headVox.add(0, 2, 5, C.pink) // nose
  // fluffy cheeks
  headVox.fill(-5, -5, 1, 2, -1, 2, C.black)
  headVox.fill(5, 5, 1, 2, -1, 2, C.black)
  head.add(headVox.toMesh(matte))

  // Ears poking out of the helmet
  const ears = new VoxelSet()
  for (const s of [-1, 1]) {
    ears.fill(5 * s, 5 * s, 8, 9, 0, 0, C.black)
    ears.fill(5 * s, 5 * s, 8, 9, 1, 1, C.innerEar)
    ears.add(5 * s, 10, 0, C.black)
  }
  head.add(ears.toMesh(matte))

  // Eyes (separate so they can blink)
  const eyes = new THREE.Group()
  eyes.position.set(0, 3.5, 4.52)
  for (const s of [-1, 1]) {
    const eye = new THREE.Group()
    eye.position.x = 2.5 * s
    const iris = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 1.9, 0.1),
      new THREE.MeshStandardMaterial({
        color: C.eye,
        roughness: 0.25,
        emissive: C.eye,
        emissiveIntensity: 0.25
      })
    )
    const pupil = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 1.5, 0.12),
      new THREE.MeshStandardMaterial({ color: C.pupil, roughness: 0.3 })
    )
    pupil.position.z = 0.02
    const glint = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.4, 0.14),
      new THREE.MeshBasicMaterial({ color: '#ffffff' })
    )
    glint.position.set(0.45, 0.45, 0.04)
    eye.add(iris, pupil, glint)
    eyes.add(eye)
  }
  head.add(eyes)

  // Whiskers
  const whiskerMat = new THREE.MeshBasicMaterial({ color: '#ffffff' })
  for (const s of [-1, 1]) {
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
  }

  // Disco-ball helmet (rotates)
  const helmet = new THREE.Group()
  helmet.position.set(0, 5.4, 0.5)
  const mirror = new THREE.MeshStandardMaterial({
    roughness: 0.18,
    metalness: 0.65,
    emissive: '#3a3446',
    emissiveIntensity: 0.35
  })
  const tiles = new VoxelSet()
  const R = 5.7
  for (let x = -6; x <= 6; x++)
    for (let y = 0; y <= 6; y++)
      for (let z = -6; z <= 6; z++) {
        const d = Math.hypot(x, y, z)
        if (d <= R && d > R - 1.2) {
          const r = Math.random()
          const color =
            r < 0.1
              ? MIRROR_TINT[Math.floor(Math.random() * MIRROR_TINT.length)]
              : MIRROR[Math.floor(Math.random() * MIRROR.length)]
          tiles.add(x, y, z, color)
        }
      }
  helmet.add(tiles.toMesh(mirror, 0.9))
  // red lining at the base of the helmet
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(R + 0.05, 0.5, 12, 56),
    new THREE.MeshStandardMaterial({ color: C.rim, roughness: 0.45 })
  )
  rim.rotation.x = Math.PI / 2
  rim.castShadow = true
  helmet.add(rim)
  head.add(helmet)

  cat.add(head)
  return { cat, head, tail, eyes, helmet }
}

function buildFloor() {
  const mat = new THREE.MeshStandardMaterial({
    roughness: 0.35,
    metalness: 0.15
  })
  const tiles = new VoxelSet()
  const R = 8.5
  for (let x = -9; x <= 9; x++)
    for (let z = -9; z <= 9; z++)
      if (Math.hypot(x, z) <= R)
        tiles.add(x, 0, z, FLOOR[(x + z + 40) % FLOOR.length])
  const mesh = tiles.toMesh(mat, 0.94)
  mesh.position.y = -1
  mesh.scale.y = 0.5
  mesh.castShadow = false
  return mesh
}

/**
 * Mounts the scene into `container` and returns a cleanup function.
 * Throws if WebGL is not available.
 */
export function mountVoxelCat(
  container,
  { interactive = true, padTop = 60, padBottom = 110 } = {}
) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.domElement.style.display = 'block'
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTexture
  scene.environmentIntensity = 1.1

  // Camera: orthographic, isometric-ish
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 1000)
  const target = new THREE.Vector3(0, 4.6, 0)
  const radius = 40
  const startAngle = 0.25 * Math.PI
  camera.position.set(
    radius * Math.sin(startAngle),
    15,
    radius * Math.cos(startAngle)
  )
  camera.lookAt(target)

  // Fit the cat (about 18 units tall) between the text overlays of the tile
  let controls = null
  const resize = () => {
    const w = container.clientWidth || 1
    const h = container.clientHeight || 1
    const aspect = w / h
    const usable = Math.max(h - padTop - padBottom, h * 0.45)
    const pxPerUnit = usable / 18
    const frustum = h / (2 * pxPerUnit)
    camera.left = -frustum * aspect
    camera.right = frustum * aspect
    camera.top = frustum
    camera.bottom = -frustum
    camera.updateProjectionMatrix()
    target.y = 6.2 - (padBottom - padTop) / 2 / pxPerUnit
    if (controls) controls.target.copy(target)
    else camera.lookAt(target)
    renderer.setSize(w, h)
  }
  resize()

  // Lights
  scene.add(new THREE.HemisphereLight('#ffffff', '#5a4060', 2.2))
  const sun = new THREE.DirectionalLight('#ffffff', 2.6)
  sun.position.set(10, 22, 20)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.camera.left = -14
  sun.shadow.camera.right = 14
  sun.shadow.camera.top = 18
  sun.shadow.camera.bottom = -6
  sun.shadow.bias = -0.0005
  scene.add(sun)

  const party = [
    new THREE.PointLight('#ff8fb1', 60, 30, 1.6),
    new THREE.PointLight('#8fe3e0', 60, 30, 1.6),
    new THREE.PointLight('#b8a4f5', 50, 30, 1.6)
  ]
  party.forEach(l => scene.add(l))

  // Objects
  const { cat, head, tail, eyes, helmet } = buildCat()
  const floor = buildFloor()
  const world = new THREE.Group()
  world.add(cat, floor)
  world.position.y = 0.5
  scene.add(world)

  // Controls: drag to spin, no zoom/pan so the page still scrolls
  controls = new OrbitControls(camera, renderer.domElement)
  controls.target.copy(target)
  controls.enableZoom = false
  controls.enablePan = false
  controls.enableDamping = true
  controls.autoRotate = !reduceMotion
  controls.autoRotateSpeed = 1.2
  controls.minPolarAngle = Math.PI / 4
  controls.maxPolarAngle = Math.PI / 2.1
  controls.enabled = interactive
  controls.update()

  // Animation
  const timer = new THREE.Timer()
  let introRunning = !reduceMotion
  let raf = 0
  let visible = true
  let floorTick = 0
  let nextBlink = 2

  const animate = () => {
    raf = requestAnimationFrame(animate)
    if (!visible) return
    timer.update()
    const t = timer.getElapsed()

    // Intro: a quick spin around the cat (time based, ~1.6s)
    if (introRunning) {
      const p = Math.min(1, t / 1.6)
      const eased = 1 - Math.pow(1 - p, 3)
      const a = startAngle - (1 - eased) * Math.PI * 1.5
      camera.position.x = radius * Math.sin(a)
      camera.position.z = radius * Math.cos(a)
      camera.lookAt(target)
      if (p >= 1) introRunning = false
    }

    if (!reduceMotion) {
      tail.rotation.y = Math.sin(t * 2.2) * 0.35
      tail.rotation.z = Math.sin(t * 1.1) * 0.08
      head.rotation.z = Math.sin(t * 3.0) * 0.05
      head.position.y = 5 + Math.abs(Math.sin(t * 3.0)) * 0.25
      helmet.rotation.y = t * 0.6

      party.forEach((l, i) => {
        const a = t * 0.9 + (i * Math.PI * 2) / party.length
        l.position.set(
          Math.cos(a) * 11,
          12 + Math.sin(t * 1.3 + i) * 3,
          Math.sin(a) * 11
        )
      })

      // Blink
      if (t > nextBlink) {
        const k = (t - nextBlink) / 0.18
        eyes.scale.y = k < 1 ? Math.max(0.1, Math.abs(1 - 2 * k)) : 1
        if (k >= 1) nextBlink = t + 2 + Math.random() * 3
      }

      // Dance floor colours
      if (t - floorTick > 0.45) {
        floorTick = t
        const shift = Math.floor(t / 0.45)
        for (let i = 0; i < floor.count; i++) {
          floor.getMatrixAt(i, tmp.matrix)
          tmp.matrix.decompose(tmp.position, tmp.quaternion, tmp.scale)
          const ring = Math.round(Math.hypot(tmp.position.x, tmp.position.z))
          floor.setColorAt(
            i,
            tmpColor.set(FLOOR[(ring + shift) % FLOOR.length])
          )
        }
        floor.instanceColor.needsUpdate = true
      }
    }

    controls.update()
    renderer.render(scene, camera)
  }
  animate()

  // Only render while on screen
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
    controls.dispose()
    scene.traverse(obj => {
      if (obj.isMesh) {
        if (obj.geometry !== box) obj.geometry.dispose()
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        mats.forEach(m => m.dispose())
      }
    })
    timer.dispose()
    envTexture.dispose()
    pmrem.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}
