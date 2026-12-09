import * as THREE from 'three'
import { motionReduced } from '@/lib/a11y'
import { getPerfTier, PERF_TIER_EVENT } from '@/lib/perf'

const LOOP_MS = 6800
const PLAN_HANDOFF_MS = 1650
const DEVELOP_MS = 2300
const DEVELOP_HANDOFF_MS = 3800
const DELIVER_MS = 4450
const CONNECTOR_STEPS = 32

function progress(elapsed: number, start: number, duration: number) {
  return THREE.MathUtils.clamp((elapsed - start) / duration, 0, 1)
}

export function mountServicesProcessArt(host: HTMLDivElement) {
  if (!host.clientWidth || !host.clientHeight || getPerfTier() === 'low') return

  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  } catch {
    return
  }

  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera()
  camera.position.z = 200
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))

  const ink = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.85 })
  const guide = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.48 })
  const detailInk = ink.clone()
  const globeInk = ink.clone()
  const handoffInk = new THREE.LineBasicMaterial({ transparent: true, opacity: 1 })
  const geometries: THREE.BufferGeometry[] = []

  type Point = [number, number, number]
  function stroke(parent: THREE.Group, points: Point[], closed = false, material = ink) {
    const geometry = new THREE.BufferGeometry().setFromPoints(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)))
    geometries.push(geometry)
    const line = closed ? new THREE.LineLoop(geometry, material) : new THREE.Line(geometry, material)
    parent.add(line)
    return line
  }

  function writtenStroke(parent: THREE.Group, points: Point[]) {
    const samples: Point[] = [points[0]]
    for (let index = 1; index < points.length; index++) {
      const [fromX, fromY, fromZ] = points[index - 1]
      const [toX, toY, toZ] = points[index]
      const steps = Math.ceil(Math.hypot(toX - fromX, toY - fromY))
      for (let step = 1; step <= steps; step++) {
        const amount = step / steps
        samples.push([
          THREE.MathUtils.lerp(fromX, toX, amount),
          THREE.MathUtils.lerp(fromY, toY, amount),
          THREE.MathUtils.lerp(fromZ, toZ, amount),
        ])
      }
    }
    return stroke(parent, samples, false, detailInk).geometry
  }

  function rectangle(parent: THREE.Group, width: number, height: number, y: number, z: number) {
    const x = width / 2
    stroke(parent, [[-x, y - height / 2, z], [x, y - height / 2, z],
      [x, y + height / 2, z], [-x, y + height / 2, z]], true)
  }

  const plan = new THREE.Group()
  rectangle(plan, 43, 54, 0, -3)
  rectangle(plan, 43, 54, 0, 2)
  rectangle(plan, 18, 7, 27, 4)
  const planRows = [13, 0, -13].map((y, index) => ({
    text: writtenStroke(plan, [[-1, y, 3], [13 - index * 2, y, 3]]),
    check: writtenStroke(plan, [[-14, y, 3], [-11, y - 3, 3], [-6, y + 3, 3]]),
  }))
  plan.rotation.set(0.13, -0.38, -0.08)

  const computer = new THREE.Group()
  rectangle(computer, 66, 41, 4, -4)
  rectangle(computer, 66, 41, 4, 2)
  rectangle(computer, 57, 31, 5, 2.2)
  stroke(computer, [[-6, -17, 0], [-8, -25, 0], [-18, -27, 4],
    [18, -27, 4], [8, -25, 0], [6, -17, 0]])
  stroke(computer, [[-17, 9, 3], [-22, 5, 3], [-17, 1, 3]])
  stroke(computer, [[-9, 11, 3], [-13, -1, 3]])
  stroke(computer, [[-5, 9, 3], [0, 5, 3], [-5, 1, 3]])
  const codeTokens = [
    [[5, 11], [14, 23]],
    [[9, 18], [21, 24]],
    [[9, 13], [16, 23]],
    [[5, 9], [12, 19]],
  ].flatMap((row, index) => row.map(([from, to]) => {
    const y = 14 - index * 6
    return stroke(computer, [[from, y, 3], [to, y, 3]], false, detailInk)
  }))
  computer.rotation.set(0.10, 0.30, 0)

  const globe = new THREE.Group()
  const radius = 29
  function globePoint(latitude: number, longitude: number): Point {
    return [radius * Math.cos(latitude) * Math.cos(longitude), radius * Math.sin(latitude),
      radius * Math.cos(latitude) * Math.sin(longitude)]
  }
  for (const degrees of [-60, -30, 0, 30, 60]) {
    stroke(globe, Array.from({ length: 64 }, (_, i) => globePoint(degrees * Math.PI / 180, i * Math.PI / 32)), true, globeInk)
  }
  for (let meridian = 0; meridian < 12; meridian++) {
    stroke(globe, Array.from({ length: 33 }, (_, i) => globePoint((i / 32 - 0.5) * Math.PI, meridian * Math.PI / 6)), false, globeInk)
  }
  // Hide the far-side meridians while leaving the globe's surface transparent.
  const depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false })
  const sphere = new THREE.SphereGeometry(radius - 0.45, 48, 32)
  const globeDepth = new THREE.Mesh(sphere, depthOnly)
  globeDepth.renderOrder = -1
  globe.add(globeDepth)
  globe.rotation.set(0.17, 0, -0.20)

  const connector = new THREE.Group()
  const connectorGeometries = Array.from({ length: 4 }, () => {
    const geometry = new THREE.BufferGeometry()
    connector.add(new THREE.Line(geometry, guide))
    return geometry
  })
  const handoffs = [[PLAN_HANDOFF_MS, DEVELOP_MS], [DEVELOP_HANDOFF_MS, DELIVER_MS]].map(([start, end], index) => {
    const geometry = new THREE.BufferGeometry()
    const highlight = new THREE.Line(geometry, handoffInk)
    highlight.position.z = 1
    connector.add(highlight)
    return { geometry, segment: index + 1, start, end }
  })
  geometries.push(sphere, ...connectorGeometries, ...handoffs.map(({ geometry }) => geometry))
  scene.add(plan, computer, globe, connector)

  const root = document.documentElement
  const canvas = renderer.domElement
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let disposed = false
  let inView = false
  let frame: number | undefined
  let startedAt: number | undefined
  let elapsed = 0
  host.append(canvas)

  function render() {
    const reduce = reducedMotion.matches || motionReduced()
    detailInk.opacity = ink.opacity * (reduce ? 1 : 1 - progress(elapsed, LOOP_MS - 300, 300))
    planRows.forEach(({ text, check }, index) => {
      const start = 150 + index * 440
      text.setDrawRange(0, reduce ? Infinity : Math.ceil(progress(elapsed, start, 230) * text.attributes.position.count))
      check.setDrawRange(0, reduce ? Infinity : Math.ceil(progress(elapsed, start + 230, 130) * check.attributes.position.count))
    })
    codeTokens.forEach((token, index) => {
      token.visible = reduce || elapsed >= DEVELOP_MS + index * 170
    })
    handoffs.forEach(({ geometry, start, end }) => {
      const highlightLength = 12
      const head = Math.round(progress(elapsed, start, end - start) * (CONNECTOR_STEPS + highlightLength))
      const tail = Math.max(0, head - highlightLength)
      const count = Math.max(0, Math.min(head + 1, CONNECTOR_STEPS + 1) - tail)
      geometry.setDrawRange(Math.min(tail, CONNECTOR_STEPS), reduce ? 0 : count)
    })
    const delivery = reduce ? 0 : progress(elapsed, DELIVER_MS, LOOP_MS - DELIVER_MS)
    const glow = reduce ? 0 : progress(elapsed, DELIVER_MS, 200) * (1 - progress(elapsed, DELIVER_MS + 500, 1200))
    globe.rotation.y = delivery * Math.PI * 2
    globeInk.opacity = reduce ? ink.opacity : THREE.MathUtils.lerp(0.65, 1, glow)
    renderer.render(scene, camera)
  }

  function draw() {
    const width = host.clientWidth
    const height = host.clientHeight
    if (!width || !height || renderer.getContext().isContextLost()) return
    const color = getComputedStyle(host).getPropertyValue('--orange-ink').trim()
    ink.color.set(color)
    guide.color.set(color)
    detailInk.color.copy(ink.color)
    globeInk.color.copy(ink.color)
    handoffInk.color.copy(ink.color)

    const scale = Math.min(1.15, width / 420, height / 90)
    const span = width / scale
    renderer.setSize(width, height, false)
    camera.left = -span / 2
    camera.right = span / 2
    camera.top = height / (2 * scale)
    camera.bottom = -camera.top
    camera.updateProjectionMatrix()
    const left = -span / 3
    const right = span / 3
    plan.position.x = left
    globe.position.x = right

    // Leave room for the full width of each illustration, including the monitor stand.
    const planClearance = 33
    const computerClearance = 44
    const globeClearance = radius + 10
    const segments = [
      [[-span / 2 + 5, 12], [left - planClearance, 12]],
      [[left + planClearance, -19], [left / 2, -22], [-computerClearance, -13]],
      [[computerClearance, 0], [right / 2, 7], [right - globeClearance, 3]],
      [[right + globeClearance, 3], [span / 2 - 5, 4]],
    ]
    const connectorPoints = segments.map((segment) => {
      const points = segment.map(([x, y]) => new THREE.Vector3(x, y, 5))
      return new THREE.CatmullRomCurve3(points).getPoints(CONNECTOR_STEPS)
    })
    connectorGeometries.forEach((geometry, index) => {
      geometry.setFromPoints(connectorPoints[index])
      geometry.computeBoundingSphere()
    })
    handoffs.forEach(({ geometry, segment }) => {
      geometry.setFromPoints(connectorPoints[segment])
      geometry.computeBoundingSphere()
    })
    render()
    host.dataset.rendered = 'true'
    updatePlayback()
  }

  function tick(now: number) {
    startedAt ??= now - elapsed
    elapsed = (now - startedAt) % LOOP_MS
    render()
    frame = requestAnimationFrame(tick)
  }

  function stopPlayback() {
    if (frame !== undefined) cancelAnimationFrame(frame)
    frame = undefined
    startedAt = undefined
  }

  function updatePlayback() {
    const reduce = reducedMotion.matches || motionReduced()
    if (reduce || !inView || document.hidden || !host.clientHeight || !host.dataset.rendered) {
      stopPlayback()
      if (reduce && host.dataset.rendered) {
        elapsed = 0
        render()
      }
    } else if (frame === undefined) {
      frame = requestAnimationFrame(tick)
    }
  }

  const resize = new ResizeObserver(draw)
  const theme = new MutationObserver(draw)
  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    updatePlayback()
  })
  const showFallback = () => {
    delete host.dataset.rendered
    stopPlayback()
  }

  function dispose() {
    if (disposed) return
    disposed = true
    resize.disconnect()
    theme.disconnect()
    visibility.disconnect()
    reducedMotion.removeEventListener('change', updatePlayback)
    document.removeEventListener('visibilitychange', updatePlayback)
    window.removeEventListener(PERF_TIER_EVENT, onPerfChange)
    canvas.removeEventListener('webglcontextlost', showFallback)
    canvas.removeEventListener('webglcontextrestored', draw)
    canvas.remove()
    showFallback()
    geometries.forEach((geometry) => geometry.dispose())
    ink.dispose()
    guide.dispose()
    detailInk.dispose()
    globeInk.dispose()
    handoffInk.dispose()
    depthOnly.dispose()
    renderer.dispose()
  }

  function onPerfChange() {
    if (getPerfTier() === 'low') dispose()
  }

  resize.observe(host)
  theme.observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-a11y-motion'] })
  visibility.observe(host)
  reducedMotion.addEventListener('change', updatePlayback)
  document.addEventListener('visibilitychange', updatePlayback)
  window.addEventListener(PERF_TIER_EVENT, onPerfChange)
  canvas.addEventListener('webglcontextlost', showFallback)
  canvas.addEventListener('webglcontextrestored', draw)
  draw()
  return dispose
}
