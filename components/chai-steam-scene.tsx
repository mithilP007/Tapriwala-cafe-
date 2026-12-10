'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import Image from 'next/image'
import { Component, useEffect, useMemo, useRef, useState } from 'react'
import type { ComponentRef, ReactNode } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { Color, DoubleSide, QuadraticBezierCurve3, TubeGeometry, Vector3 } from 'three'
import type { Group, Mesh, MeshStandardMaterial, Points } from 'three'

function RisingSteam({ active }: { active: boolean }) {
  const pointsRef = useRef<Points>(null)
  const count = 220

  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        phase: (index / count) * 2.2,
        radial: ((index * 37) % 100) / 100,
        angle: ((index * 137.5) % 360) * (Math.PI / 180),
        speed: 0.14 + (((index * 19) % 100) / 100) * 0.08,
        swirl: 0.7 + (((index * 53) % 100) / 100) * 0.8,
      })),
    [],
  )

  const positions = useMemo(() => new Float32Array(count * 3), [])
  const alphas = useMemo(() => new Float32Array(count), [])
  const uniforms = useMemo(() => ({ uColor: { value: new Color('#FFF5E9') } }), [])

  useFrame(({ clock }) => {
    const geometry = pointsRef.current?.geometry
    const posAttr = geometry?.attributes.position
    const alphaAttr = geometry?.attributes.alpha
    if (!posAttr || !alphaAttr) return

    const elapsed = active ? clock.elapsedTime : 0.4
    for (let i = 0; i < count; i += 1) {
      const seed = seeds[i]
      const age = (seed.phase + elapsed * seed.speed) % 2.2
      const progress = age / 2.2
      const radius = 0.05 + progress * 0.34 + seed.radial * 0.06
      const curl = elapsed * seed.swirl + progress * 4.5 + seed.angle
      const fadeIn = Math.min(1, progress / 0.15)
      const fadeOut = Math.pow(Math.max(0, 1 - progress), 1.45)

      positions[i * 3] = Math.cos(curl) * radius + Math.sin(elapsed * 0.6 + seed.phase) * 0.06 * progress
      positions[i * 3 + 1] = 0.44 + progress * 1.85
      positions[i * 3 + 2] = Math.sin(curl) * radius * 0.72
      alphas[i] = fadeIn * fadeOut * (0.2 + seed.radial * 0.24)
    }

    posAttr.needsUpdate = true
    alphaAttr.needsUpdate = true
  })

  return (
    <points ref={pointsRef} position={[0, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-alpha" args={[alphas, 1]} />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        transparent
        depthWrite={false}
        vertexShader={`
          attribute float alpha;
          varying float vAlpha;
          void main() {
            vAlpha = alpha;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = (0.16 + alpha * 0.24) * (150.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          uniform vec3 uColor;
          varying float vAlpha;
          void main() {
            float dist = distance(gl_PointCoord, vec2(0.5));
            float soft = 1.0 - smoothstep(0.05, 0.5, dist);
            gl_FragColor = vec4(uColor, vAlpha * soft * soft);
          }
        `}
      />
    </points>
  )
}

function FlutedChaiGlass({ active }: { active: boolean }) {
  const groupRef = useRef<Group>(null)
  const rippleRef = useRef<Mesh>(null)
  const fluteAngles = useMemo(() => Array.from({ length: 14 }, (_, i) => (i / 14) * Math.PI * 2), [])

  useFrame(({ clock }) => {
    if (!active) return
    const t = clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.22) * 0.08
    }
    if (rippleRef.current) {
      const pulse = (t * 0.85) % 1
      const scale = 0.28 + pulse * 0.68
      rippleRef.current.scale.set(scale, scale, 1)
      const mat = rippleRef.current.material as MeshStandardMaterial
      mat.opacity = (1 - pulse) * 0.45
    }
  })

  return (
    <group ref={groupRef} position={[0.18, -0.22, 0]}>
      {/* Wooden coaster */}
      <mesh position={[0, -0.92, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.08, 1.12, 0.14, 48]} />
        <meshStandardMaterial color="#5A3318" roughness={0.62} metalness={0.04} />
      </mesh>
      <mesh position={[0, -0.84, 0]}>
        <cylinderGeometry args={[0.96, 0.96, 0.02, 48]} />
        <meshStandardMaterial color="#8A542B" roughness={0.58} />
      </mesh>

      {/* Glass base */}
      <mesh position={[0, -0.77, 0]} castShadow>
        <cylinderGeometry args={[0.47, 0.45, 0.1, 48]} />
        <meshStandardMaterial color="#FFF5E9" roughness={0.14} metalness={0.08} transparent opacity={0.48} />
      </mesh>

      {/* Masala chai liquid */}
      <mesh position={[0, -0.18, 0]} castShadow>
        <cylinderGeometry args={[0.535, 0.43, 1.12, 48]} />
        <meshStandardMaterial color="#B9753E" roughness={0.34} metalness={0.03} />
      </mesh>

      {/* Creamy chai froth top */}
      <mesh position={[0, 0.385, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.53, 48]} />
        <meshStandardMaterial color="#D6995C" roughness={0.38} />
      </mesh>

      {/* Animated pour ripple */}
      <mesh ref={rippleRef} position={[-0.08, 0.392, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.12, 0.17, 36]} />
        <meshStandardMaterial color="#FFF5E9" transparent opacity={0.35} roughness={0.3} />
      </mesh>

      {/* Outer glass shell */}
      <mesh position={[0, 0.02, 0]} castShadow>
        <cylinderGeometry args={[0.59, 0.475, 1.62, 48, 1, true]} />
        <meshStandardMaterial
          color="#FFF8F0"
          roughness={0.08}
          metalness={0.14}
          transparent
          opacity={0.32}
          side={DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Glass flutes (cutting chai ribs) */}
      {fluteAngles.map((angle) => {
        const radius = 0.515
        return (
          <mesh
            key={angle}
            position={[Math.cos(angle) * radius, -0.06, Math.sin(angle) * radius]}
            rotation={[0, -angle, 0]}
          >
            <cylinderGeometry args={[0.028, 0.022, 1.32, 8]} />
            <meshStandardMaterial
              color="#FFF5E9"
              roughness={0.1}
              metalness={0.15}
              transparent
              opacity={0.22}
              depthWrite={false}
            />
          </mesh>
        )
      })}

      {/* Smooth glass rim */}
      <mesh position={[0, 0.83, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.585, 0.026, 12, 48]} />
        <meshStandardMaterial color="#FFF5E9" roughness={0.08} metalness={0.15} transparent opacity={0.62} />
      </mesh>

      <RisingSteam active={active} />
    </group>
  )
}

function PouringTeapot({ active }: { active: boolean }) {
  const teapotRef = useRef<Group>(null)
  const streamMatRef = useRef<MeshStandardMaterial>(null)

  const streamGeometry = useMemo(() => {
    const curve = new QuadraticBezierCurve3(
      new Vector3(-0.78, 0.92, 0.02),
      new Vector3(-0.18, 0.82, 0.02),
      new Vector3(0.08, 0.16, 0.02),
    )
    return new TubeGeometry(curve, 28, 0.036, 12, false)
  }, [])

  useEffect(() => () => streamGeometry.dispose(), [streamGeometry])

  useFrame(({ clock }) => {
    if (!active) return
    const t = clock.elapsedTime
    if (teapotRef.current) {
      teapotRef.current.rotation.z = -0.34 + Math.sin(t * 0.9) * 0.045
      teapotRef.current.position.y = 1.1 + Math.sin(t * 1.1) * 0.035
    }
    if (streamMatRef.current) {
      streamMatRef.current.opacity = 0.72 + Math.sin(t * 5.2) * 0.12
    }
  })

  return (
    <>
      <group ref={teapotRef} position={[-1.34, 1.1, 0]} rotation={[0, 0, -0.34]}>
        {/* Terracotta pot body */}
        <mesh castShadow receiveShadow scale={[0.56, 0.44, 0.48]}>
          <sphereGeometry args={[1, 36, 28]} />
          <meshStandardMaterial color="#8E4722" roughness={0.44} metalness={0.08} />
        </mesh>
        {/* Brass collar & lid knob */}
        <mesh position={[0, 0.4, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.28, 0.11, 28]} />
          <meshStandardMaterial color="#E9AA16" roughness={0.26} metalness={0.55} />
        </mesh>
        <mesh position={[0, 0.5, 0]} castShadow>
          <sphereGeometry args={[0.095, 20, 16]} />
          <meshStandardMaterial color="#E9AA16" roughness={0.22} metalness={0.6} />
        </mesh>
        {/* Spout */}
        <mesh position={[0.5, 0.08, 0]} rotation={[0, 0, -1.2]} castShadow>
          <cylinderGeometry args={[0.045, 0.11, 0.48, 20]} />
          <meshStandardMaterial color="#8E4722" roughness={0.44} metalness={0.08} />
        </mesh>
        {/* Handle */}
        <mesh position={[-0.54, 0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.24, 0.055, 14, 32, Math.PI * 1.38]} />
          <meshStandardMaterial color="#4C2912" roughness={0.42} metalness={0.1} />
        </mesh>
      </group>

      {/* Curved pouring chai stream */}
      <mesh geometry={streamGeometry} castShadow>
        <meshStandardMaterial
          ref={streamMatRef}
          color="#C98344"
          roughness={0.22}
          metalness={0.04}
          transparent
          opacity={0.78}
        />
      </mesh>
    </>
  )
}

function FloatingIngredients({ active }: { active: boolean }) {
  const groupRef = useRef<Group>(null)

  useFrame(({ clock }) => {
    if (!active || !groupRef.current) return
    const t = clock.elapsedTime
    groupRef.current.rotation.y = Math.sin(t * 0.35) * 0.22
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.05
  })

  return (
    <group ref={groupRef}>
      {/* Cinnamon stick */}
      <mesh position={[1.22, 0.05, 0.34]} rotation={[0.4, 0.3, -0.62]} castShadow>
        <cylinderGeometry args={[0.065, 0.06, 0.62, 16]} />
        <meshStandardMaterial color="#73391B" roughness={0.75} />
      </mesh>
      {/* Green cardamom pods */}
      <mesh position={[-0.92, -0.45, 0.56]} rotation={[0.3, 0.4, 0.7]} scale={[0.13, 0.085, 0.085]} castShadow>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#788E45" roughness={0.58} />
      </mesh>
      <mesh position={[1.05, 0.66, -0.18]} rotation={[-0.2, 0.7, 0.4]} scale={[0.11, 0.075, 0.075]} castShadow>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#869D4F" roughness={0.58} />
      </mesh>
      {/* Tea leaves */}
      <mesh position={[1.18, 0.42, 0.22]} rotation={[0.35, 0.4, -0.45]} scale={[0.24, 0.09, 0.025]} castShadow>
        <sphereGeometry args={[1, 16, 10]} />
        <meshStandardMaterial color="#58732F" roughness={0.52} />
      </mesh>
      <mesh position={[-0.78, 0.12, 0.64]} rotation={[-0.2, -0.4, 0.52]} scale={[0.2, 0.08, 0.022]} castShadow>
        <sphereGeometry args={[1, 16, 10]} />
        <meshStandardMaterial color="#678238" roughness={0.52} />
      </mesh>
      <mesh position={[0.72, -0.58, 0.68]} rotation={[0.45, 0.2, -0.3]} scale={[0.18, 0.075, 0.022]} castShadow>
        <sphereGeometry args={[1, 16, 10]} />
        <meshStandardMaterial color="#4C2912" roughness={0.68} />
      </mesh>
    </group>
  )
}

class SceneErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export function ChaiSteamScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null)
  const [motionEnabled, setMotionEnabled] = useState(true)
  const [isVisible, setIsVisible] = useState(true)
  const [pageVisible, setPageVisible] = useState(true)
  const [webglReady, setWebglReady] = useState(false)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setMotionEnabled(!motionQuery.matches)
    const onMotionChange = (event: MediaQueryListEvent) => setMotionEnabled(!event.matches)
    motionQuery.addEventListener('change', onMotionChange)

    const onVisibilityChange = () => setPageVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVisibilityChange)

    let hasWebgl = false
    try {
      const probe = document.createElement('canvas')
      const gl = probe.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ?? probe.getContext('webgl')
      hasWebgl = Boolean(gl)
    } catch {
      hasWebgl = false
    }
    setWebglReady(hasWebgl)

    return () => {
      motionQuery.removeEventListener('change', onMotionChange)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  useEffect(() => {
    const node = containerRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? true)
      },
      { threshold: 0.08 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const active = motionEnabled && isVisible && pageVisible

  const fallback = (
    <div className="chai-scene-fallback">
      <Image
        className="hero-product-image"
        src="/tapriwala-chai-hero.webp"
        alt="A freshly brewed glass of Indian chai with rising steam"
        fill
        sizes="(max-width: 760px) 100vw, 60vw"
      />
    </div>
  )

  return (
    <div ref={containerRef} className="chai-scene chai-scene-experience">
      <div
        className="chai-scene-canvas-wrap"
        role="img"
        aria-label="Interactive 3D chai scene with fluted glass, rising steam, pouring teapot and floating spices"
      >
        {webglReady ? (
          <SceneErrorBoundary fallback={fallback}>
            <Canvas
              frameloop={active ? 'always' : 'demand'}
              camera={{ position: [0.25, 0.38, 6.2], fov: 36 }}
              dpr={[1, 1.5]}
              shadows
              gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
            >
              <ambientLight intensity={1.55} color="#FFF5E9" />
              <directionalLight position={[-3.2, 4.5, 4.8]} intensity={2.9} color="#FFF8EC" castShadow />
              <pointLight position={[2.8, 1.2, 1.8]} color="#E9AA16" intensity={2.2} />
              <pointLight position={[-2.2, -1.2, 2.2]} color="#FFF5E9" intensity={0.9} />
              <FlutedChaiGlass active={active} />
              <PouringTeapot active={active} />
              <FloatingIngredients active={active} />
              <OrbitControls
                ref={controlsRef}
                enablePan={false}
                enableZoom={false}
                minPolarAngle={Math.PI / 2.6}
                maxPolarAngle={Math.PI / 1.75}
                minAzimuthAngle={-Math.PI / 3}
                maxAzimuthAngle={Math.PI / 3}
              />
            </Canvas>
          </SceneErrorBoundary>
        ) : (
          fallback
        )}
      </div>

      {webglReady && (
        <div className="tea-scene-controls" aria-label="3D scene controls">
          <button
            type="button"
            className="scene-control-btn"
            onClick={() => setMotionEnabled((prev) => !prev)}
            aria-label={motionEnabled ? 'Pause 3D animation' : 'Play 3D animation'}
          >
            {motionEnabled ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            <span>{motionEnabled ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            className="scene-control-btn"
            onClick={() => controlsRef.current?.reset()}
            aria-label="Reset camera angle"
          >
            <RotateCcw aria-hidden="true" />
            <span>Reset view</span>
          </button>
        </div>
      )}
    </div>
  )
}
