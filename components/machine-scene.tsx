'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, ContactShadows } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

type Props = {
  severity?: number
  assetType?: string
}

function VendingMachine() {
  return (
    <group>
      <mesh>
        <boxGeometry args={[2, 3.6, 1.1]} />
        <meshStandardMaterial
          color="#26384d"
          metalness={0.65}
          roughness={0.3}
        />
      </mesh>

      <mesh position={[0, 0.5, 0.57]}>
        <boxGeometry args={[1.65, 2.1, 0.04]} />
        <meshStandardMaterial color="#071827" />
      </mesh>

      {[-0.5, 0, 0.5].map((x, i) => (
        <mesh key={i} position={[x, 0.5, 0.62]}>
          <boxGeometry args={[0.35, 1.5, 0.05]} />
          <meshStandardMaterial
            color={['#22d3ee', '#a78bfa', '#34d399'][i]}
            emissive="#123344"
          />
        </mesh>
      ))}

      <mesh position={[0, -1.1, 0.65]}>
        <boxGeometry args={[0.8, 0.35, 0.12]} />
        <meshStandardMaterial
          color="#0e7490"
          emissive="#0891b2"
          emissiveIntensity={0.6}
        />
      </mesh>

      <mesh position={[0.75, 0.5, 0.6]}>
        <boxGeometry args={[0.25, 0.7, 0.1]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>
    </group>
  )
}

function XeroxMachine() {
  const scanner = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (scanner.current) {
      scanner.current.position.x =
        Math.sin(clock.elapsedTime * 2) * 0.35
    }
  })

  return (
    <group>
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[2.4, 1.3, 1.5]} />
        <meshStandardMaterial
          color="#94a3b8"
          metalness={0.5}
          roughness={0.35}
        />
      </mesh>

      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[2.1, 0.25, 1.35]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      <mesh position={[0, 0.62, 0.1]}>
        <boxGeometry args={[1.8, 0.08, 1.1]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>

      <mesh ref={scanner} position={[0, 0.68, 0.1]}>
        <boxGeometry args={[0.08, 0.04, 0.8]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#06b6d4"
          emissiveIntensity={2}
        />
      </mesh>

      <mesh position={[0.5, -1.05, 0.5]}>
        <boxGeometry args={[1.2, 0.08, 0.8]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>

      <mesh position={[0, -0.2, 0.8]}>
        <boxGeometry args={[0.7, 0.3, 0.08]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
    </group>
  )
}

function ClassroomFan() {
  const blades = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (blades.current) {
      blades.current.rotation.y += delta * 5
    }
  })

  return (
    <group>
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 1.5, 24]} />
        <meshStandardMaterial
          color="#94a3b8"
          metalness={0.8}
        />
      </mesh>

      <mesh position={[0, 0.55, 0]}>
        <sphereGeometry args={[0.3, 24, 24]} />
        <meshStandardMaterial
          color="#cbd5e1"
          metalness={0.7}
        />
      </mesh>

      <group ref={blades} position={[0, 0.55, 0]}>
        {[0, 1, 2].map((i) => (
          <mesh
            key={i}
            rotation={[0, (i * Math.PI * 2) / 3, 0]}
          >
            <mesh position={[0.75, 0, 0]}>
              <boxGeometry args={[1.4, 0.1, 0.3]} />
              <meshStandardMaterial
                color="#38bdf8"
                metalness={0.7}
              />
            </mesh>
          </mesh>
        ))}
      </group>
    </group>
  )
}

export default function MachineScene({
  assetType = 'Vending'
}: Props) {
  const type = assetType.toLowerCase()

  return (
    <div className="scene-wrap">
      <Canvas
        camera={{
          position: [0, 0, 8],
          fov: 50,
          near: 0.1,
          far: 100
        }}
        dpr={[1, 1.5]}
        style={{
          width: '100%',
          height: '100%'
        }}
      >
        <ambientLight intensity={0.9} />

        <directionalLight
          position={[5, 8, 5]}
          intensity={2}
          castShadow
        />

        <pointLight
          position={[-3, 2, 3]}
          color="#22d3ee"
          intensity={2}
        />

        <group scale={0.55} position={[0, -0.15, 0]}>
          {type.includes('xerox') || type.includes('printer') ? (
            <XeroxMachine />
          ) : type.includes('fan') ? (
            <ClassroomFan />
          ) : (
            <VendingMachine />
          )}
        </group>

        <ContactShadows
          position={[0, -1.2, 0]}
          opacity={0.4}
          scale={5}
          blur={2}
        />

        <OrbitControls
          enableZoom
          minDistance={5}
          maxDistance={12}
          autoRotate={false}
        />
      </Canvas>
    </div>
  )
}