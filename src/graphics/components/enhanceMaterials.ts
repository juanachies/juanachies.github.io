import type { Material, Mesh, Object3D } from 'three'

const RIM = {
  membrane: [3.0, 0.22, 0.16],
  glass: [2.4, 0.55, 0.42],
} as const

type RimMaterial = Material & {
  onBeforeCompile?: (shader: { fragmentShader: string }) => void
  customProgramCacheKey?: () => string
}

export function enhanceMaterials(root: Object3D) {
  const done = new Set<Material>()

  root.traverse((object) => {
    const mesh = object as Mesh
    const material = mesh.material

    if (!mesh.isMesh || !material || Array.isArray(material)) {
      return
    }

    material.depthWrite = false

    const rim = RIM[material.name as keyof typeof RIM]
    if (done.has(material) || !rim) {
      return
    }

    done.add(material)
    const [power, alpha, light] = rim.map((value) => value.toFixed(3))
    const rimMaterial = material as RimMaterial

    rimMaterial.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `float rim = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), ${power});
         outgoingLight += vec3(0.35, 0.95, 0.72) * rim * ${light};
         diffuseColor.a = clamp(diffuseColor.a + rim * ${alpha}, 0.0, 1.0);
         #include <opaque_fragment>`,
      )
    }
    rimMaterial.customProgramCacheKey = () => `rim-${material.name}`
    rimMaterial.needsUpdate = true

  })
}
