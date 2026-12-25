import React, { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface SpotConfig {
  id: string
  position: [number, number, number]
  mobilePosition: [number, number, number]
  target: [number, number, number]
  mobileTarget: [number, number, number]
  color: string
  beamOpacity: number
  mobileBeamOpacity: number
  igniteAt: number
  maxIntensity: number
  mobileLight: boolean
}

const STUDIO_SPOTS: SpotConfig[] = [
  {
    id: 'center-key',
    position: [0, 5.5, -0.8],
    mobilePosition: [0, 5.7, -0.8],
    target: [0, -1.7, 0.2],
    mobileTarget: [0, -1.85, 0.2],
    color: '#F5E4C6',
    beamOpacity: 0.42,
    mobileBeamOpacity: 0.36,
    igniteAt: 0.12,
    maxIntensity: 78,
    mobileLight: true,
  },
  {
    id: 'left-rim',
    position: [-2.35, 5.3, -1.4],
    mobilePosition: [-1.95, 5.5, -1.5],
    target: [-0.95, -1.7, 0.1],
    mobileTarget: [-0.8, -1.85, 0.1],
    color: '#C5A46D',
    beamOpacity: 0.36,
    mobileBeamOpacity: 0.3,
    igniteAt: 0.38,
    maxIntensity: 58,
    mobileLight: false,
  },
  {
    id: 'right-fill',
    position: [2.35, 5.3, -1.4],
    mobilePosition: [1.95, 5.5, -1.5],
    target: [0.95, -1.7, 0.1],
    mobileTarget: [0.8, -1.85, 0.1],
    color: '#B8CBE0',
    beamOpacity: 0.3,
    mobileBeamOpacity: 0.26,
    igniteAt: 0.62,
    maxIntensity: 48,
    mobileLight: false,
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
    float bottomFade = smoothstep(0.0, 0.48, vUv.y);
    float axial = topFade * bottomFade;

    // Subtle atmospheric studio haze waves drifting down the cone
    float haze = 0.88 + 0.12 * sin(vUv.y * 8.0 - uTime * 0.55) * cos(vUv.x * 6.2831 + uTime * 0.2);

    float alpha = edgeSoftness * axial * haze * uOpacity * uIntensity;
    gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 0.52));
  }
`

interface VolumetricBeamProps {
  config: SpotConfig
  elapsedRef: React.MutableRefObject<number>
  isMobile: boolean
}

function VolumetricBeam({ config, elapsedRef, isMobile }: VolumetricBeamProps) {
  const spotRef = useRef<THREE.SpotLight>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  const spotPosition = isMobile ? config.mobilePosition : config.position
  const spotTarget = isMobile ? config.mobileTarget : config.target
  const targetBeamOpacity = isMobile ? config.mobileBeamOpacity : config.beamOpacity

  const targetObject = useMemo(() => {
    const obj = new THREE.Object3D()
    obj.position.set(spotTarget[0], spotTarget[1], spotTarget[2])
    return obj
  }, [spotTarget])

  const { beamPosition, beamQuaternion, coneLength } = useMemo(() => {
    const start = new THREE.Vector3(...spotPosition)
    const end = new THREE.Vector3(...spotTarget)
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
  }, [spotPosition, spotTarget])

  const initialUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(config.color) },
      uIntensity: { value: 0 },
      uTime: { value: 0 },
      uOpacity: { value: targetBeamOpacity },
    }),
    [config.color, targetBeamOpacity]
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
      mat.uniforms.uOpacity.value = targetBeamOpacity
    }

    if (spotRef.current) {
      spotRef.current.intensity = config.maxIntensity * level * gentleBreathe
    }
  })

  // Reduce geometry segments & extra PBR light calculations on mobile GPUs
  const housingSegments = isMobile ? 10 : 16
  const coneSegments = isMobile ? 20 : 40
  const shouldMountSpotLight = !isMobile || config.mobileLight

  return (
    <group>
      {shouldMountSpotLight && (
        <>
          <primitive object={targetObject} />
          <spotLight
            ref={spotRef}
            position={spotPosition}
            color={config.color}
            angle={isMobile ? 0.54 : 0.44}
            penumbra={0.85}
            distance={16}
            decay={1.45}
            intensity={0}
          />
        </>
      )}

      <mesh position={spotPosition}>
        <cylinderGeometry args={[0.14, 0.24, 0.28, housingSegments]} />
        <meshStandardMaterial color="#141414" roughness={0.6} metalness={0.8} />
      </mesh>
      <mesh
        position={[spotPosition[0], spotPosition[1] - 0.15, spotPosition[2]]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <circleGeometry args={[0.14, housingSegments]} />
        <meshBasicMaterial color={config.color} transparent opacity={0.75} />
      </mesh>

      <mesh position={beamPosition} quaternion={beamQuaternion}>
        <cylinderGeometry
          args={[0.16, isMobile ? 1.95 : 2.35, coneLength, coneSegments, 1, true]}
        />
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

function StudioDust({
  elapsedRef,
  isMobile,
}: {
  elapsedRef: React.MutableRefObject<number>
  isMobile: boolean
}) {
  const pointsRef = useRef<THREE.Points>(null)
  const materialRef = useRef<THREE.PointsMaterial>(null)

  const positions = useMemo(() => {
    const count = isMobile ? 28 : 90
    const arr = new Float32Array(count * 3)
    const spreadX = isMobile ? 5.2 : 9.5
    for (let i = 0; i < count; i++) {
      const seedA = Math.sin(i * 12.9898) * 43758.5453
      const seedB = Math.sin(i * 78.233) * 43758.5453
      const seedC = Math.sin(i * 45.164) * 43758.5453
      const randA = seedA - Math.floor(seedA)
      const randB = seedB - Math.floor(seedB)
      const randC = seedC - Math.floor(seedC)

      arr[i * 3] = (randA - 0.5) * spreadX
      arr[i * 3 + 1] = randB * 5.2 - 1.4
      arr[i * 3 + 2] = (randC - 0.5) * 4.0
    }
    return arr
  }, [isMobile])

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.08) * 0.08
      pointsRef.current.position.y = Math.sin(clock.elapsedTime * 0.25) * 0.08
    }
    if (materialRef.current) {
      const reveal = Math.min(1, Math.max(0, (elapsedRef.current - 0.7) / 1.0))
      materialRef.current.opacity = (isMobile ? 0.22 : 0.22) * reveal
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
        size={isMobile ? 0.036 : 0.032}
        sizeAttenuation
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function StudioRig({
  isMobile,
  onLightingReady,
}: {
  isMobile: boolean
  onLightingReady?: () => void
}) {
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
      // Smoothly pull stage deeper on mobile portrait screens without tearing down WebGL
      const targetZ = isMobile ? -1.8 : 0
      const targetY = isMobile ? -0.15 : 0
      rigGroupRef.current.position.z = THREE.MathUtils.lerp(
        rigGroupRef.current.position.z,
        targetZ,
        0.12
      )
      rigGroupRef.current.position.y = THREE.MathUtils.lerp(
        rigGroupRef.current.position.y,
        targetY,
        0.12
      )

      // Subtle pointer parallax only on desktop pointer devices
      const targetRotY = isMobile ? 0 : -state.pointer.x * 0.045
      const targetRotX = isMobile ? 0 : state.pointer.y * 0.02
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
      <fog attach="fog" args={['#080808', 6, 20]} />

      <ambientLight intensity={0.08} color="#1a1a1a" />

      <group ref={rigGroupRef}>
        {STUDIO_SPOTS.map((spot) => (
          <VolumetricBeam
            key={spot.id}
            config={spot}
            elapsedRef={elapsedRef}
            isMobile={isMobile}
          />
        ))}

        <StudioDust elapsedRef={elapsedRef} isMobile={isMobile} />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.75, 0]}>
          <planeGeometry args={[30, 22]} />
          <meshStandardMaterial color="#121212" roughness={0.68} metalness={0.28} />
        </mesh>
      </group>
    </>
  )
}

export default function VolumetricStudioCanvas({
  isVisible,
  isMobile,
  onLightingReady,
  onContextLost,
}: {
  isVisible: boolean
  isMobile: boolean
  onLightingReady?: () => void
  onContextLost?: () => void
}) {
  return (
    <Canvas
      className="h-full w-full"
      dpr={isMobile ? [1, 1] : [1, 1.5]}
      frameloop={isVisible ? 'always' : 'never'}
      camera={{
        position: [0, 1.55, 8.2],
        fov: 45,
        near: 0.1,
        far: 45,
      }}
      gl={{
        antialias: !isMobile,
        alpha: false,
        stencil: false,
        powerPreference: isMobile ? 'low-power' : 'high-performance',
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          'webglcontextlost',
          (event) => {
            event.preventDefault()
            onContextLost?.()
          },
          { once: true }
        )
      }}
    >
      <StudioRig isMobile={isMobile} onLightingReady={onLightingReady} />
    </Canvas>
  )
}
