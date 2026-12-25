import React, { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface SpotConfig {
  id: string
  position: [number, number, number]
  target: [number, number, number]
  color: string
  beamOpacity: number
  igniteAt: number
  maxIntensity: number
}

const STUDIO_SPOTS: SpotConfig[] = [
  {
    id: 'center-key',
    position: [0, 5.0, -0.6],
    target: [0, -1.65, 0.2],
    color: '#F5E4C6',
    beamOpacity: 0.48,
    igniteAt: 0.12,
    maxIntensity: 78,
  },
  {
    id: 'left-rim',
    position: [-3.15, 4.75, -1.4],
    target: [-1.15, -1.65, 0.1],
    color: '#C5A46D',
    beamOpacity: 0.36,
    igniteAt: 0.38,
    maxIntensity: 56,
  },
  {
    id: 'right-fill',
    position: [3.15, 4.75, -1.4],
    target: [1.15, -1.65, 0.1],
    color: '#B8CBE0',
    beamOpacity: 0.28,
    igniteAt: 0.62,
    maxIntensity: 44,
  },
]

function computeIgnitionCurve(elapsed: number, igniteAt: number): number {
  const local = elapsed - igniteAt
  if (local <= 0) return 0
  if (local < 0.08) return 0.28 * (local / 0.08)
  if (local < 0.16) return 0.14
  if (local < 0.28) return 0.72
  if (local < 0.36) return 0.48
  const settle = Math.min(1, (local - 0.36) / 0.75)
  const eased = 1 - Math.pow(1 - settle, 3)
  return 0.48 + 0.52 * eased
}

const BEAM_VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`

const BEAM_FRAGMENT_SHADER = `
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uTime;
  uniform float uOpacity;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vec3 viewDir = normalize(vViewPos);
    float fresnel = abs(dot(normalize(vNormalView), viewDir));
    float edgeSoftness = pow(fresnel, 1.9);

    float topFade = smoothstep(1.0, 0.86, vUv.y);
    float bottomFade = smoothstep(0.0, 0.52, vUv.y);
    float axial = topFade * bottomFade;

    // Subtle atmospheric studio haze waves drifting down the cone
    float haze = 0.88 + 0.12 * sin(vUv.y * 8.0 - uTime * 0.55) * cos(vUv.x * 6.2831 + uTime * 0.2);

    float alpha = edgeSoftness * axial * haze * uOpacity * uIntensity;
    gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 0.62));
  }
`

interface VolumetricBeamProps {
  config: SpotConfig
  elapsedRef: React.MutableRefObject<number>
}

function VolumetricBeam({ config, elapsedRef }: VolumetricBeamProps) {
  const spotRef = useRef<THREE.SpotLight>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  const targetObject = useMemo(() => {
    const obj = new THREE.Object3D()
    obj.position.set(...config.target)
    return obj
  }, [config.target])

  const { beamPosition, beamQuaternion, coneLength } = useMemo(() => {
    const start = new THREE.Vector3(...config.position)
    const end = new THREE.Vector3(...config.target)
    const dir = new THREE.Vector3().subVectors(end, start)
    const length = dir.length()
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5)
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, -1, 0),
      dir.clone().normalize()
    )
    return {
      beamPosition: [mid.x, mid.y, mid.z] as [number, number, number],
      beamQuaternion: quat,
      coneLength: length,
    }
  }, [config.position, config.target])

  const initialUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(config.color) },
      uIntensity: { value: 0 },
      uTime: { value: 0 },
      uOpacity: { value: config.beamOpacity },
    }),
    [config.beamOpacity, config.color]
  )

  useEffect(() => {
    const spot = spotRef.current
    if (spot) {
      spot.target = targetObject
    }
  }, [targetObject])

  useFrame(({ clock }) => {
    const elapsed = elapsedRef.current
    const level = computeIgnitionCurve(elapsed, config.igniteAt)
    const gentleBreathe =
      1 + Math.sin(clock.elapsedTime * 0.7 + config.igniteAt * 3) * 0.035

    const mat = materialRef.current
    if (mat) {
      mat.uniforms.uIntensity.value = level * gentleBreathe
      mat.uniforms.uTime.value = clock.elapsedTime
    }

    if (spotRef.current) {
      spotRef.current.intensity = config.maxIntensity * level * gentleBreathe
    }
  })

  return (
    <group>
      <primitive object={targetObject} />
      <spotLight
        ref={spotRef}
        position={config.position}
        color={config.color}
        angle={0.44}
        penumbra={0.85}
        distance={15}
        decay={1.45}
        intensity={0}
      />

      <mesh position={config.position}>
        <cylinderGeometry args={[0.14, 0.24, 0.28, 16]} />
        <meshStandardMaterial color="#141414" roughness={0.6} metalness={0.8} />
      </mesh>
      <mesh position={[config.position[0], config.position[1] - 0.15, config.position[2]]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.16, 20]} />
        <meshBasicMaterial color={config.color} transparent opacity={0.85} />
      </mesh>

      <mesh position={beamPosition} quaternion={beamQuaternion}>
        <cylinderGeometry args={[0.16, 2.5, coneLength, 40, 1, true]} />
        <shaderMaterial
          ref={materialRef}
          uniforms={initialUniforms}
          vertexShader={BEAM_VERTEX_SHADER}
          fragmentShader={BEAM_FRAGMENT_SHADER}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

function StudioDust({ elapsedRef }: { elapsedRef: React.MutableRefObject<number> }) {
  const pointsRef = useRef<THREE.Points>(null)
  const materialRef = useRef<THREE.PointsMaterial>(null)

  const positions = useMemo(() => {
    const count = 90
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const seedA = Math.sin(i * 12.9898) * 43758.5453
      const seedB = Math.sin(i * 78.233) * 43758.5453
      const seedC = Math.sin(i * 45.164) * 43758.5453
      const randA = seedA - Math.floor(seedA)
      const randB = seedB - Math.floor(seedB)
      const randC = seedC - Math.floor(seedC)

      arr[i * 3] = (randA - 0.5) * 9.5
      arr[i * 3 + 1] = randB * 5.2 - 1.4
      arr[i * 3 + 2] = (randC - 0.5) * 4.5
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.08) * 0.08
      pointsRef.current.position.y = Math.sin(clock.elapsedTime * 0.25) * 0.08
    }
    if (materialRef.current) {
      const reveal = Math.min(1, Math.max(0, (elapsedRef.current - 0.9) / 1.2))
      materialRef.current.opacity = 0.22 * reveal
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        color="#E9D6B5"
        size={0.032}
        sizeAttenuation
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function StudioRig({ onLightingReady }: { onLightingReady?: () => void }) {
  const rigGroupRef = useRef<THREE.Group>(null)
  const elapsedRef = useRef(0)
  const readyNotifiedRef = useRef(false)

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05)
    elapsedRef.current += safeDelta

    if (!readyNotifiedRef.current && elapsedRef.current >= 0.45) {
      readyNotifiedRef.current = true
      onLightingReady?.()
    }

    if (rigGroupRef.current) {
      const targetRotY = -state.pointer.x * 0.045
      const targetRotX = state.pointer.y * 0.02
      rigGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rigGroupRef.current.rotation.y,
        targetRotY,
        0.04
      )
      rigGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rigGroupRef.current.rotation.x,
        targetRotX,
        0.04
      )
    }
  })

  return (
    <>
      <color attach="background" args={['#080808']} />
      <fog attach="fog" args={['#080808', 6, 17]} />

      <ambientLight intensity={0.06} color="#1a1a1a" />

      <group ref={rigGroupRef}>
        {STUDIO_SPOTS.map((spot) => (
          <VolumetricBeam key={spot.id} config={spot} elapsedRef={elapsedRef} />
        ))}

        <StudioDust elapsedRef={elapsedRef} />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.65, 0]}>
          <planeGeometry args={[28, 20]} />
          <meshStandardMaterial color="#121212" roughness={0.68} metalness={0.28} />
        </mesh>
      </group>
    </>
  )
}

export default function VolumetricStudioCanvas({
  isVisible,
  onLightingReady,
}: {
  isVisible: boolean
  onLightingReady?: () => void
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={isVisible ? 'always' : 'never'}
      camera={{ position: [0, 1.55, 8.2], fov: 42, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      }}
    >
      <StudioRig onLightingReady={onLightingReady} />
    </Canvas>
  )
}
