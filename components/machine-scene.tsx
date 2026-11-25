'use client'

import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Html, OrbitControls } from '@react-three/drei'
import { Component, Suspense, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Machine({ severity }: { severity: number }) {
  const spindle = useRef<THREE.Group>(null)
  const beacon = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (spindle.current) spindle.current.rotation.y = state.clock.elapsedTime * (severity > 0.7 ? 5 : 1.6)
    if (beacon.current) {
      const material = beacon.current.material as THREE.MeshStandardMaterial
      material.emissiveIntensity = 0.55 + Math.sin(state.clock.elapsedTime * 5) * 0.35
    }
  })
  const shell = '#26343a'
  return (
    <group position={[0, -0.4, 0]}>
      <mesh position={[0, -0.18, 0]} castShadow receiveShadow><boxGeometry args={[3.5, 0.32, 2.2]} /><meshStandardMaterial color="#35474b" metalness={0.72} roughness={0.3} /></mesh>
      <mesh position={[0, 1.18, 0]} castShadow><boxGeometry args={[2.75, 2.42, 1.72]} /><meshStandardMaterial color={shell} metalness={0.55} roughness={0.3} /></mesh>
      <mesh position={[0, 1.16, 0.88]}><boxGeometry args={[2.25, 1.62, 0.08]} /><meshStandardMaterial color="#183139" metalness={0.32} roughness={0.18} /></mesh>
      <mesh position={[0, 1.16, 0.94]}><boxGeometry args={[1.91, 1.34, 0.035]} /><meshStandardMaterial color="#10232a" transparent opacity={0.72} roughness={0.12} /></mesh>
      <mesh position={[-0.2, 1.45, 0.5]} castShadow><boxGeometry args={[0.24, 0.28, 0.24]} /><meshStandardMaterial color="#8ba1a0" metalness={0.9} /></mesh>
      <group ref={spindle} position={[-0.2, 1.18, 0.34]}>
        <mesh castShadow><cylinderGeometry args={[0.14, 0.14, 0.48, 24]} /><meshStandardMaterial color="#b7c2be" metalness={0.94} roughness={0.19} /></mesh>
        <mesh position={[0, -0.35, 0]} castShadow><coneGeometry args={[0.12, 0.35, 20]} /><meshStandardMaterial color="#d0b87a" metalness={0.85} roughness={0.2} /></mesh>
      </group>
      <mesh position={[0.36, 0.2, 0.52]} castShadow><boxGeometry args={[1.24, 0.12, 0.78]} /><meshStandardMaterial color="#586766" metalness={0.8} roughness={0.26} /></mesh>
      <mesh position={[0.36, 0.36, 0.54]} castShadow><boxGeometry args={[0.16, 0.2, 0.16]} /><meshStandardMaterial color="#d9ad5c" metalness={0.76} /></mesh>
      <mesh position={[0, 2.53, 0]} castShadow><boxGeometry args={[2.86, 0.16, 1.82]} /><meshStandardMaterial color="#34474a" metalness={0.7} /></mesh>
      {[-1.27, 1.27].map((x) => <mesh key={x} position={[x, 1.18, 0.99]}><boxGeometry args={[0.09, 2.05, 0.08]} /><meshStandardMaterial color="#d2a858" metalness={0.42} emissive="#af7b30" emissiveIntensity={0.12} /></mesh>)}
      <mesh position={[1.18, 2.77, 0]} castShadow><cylinderGeometry args={[0.16, 0.16, 0.28, 20]} /><meshStandardMaterial color="#56686a" metalness={0.64} /></mesh>
      <mesh ref={beacon} position={[1.18, 2.99, 0]}><sphereGeometry args={[0.13, 20, 16]} /><meshStandardMaterial color={severity > 0.72 ? '#f05a52' : severity > 0.42 ? '#e9a83a' : '#4fd3bd'} emissive={severity > 0.72 ? '#f05a52' : severity > 0.42 ? '#e9a83a' : '#4fd3bd'} emissiveIntensity={0.8} /></mesh>
      <mesh position={[0, -0.43, 0]} receiveShadow><boxGeometry args={[4.1, 0.12, 2.8]} /><meshStandardMaterial color="#192326" metalness={0.32} roughness={0.62} /></mesh>
      {[-1.35, 1.35].map((x) => [-0.72, 0.72].map((z) => <mesh key={`${x}-${z}`} position={[x, -0.33, z]}><boxGeometry args={[0.24, 0.22, 0.25]} /><meshStandardMaterial color="#11191b" metalness={0.55} /></mesh>))}
    </group>
  )
}

function PrinterModel({ severity }: { severity: number }) {
  const carriage = useRef<THREE.Group>(null)
  const nozzle = useRef<THREE.Group>(null)
  const beacon = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (carriage.current) carriage.current.position.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.48
    if (nozzle.current) nozzle.current.position.y = 1.18 + Math.sin(state.clock.elapsedTime * 1.2) * 0.025
    if (beacon.current) (beacon.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 5) * 0.3
  })
  const accent = severity > 0.72 ? '#f05a52' : severity > 0.42 ? '#e9a83a' : '#4fd3bd'
  return <group position={[0, -0.25, 0]}>
    <mesh position={[0, 1.45, 0]} castShadow><boxGeometry args={[2.5, 0.15, 1.9]} /><meshStandardMaterial color="#425451" metalness={0.68} roughness={0.3} /></mesh>
    {[-1.08, 1.08].map((x) => <mesh key={x} position={[x, 0.78, 0]} castShadow><boxGeometry args={[0.13, 1.38, 0.13]} /><meshStandardMaterial color="#9daaa4" metalness={0.85} roughness={0.25} /></mesh>)}
    {[-0.95, 0.95].map((z) => <mesh key={z} position={[0, 1.45, z]}><boxGeometry args={[2.28, 0.13, 0.12]} /><meshStandardMaterial color="#73847d" metalness={0.75} /></mesh>)}
    <mesh position={[0, 0.16, 0]} castShadow><boxGeometry args={[1.78, 0.24, 1.28]} /><meshStandardMaterial color="#344743" metalness={0.6} /></mesh>
    <mesh position={[0, 0.34, 0]} castShadow><boxGeometry args={[0.82, 0.12, 0.82]} /><meshStandardMaterial color="#d4a954" metalness={0.7} /></mesh>
    <group ref={carriage} position={[0, 1.1, 0]}>
      <mesh castShadow><boxGeometry args={[0.5, 0.28, 0.42]} /><meshStandardMaterial color="#d6dfd8" metalness={0.78} roughness={0.22} /></mesh>
      <group ref={nozzle} position={[0, -0.17, 0]}><mesh castShadow><cylinderGeometry args={[0.105, 0.045, 0.25, 18]} /><meshStandardMaterial color="#dca84e" metalness={0.88} roughness={0.18} /></mesh><mesh position={[0, -0.16, 0]}><coneGeometry args={[0.045, 0.12, 14]} /><meshStandardMaterial color="#edc373" metalness={0.82} /></mesh></group>
    </group>
    <mesh position={[0.62, 1.32, -0.55]} castShadow><cylinderGeometry args={[0.17, 0.17, 0.5, 24]} /><meshStandardMaterial color="#d9dfd9" metalness={0.84} roughness={0.2} /></mesh>
    <mesh ref={beacon} position={[0.92, 1.65, -0.55]}><sphereGeometry args={[0.12, 18, 16]} /><meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.8} /></mesh>
    <mesh position={[0, -0.05, 0]}><boxGeometry args={[2.9, 0.12, 2.3]} /><meshStandardMaterial color="#192326" metalness={0.3} /></mesh>
  </group>
}

function ThermalCloud({ severity, printer }: { severity: number; printer: boolean }) {
  const points = useMemo(() => {
    const positions: number[] = []
    const colors: number[] = []
    const hot = new THREE.Color('#f06d58')
    const warm = new THREE.Color('#e9ae54')
    const cool = new THREE.Color('#56d5c2')
    for (let i = 0; i < 190; i++) {
      const angle = i * 2.399
      const radius = 0.42 + (i % 17) * 0.052
      const center = printer ? new THREE.Vector3(0, 1.02, 0.72) : new THREE.Vector3(-0.2, 1.15, 1.16)
      positions.push(center.x + Math.cos(angle) * radius, center.y + Math.sin(angle * 1.7) * radius * 0.8, center.z + Math.sin(angle) * radius)
      const color = i / 190 < severity ? hot : i / 190 < severity + 0.24 ? warm : cool
      colors.push(color.r, color.g, color.b)
    }
    return { positions: new Float32Array(positions), colors: new Float32Array(colors) }
  }, [severity, printer])
  const ref = useRef<THREE.Points>(null)
  useFrame((state) => { if (ref.current) ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.22) * 0.12 })
  return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[points.positions, 3]} /><bufferAttribute attach="attributes-color" args={[points.colors, 3]} /></bufferGeometry><pointsMaterial size={0.047} vertexColors transparent opacity={0.82} sizeAttenuation /></points>
}

class SceneErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function CSSMachine({ severity }: { severity: number }) {
  const [rotation, setRotation] = useState(-24)
  const [drag, setDrag] = useState<number | null>(null)
  const accent = severity > .72 ? '#ed6c62' : severity > .42 ? '#dfa957' : '#5ad5bf'
  return <div className="css-machine-stage" onPointerDown={e => { setDrag(e.clientX); e.currentTarget.setPointerCapture(e.pointerId) }} onPointerMove={e => { if (drag !== null) { setRotation(r => r + (e.clientX - drag) * .7); setDrag(e.clientX) } }} onPointerUp={() => setDrag(null)} role="img" aria-label="Interactive 3D CNC machine model. Drag to rotate the model.">
    <div className="css-machine-shadow"/><div className="css-machine" style={{ transform: `rotateX(8deg) rotateY(${rotation}deg)` }}>
      <div className="css-machine-top"/><div className="css-machine-side"/><div className="css-machine-front"><div className="css-machine-window"><div className="css-spindle"/><div className="css-table"><i/></div><div className="css-chip"/></div><div className="css-machine-panel"><i/><i/><i/></div><div className="css-machine-trim"/><div className="css-machine-vent"/></div>
      <div className="css-machine-beacon" style={{ background: accent, boxShadow: `0 0 14px ${accent}` }}/><div className="css-machine-base"/><div className="css-machine-foot left"/><div className="css-machine-foot right"/>
    </div><div className="css-model-grid"/>
  </div>
}

function CSSPrinter({ severity }: { severity: number }) {
  const [rotation, setRotation] = useState(-24)
  const [drag, setDrag] = useState<number | null>(null)
  const accent = severity > .72 ? '#ed6c62' : severity > .42 ? '#dfa957' : '#5ad5bf'
  return <div className="css-machine-stage" onPointerDown={e => { setDrag(e.clientX); e.currentTarget.setPointerCapture(e.pointerId) }} onPointerMove={e => { if (drag !== null) { setRotation(r => r + (e.clientX - drag) * .7); setDrag(e.clientX) } }} onPointerUp={() => setDrag(null)} role="img" aria-label="Interactive 3D FDM printer model. Drag to rotate the model.">
    <div className="css-machine-shadow"/><div className="css-printer" style={{ transform: `rotateX(8deg) rotateY(${rotation}deg)` }}>
      <div className="css-printer-frame"/><div className="css-printer-bed"/><div className="css-printer-plate"/>
      <div className="css-printer-top-rail"/><div className="css-printer-side-rail left"/><div className="css-printer-side-rail right"/>
      <div className="css-printer-carriage"><div className="css-printer-hotend"/><div className="css-printer-nozzle"/></div>
      <div className="css-printer-spool"><i/></div><div className="css-printer-beacon" style={{ background: accent, boxShadow: `0 0 14px ${accent}` }}/>
      {Array.from({ length: 18 }, (_, i) => <i key={i} className="css-printer-heat" style={{ left: `${24 + (i * 37) % 54}%`, top: `${32 + (i * 23) % 40}%`, background: i / 18 < severity ? '#ed6c62' : '#dfa957' }}/>) }
    </div><div className="css-model-grid"/>
  </div>
}

export default function MachineScene({ severity, assetType = 'CNC' }: { severity: number; assetType?: 'CNC' | 'FDM' }) {
  const printer = assetType === 'FDM'
  return <div className="scene-wrap" aria-label={`Interactive 3D ${printer ? 'FDM printer extruder' : 'CNC mill spindle'} model. Drag to rotate and scroll to zoom.`}>
    <SceneErrorBoundary fallback={printer ? <CSSPrinter severity={severity} /> : <CSSMachine severity={severity} />}>
      <Canvas shadows camera={{ position: [5, 3.8, 6], fov: 35 }} dpr={[1, 1.5]}>
        <color attach="background" args={['#141b1d']} />
        <fog attach="fog" args={['#141b1d', 10, 18]} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 7, 4]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} />
        <pointLight position={[-3, 2, 1]} color="#53cfbc" intensity={1.4} />
        <Suspense fallback={<Html center><span className="scene-loading">Loading model…</span></Html>}>
          {printer ? <PrinterModel severity={severity} /> : <Machine severity={severity} />}
          <ThermalCloud severity={severity} printer={printer} />
          <ContactShadows position={[0, -0.42, 0]} opacity={0.38} scale={8} blur={2.5} far={3} />
          <Environment preset="warehouse" />
        </Suspense>
        <OrbitControls enablePan={false} minDistance={4} maxDistance={10} minPolarAngle={0.55} maxPolarAngle={1.55} target={[0, 1, 0]} />
      </Canvas>
    </SceneErrorBoundary>
    <div className="scene-label"><span className="live-dot" /> LIVE MODEL <span className="scene-divider">/</span> {printer ? 'FDM EXTRUDER' : 'CNC SPINDLE'}</div>
    <div className="scene-hint">DRAG TO ROTATE <span>·</span> SCROLL TO ZOOM</div>
  </div>
}
