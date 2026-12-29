import { Suspense, useEffect, useRef, useState } from 'react'
import {
  Canvas,
  useFrame,
  useThree,
  type ThreeEvent,
} from '@react-three/fiber'
import {
  Environment,
  Lightformer,
  OrbitControls,
  PerspectiveCamera,
  useAnimations,
  useGLTF,
} from '@react-three/drei'
import type {
  Object3D,
  PerspectiveCamera as ThreePerspectiveCamera,
} from 'three'
import { enhanceMaterials } from './enhanceMaterials.ts'

const URL = '/models/bio_sculpture.glb'
const CLICKABLE = /^(Molecule_|Orb_|Nucleus_)/

type ModelProps = {
  onSelect?: (name: string) => void
}

function pickInteractive(object: Object3D) {
  let current: Object3D | null = object

  while (current) {
    if (CLICKABLE.test(current.name)) {
      return current
    }
    current = current.parent
  }

  return null
}

function ResponsiveCamera() {
  const cameraRef = useRef<ThreePerspectiveCamera>(null)
  const size = useThree((state) => state.size)

  useEffect(() => {
    const camera = cameraRef.current
    if (!camera) {
      return
    }
    const mobile = size.width < 700
    const tablet = size.width < 900
    camera.position.z = mobile ? 18.5 : tablet ? 16 : 14
    camera.updateProjectionMatrix()
  }, [size.width])

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      position={[0, 0, 14]}
      fov={25.8}
    />
  )
}

function Model({ onSelect }: ModelProps) {
  const root = useRef<Object3D>(null)
  const pulses = useRef(new Map<Object3D, number>())
  const { scene, animations } = useGLTF(URL)
  const { actions } = useAnimations(animations, root)
  const [hovered, setHovered] = useState(false)
  const size = useThree((state) => state.size)

  useEffect(() => {
    enhanceMaterials(scene)
    scene.traverse((object) => {
      if (
        object.name === 'Nucleus_Heart' ||
        object.name === 'Nucleus_Core'
      ) {
        object.visible = false
      }
    })
  }, [scene])

  useEffect(() => {
    actions.Idle?.play()
  }, [actions])

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto'
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [hovered])

  useFrame((_, delta) => {
    if (!root.current) {
      return
    }

    const mobile = size.width < 700
    const tablet = size.width < 900
    const positionX = mobile ? 0.2 : tablet ? 0.85 : 2.9
    const positionY = mobile ? -0.35 : tablet ? -0.1 : 0
    const scale = mobile ? 0.42 : tablet ? 0.78 : 1.35

    root.current.position.set(positionX, positionY, 0)
    root.current.scale.setScalar(scale)
    root.current.rotation.set(0.12, -0.55, -0.12)

    pulses.current.forEach((elapsed, object) => {
      const next = elapsed + delta
      const pulse =
        next < 0.6 ? 1 + 0.25 * Math.sin((next / 0.6) * Math.PI) : 1
      object.scale.setScalar(pulse)

      if (next < 0.6) {
        pulses.current.set(object, next)
      } else {
        pulses.current.delete(object)
      }
    })
  })

  const handleOver = (event: ThreeEvent<PointerEvent>) => {
    setHovered(Boolean(pickInteractive(event.object)))
  }

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    const target = event.intersections
      .map((intersection) => pickInteractive(intersection.object))
      .find(Boolean)

    if (!target || event.delta > 5) {
      return
    }

    event.stopPropagation()
    if (!target.name.startsWith('Nucleus')) {
      pulses.current.set(target, 0)
    }
    onSelect?.(target.name)
  }

  return (
    <primitive
      ref={root}
      object={scene}
      onPointerOver={handleOver}
      onPointerOut={() => setHovered(false)}
      onClick={handleClick}
    />
  )
}

export default function BioSculpture({ onSelect }: ModelProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      style={{ pointerEvents: 'auto' }}
    >
      <ResponsiveCamera />
      <directionalLight position={[-4, 5, 6]} intensity={0.8} color="#d8fff0" />
      <pointLight position={[0.4, 0, 1.5]} intensity={4} color="#22e0a0" />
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
        <Lightformer
          intensity={0.8}
          position={[0, 4, -5]}
          scale={[8, 2, 1]}
          color="#9fe8cc"
        />
      </Environment>
      <Suspense fallback={null}>
        <Model onSelect={onSelect} />
      </Suspense>
      <OrbitControls
        enablePan={false}
        enableDamping
        minDistance={7}
        maxDistance={24}
      />
    </Canvas>
  )
}

useGLTF.preload(URL)
