import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  Environment,
  Lightformer,
  PresentationControls,
  useAnimations,
  useGLTF,
} from '@react-three/drei'
import * as THREE from 'three'
import { enhanceMaterials } from './enhanceMaterials.ts'

const URL = '/models/bio_sculpture.glb'

type ExitTuple = readonly [
  number,
  number,
  number,
  number,
  number,
]

type Floater = {
  object: THREE.Object3D
  u: number
  v: number
  z: number
  phase: number
  s: number
}

const EXITS: readonly ExitTuple[] = [
  [-5, 30, -1.4, 45, 68],
  [-5, 162, -0.4, 48, 196],
  [262, -5, -1, 266, 35],
  [352, -5, -1.2, 330, 45],
  [570, 92, -1, 505, 102],
  [570, 250, -0.3, 530, 232],
  [570, 366, 0.3, 535, 353],
  [528, 650, 0, 490, 602],
  [570, 575, 0, 520, 545],
  [-5, 520, -0.9, 90, 528],
  [-5, 418, -0.3, 30, 415],
  [15, 600, -0.5, 34, 535],
  [-5, 55, -1.8, 80, 90], 
  [-5, 85, -1, 20, 100], 
  [46, 0, -2, 60, 120], 
  [372, -5, -2, 345, 70],
  [570, 42, -2, 500, 80], 
  [570, 135, -1.6, 540, 150], 
  [570, 176, -1.1, 535, 205], 
  [570, 520, -0.8, 505, 515],
  [455, 650, -0.3, 435, 560], 
  [150, 650, -1.4, 250, 590], 
  [-8, 340, -0.8, 10, 300], 
  [-5, 412, -0.6, 35, 395],
]

function toWorld(px: number, py: number, z: number) {
  const scale = (14 - z) / 14
  return new THREE.Vector3(
    ((px - 282.5) / 100) * scale,
    ((321 - py) / 100) * scale,
    z,
  )
}

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

function Scene() {
  const { scene, animations } = useGLTF(URL)
  const { viewport, size, camera } = useThree()
  const hero = useRef<THREE.Object3D | null>(null)
  const drift = useRef<THREE.Group | null>(null)
  const tilt = useRef<THREE.Group | null>(null)
  const mouse = useRef<[number, number]>([0, 0])
  const { actions } = useAnimations(animations, hero)

  useEffect(() => {
    enhanceMaterials(scene)
  }, [scene])

  useEffect(() => {
    actions.Idle?.play()
  }, [actions])

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      mouse.current = [
        event.clientX / window.innerWidth - 0.5,
        event.clientY / window.innerHeight - 0.5,
      ]
    }

    window.addEventListener('pointermove', handleMove)
    return () => window.removeEventListener('pointermove', handleMove)
  }, [])

  const narrow = size.width < 768
  const scale = 1.3 * Math.min(viewport.height / 6.8, viewport.width / (narrow ? 5.8 : 10.5))
  const x = narrow ? 0 : viewport.width * 0.24
  const y = narrow ? -viewport.height * 0.2 : 0

  const lines = useMemo(() => {
    const rand = seeded(11)

    return EXITS.map(([px, py, z, qx, qy]) => {
      const start = toWorld(px, py, z)
      const direction = start
        .clone()
        .sub(toWorld(qx, qy, z))
        .normalize()
      const angle =
        Math.atan2(direction.y, direction.x) +
        (rand() - 0.5) * 0.7
      const far =
        (Math.max(viewport.width, viewport.height) * 1.4) / scale
      const end = new THREE.Vector3(
        start.x + Math.cos(angle) * far,
        start.y + Math.sin(angle) * far,
        z - 2,
      )
      const controlOne = start
        .clone()
        .addScaledVector(direction, far * 0.25)
      const controlTwo = start.clone().lerp(end, 0.65)
      controlTwo.y += (rand() - 0.5) * 3

      return new THREE.TubeGeometry(
        new THREE.CubicBezierCurve3(
          start,
          controlOne,
          controlTwo,
          end,
        ),
        90,
        0.006,
        5,
      )
    })
  }, [viewport.width, viewport.height, scale])

  useEffect(
    () => () => {
      lines.forEach((geometry) => geometry.dispose())
    },
    [lines],
  )

  const floaters = useMemo(() => {
    const rand = seeded(5)
    const names = [
      'Orb_01',
      'Orb_02',
      'Orb_03',
      'Molecule_TopRight',
      'Orb_05',
      'Molecule_Right',
      'Orb_07',
    ]
    const count = narrow ? 14 : 30

    return Array.from({ length: count }, (_, index): Floater | null => {
      const source = scene.getObjectByName(names[index % names.length])
      if (!source) {
        return null
      }

      const object = source.clone(true)
      const u = (index + rand()) / count - 0.5
      const v = ((index * 0.618) % 1) - 0.5
      const z = -1.5 - rand() * 5
      const textSide = !narrow && u < 0

      return {
        object,
        u,
        v,
        z,
        phase: rand() * 6.3,
        s:
          (0.45 + rand() * 0.6) *
          (textSide ? 0.7 : 1),
      }
    })
  }, [scene, narrow])

  useFrame(({ clock }) => {
    const time = clock.elapsedTime
    const [mouseX, mouseY] = mouse.current

    if (tilt.current) {
      tilt.current.rotation.y +=
        (mouseX * 0.18 - tilt.current.rotation.y) * 0.04
      tilt.current.rotation.x +=
        (mouseY * 0.1 - tilt.current.rotation.x) * 0.04
    }

    if (!drift.current) {
      return
    }

    drift.current.children.forEach((object, index) => {
      const floater = floaters[index]
      if (!floater) {
        return
      }

      const view = viewport.getCurrentViewport(camera, [0, 0, floater.z])
      object.position.set(
        floater.u * view.width +
          Math.sin(time * 0.15 + floater.phase) * 0.2 -
          mouseX * (floater.z + 7) * 0.08,
        floater.v * view.height +
          Math.cos(time * 0.2 + floater.phase) * 0.25 +
          mouseY * (floater.z + 7) * 0.08,
        floater.z,
      )
      object.rotation.y = time * 0.1 + floater.phase
    })
  })

  return (
    <>
      <group ref={drift}>
        {floaters.map((floater, index) =>
          floater ? (
            <primitive
              key={index}
              object={floater.object}
              scale={floater.s}
            />
          ) : null,
        )}
      </group>
      <group position={[x, y, 0]} scale={scale}>
        <PresentationControls
          global={false}
          cursor
          snap
          polar={[-0.08, 0.08]}
          azimuth={[-0.15, 0.15]}
        >
          <group ref={tilt}>
            <primitive ref={hero} object={scene} />
            {lines.map((geometry, index) => (
              <mesh
                key={index}
                geometry={geometry}
                raycast={() => undefined}
              >
                <meshBasicMaterial
                  color="#5fcfa6"
                  transparent
                  opacity={0.28}
                  depthWrite={false}
                />
              </mesh>
            ))}
          </group>
        </PresentationControls>
      </group>
    </>
  )
}

export default function BioBackground() {
  return (
    <div
      data-gsap-hero-visual
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        background:
          'radial-gradient(circle at 100% 100%, #093b26 0%, transparent 60%), radial-gradient(circle at 74% 50%, #0c2a1c 0%, #081007 55%)',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 14], fov: 25.8 }}
        dpr={[1, 1.75]}
        gl={{ alpha: true }}
        style={{ pointerEvents: 'auto' }}
      >
        <directionalLight
          position={[-4, 5, 6]}
          intensity={0.8}
          color="#d8fff0"
        />
        <Environment resolution={256}>
          <Lightformer
            intensity={1.2}
            position={[-4, 3, 4]}
            scale={[3, 3, 1]}
            color="#cffff0"
          />
          <Lightformer
            intensity={0.6}
            position={[5, -2, 2]}
            scale={[2, 5, 1]}
            color="#2fd99a"
          />
        </Environment>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}

useGLTF.preload(URL)
