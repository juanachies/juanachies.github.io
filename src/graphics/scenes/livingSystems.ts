type Point = {
  x: number
  y: number
}

type Filament = {
  points: readonly Point[]
  color: string
  width: number
  alpha: number
  phase: number
  depth: number
}

type Particle = {
  x: number
  y: number
  size: number
  alpha: number
  phase: number
  depth: number
  color: string
}

type Scene = {
  filaments: readonly Filament[]
  particles: readonly Particle[]
  flows: readonly Point[][]
}

const colors = {
  aqua: '#AFFDF0',
  teal: '#3A745D',
  green: '#BEEF8D',
} as const

function createRandom(seed: number) {
  let value = seed

  return () => {
    value |= 0
    value = (value + 0x6d2b79f5) | 0
    let result = Math.imul(value ^ (value >>> 15), 1 | value)
    result = (result + Math.imul(result ^ (result >>> 7), 61 | result)) ^ result

    return ((result ^ (result >>> 14)) >>> 0) / 4294967296
  }
}

function createFilament(
  random: () => number,
  start: Point,
  angle: number,
  length: number,
  bend: number,
  depth: number,
  color: string,
): Filament {
  const segmentCount = 8
  const points = Array.from({ length: segmentCount }, (_, index) => {
    const progress = index / (segmentCount - 1)
    const curve = Math.sin(progress * Math.PI) * bend
    const jitter = (random() - 0.5) * 0.018

    return {
      x:
        start.x +
        Math.cos(angle) * length * progress +
        Math.cos(angle + Math.PI / 2) * curve +
        jitter,
      y:
        start.y +
        Math.sin(angle) * length * progress +
        Math.sin(angle + Math.PI / 2) * curve +
        jitter,
    }
  })

  return {
    points,
    color,
    width: 0.7 + depth * 0.65,
    alpha: 0.24 + depth * 0.18,
    phase: random() * Math.PI * 2,
    depth,
  }
}

function createScene(mobile: boolean): Scene {
  const random = createRandom(1287)
  const filaments: Filament[] = []
  const particles: Particle[] = []
  const flows: Point[][] = []
  const roots = [
    { x: 0.16, y: 0.7 },
    { x: 0.39, y: 0.25 },
    { x: 0.53, y: 0.58 },
    { x: 0.79, y: 0.28 },
    { x: 0.84, y: 0.75 },
  ]
  const stemCount = mobile ? 2 : 3

  roots.forEach((root, rootIndex) => {
    const rootAngle = -0.95 + rootIndex * 0.72

    for (let stemIndex = 0; stemIndex < stemCount; stemIndex += 1) {
      const angle =
        rootAngle +
        (stemIndex - (stemCount - 1) / 2) * 0.48 +
        (random() - 0.5) * 0.22
      const length = 0.19 + random() * 0.24
      const depth = 0.35 + random() * 0.65
      const filament = createFilament(
        random,
        {
          x: root.x + (random() - 0.5) * 0.045,
          y: root.y + (random() - 0.5) * 0.045,
        },
        angle,
        length,
        (random() - 0.5) * 0.09,
        depth,
        stemIndex === 0 ? colors.aqua : colors.teal,
      )

      filaments.push(filament)

      if (!mobile || stemIndex === 0) {
        const branchAt = 0.55 + random() * 0.24
        const branchPoint =
          filament.points[Math.floor(branchAt * (filament.points.length - 1))]
        const branchDirection = angle + (random() > 0.5 ? 0.75 : -0.75)

        filaments.push(
          createFilament(
            random,
            branchPoint,
            branchDirection,
            0.1 + random() * 0.13,
            (random() - 0.5) * 0.06,
            depth * 0.7,
            rootIndex % 2 === 0 ? colors.green : colors.aqua,
          ),
        )
      }
    }

    const particleCount = mobile ? 3 : 5 + Math.floor(random() * 4)

    for (let particleIndex = 0; particleIndex < particleCount; particleIndex += 1) {
      particles.push({
        x: root.x + (random() - 0.5) * 0.15,
        y: root.y + (random() - 0.5) * 0.15,
        size: 0.8 + random() * 2.2,
        alpha: 0.25 + random() * 0.55,
        phase: random() * Math.PI * 2,
        depth: 0.25 + random() * 0.75,
        color:
          particleIndex % 3 === 0
            ? colors.green
            : particleIndex % 2 === 0
              ? colors.aqua
              : colors.teal,
      })
    }
  })

  const flowCount = mobile ? 2 : 4

  for (let index = 0; index < flowCount; index += 1) {
    const from = roots[index % roots.length]
    const to = roots[(index + 2) % roots.length]

    flows.push([
      { x: from.x, y: from.y },
      {
        x: (from.x + to.x) / 2 + (random() - 0.5) * 0.22,
        y: (from.y + to.y) / 2 + (random() - 0.5) * 0.22,
      },
      { x: to.x, y: to.y },
    ])
  }

  return { filaments, particles, flows }
}

function drawFilament(
  context: CanvasRenderingContext2D,
  filament: Filament,
  width: number,
  height: number,
  time: number,
  pointerX: number,
  pointerY: number,
) {
  const points = filament.points.map((point, index) => {
    const wave =
      Math.sin(time * 0.00045 + filament.phase + index * 0.7) *
      (1.5 + filament.depth * 2)

    return {
      x:
        point.x * width +
        pointerX * filament.depth * 7 +
        Math.cos(filament.phase) * wave,
      y:
        point.y * height +
        pointerY * filament.depth * 7 +
        Math.sin(filament.phase) * wave,
    }
  })

  context.beginPath()
  context.moveTo(points[0].x, points[0].y)

  for (let index = 1; index < points.length - 1; index += 1) {
    const current = points[index]
    const next = points[index + 1]
    const midpointX = (current.x + next.x) / 2
    const midpointY = (current.y + next.y) / 2

    context.quadraticCurveTo(current.x, current.y, midpointX, midpointY)
  }

  const lastPoint = points[points.length - 1]
  context.lineTo(lastPoint.x, lastPoint.y)
  context.strokeStyle = filament.color
  context.lineWidth = filament.width
  context.globalAlpha = filament.alpha
  context.stroke()

  const flowProgress = (time * 0.00007 + filament.phase) % 1
  const flowIndex = Math.min(
    points.length - 1,
    Math.floor(flowProgress * points.length),
  )
  const flowPoint = points[flowIndex]

  context.beginPath()
  context.arc(flowPoint.x, flowPoint.y, 1.2 + filament.depth, 0, Math.PI * 2)
  context.fillStyle = filament.color
  context.globalAlpha = 0.55
  context.fill()
}

function drawParticle(
  context: CanvasRenderingContext2D,
  particle: Particle,
  width: number,
  height: number,
  time: number,
  pointerX: number,
  pointerY: number,
) {
  const drift = Math.sin(time * 0.00022 + particle.phase)
  const x =
    particle.x * width +
    pointerX * particle.depth * 11 +
    drift * particle.depth * 3
  const y =
    particle.y * height +
    pointerY * particle.depth * 11 +
    Math.cos(time * 0.00018 + particle.phase) * particle.depth * 3

  context.beginPath()
  context.arc(x, y, particle.size, 0, Math.PI * 2)
  context.fillStyle = particle.color
  context.globalAlpha = particle.alpha
  context.fill()
}

function drawFlow(
  context: CanvasRenderingContext2D,
  flow: readonly Point[],
  width: number,
  height: number,
  time: number,
  pointerX: number,
  pointerY: number,
) {
  const points = flow.map((point) => ({
    x: point.x * width + pointerX * 4,
    y: point.y * height + pointerY * 4,
  }))

  context.beginPath()
  context.moveTo(points[0].x, points[0].y)
  context.quadraticCurveTo(
    points[1].x,
    points[1].y,
    points[2].x,
    points[2].y,
  )
  context.strokeStyle = colors.teal
  context.lineWidth = 0.7
  context.globalAlpha = 0.16
  context.stroke()

  const progress = (time * 0.00004) % 1
  const flowPoint = {
    x:
      (1 - progress) ** 2 * points[0].x +
      2 * (1 - progress) * progress * points[1].x +
      progress ** 2 * points[2].x,
    y:
      (1 - progress) ** 2 * points[0].y +
      2 * (1 - progress) * progress * points[1].y +
      progress ** 2 * points[2].y,
  }

  context.beginPath()
  context.arc(flowPoint.x, flowPoint.y, 1.4, 0, Math.PI * 2)
  context.fillStyle = colors.green
  context.globalAlpha = 0.45
  context.fill()
}

export function createLivingSystemsRenderer(
  container: HTMLElement,
  canvas: HTMLCanvasElement,
) {
  const context = canvas.getContext('2d', { alpha: true })

  if (!context) {
    return () => undefined
  }

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  const finePointerQuery = window.matchMedia('(pointer: fine)')
  let reducedMotion = motionQuery.matches
  let pointerEnabled = finePointerQuery.matches && !reducedMotion
  let width = 0
  let height = 0
  let scene = createScene(false)
  let animationFrameId: number | null = null
  let visible = true
  let pageVisible = !document.hidden
  let pointerX = 0
  let pointerY = 0
  let targetPointerX = 0
  let targetPointerY = 0

  const render = (time: number) => {
    if (width === 0 || height === 0) {
      return
    }

    pointerX += (targetPointerX - pointerX) * 0.045
    pointerY += (targetPointerY - pointerY) * 0.045

    context.clearRect(0, 0, width, height)
    context.globalCompositeOperation = 'source-over'

    scene.flows.forEach((flow) =>
      drawFlow(context, flow, width, height, time, pointerX, pointerY),
    )
    scene.filaments.forEach((filament) =>
      drawFilament(
        context,
        filament,
        width,
        height,
        time,
        pointerX,
        pointerY,
      ),
    )
    scene.particles.forEach((particle) =>
      drawParticle(
        context,
        particle,
        width,
        height,
        time,
        pointerX,
        pointerY,
      ),
    )

    context.globalAlpha = 1
  }

  const stopAnimation = () => {
    if (animationFrameId !== null) {
      window.cancelAnimationFrame(animationFrameId)
      animationFrameId = null
    }
  }

  const animate = (time: number) => {
    render(time)

    if (visible && pageVisible && !reducedMotion) {
      animationFrameId = window.requestAnimationFrame(animate)
    } else {
      animationFrameId = null
    }
  }

  const startAnimation = () => {
    stopAnimation()

    if (visible && pageVisible && !reducedMotion) {
      animationFrameId = window.requestAnimationFrame(animate)
    }
  }

  const resizeCanvas = () => {
    const bounds = container.getBoundingClientRect()
    width = Math.max(1, bounds.width)
    height = Math.max(1, bounds.height)
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

    canvas.width = Math.round(width * pixelRatio)
    canvas.height = Math.round(height * pixelRatio)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    scene = createScene(width < 720)
    render(0)
  }

  const handlePointerMove = (event: PointerEvent) => {
    if (!pointerEnabled) {
      return
    }

    const bounds = canvas.getBoundingClientRect()
    targetPointerX = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
    targetPointerY = ((event.clientY - bounds.top) / bounds.height) * 2 - 1
  }

  const handlePointerLeave = () => {
    targetPointerX = 0
    targetPointerY = 0
  }

  const handleMotionChange = () => {
    reducedMotion = motionQuery.matches
    pointerEnabled = finePointerQuery.matches && !reducedMotion

    if (reducedMotion) {
      pointerX = 0
      pointerY = 0
      targetPointerX = 0
      targetPointerY = 0
      stopAnimation()
      render(0)
    } else {
      startAnimation()
    }
  }

  const handleVisibilityChange = () => {
    pageVisible = !document.hidden

    if (pageVisible) {
      startAnimation()
    } else {
      stopAnimation()
    }
  }

  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting

    if (visible) {
      startAnimation()
    } else {
      stopAnimation()
    }
  })

  const resizeObserver = new ResizeObserver(resizeCanvas)

  resizeObserver.observe(container)
  intersectionObserver.observe(container)
  document.addEventListener('visibilitychange', handleVisibilityChange)
  motionQuery.addEventListener('change', handleMotionChange)
  canvas.addEventListener('pointermove', handlePointerMove)
  canvas.addEventListener('pointerleave', handlePointerLeave)

  resizeCanvas()

  if (reducedMotion) {
    render(0)
  } else {
    startAnimation()
  }

  return () => {
    stopAnimation()
    resizeObserver.disconnect()
    intersectionObserver.disconnect()
    document.removeEventListener('visibilitychange', handleVisibilityChange)
    motionQuery.removeEventListener('change', handleMotionChange)
    canvas.removeEventListener('pointermove', handlePointerMove)
    canvas.removeEventListener('pointerleave', handlePointerLeave)
  }
}
