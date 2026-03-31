import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { useSceneStore, getChapterAtProgress, interpolateProgress } from '../store/sceneStore'
import { lerp } from '../utils/math'

function lerpV3(out: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3, t: number) {
  out.set(
    lerp(a.x, b.x, t),
    lerp(a.y, b.y, t),
    lerp(a.z, b.z, t)
  )
  return out
}

function ModernTower({ position, floors, width, depth, hasCorner = false }: { position: [number, number, number], floors: number, width: number, depth: number, hasCorner?: boolean }) {
  const height = floors * 3.2
  const windowHeight = 2.4
  const windowSpacing = 3.2
  
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial 
          color="#f5f2eb" 
          roughness={0.5} 
          metalness={0.1}
        />
      </mesh>
      
      <mesh position={[0, height + 0.25, 0]}>
        <boxGeometry args={[width * 0.95, 0.5, depth * 0.95]} />
        <meshStandardMaterial color="#e8e5de" roughness={0.45} />
      </mesh>
      
      {[...Array(floors)].map((_, floor) => (
        <group key={floor} position={[0, 1.5 + floor * windowSpacing, 0]}>
          {[-1, 0, 1].map((colOffset) => {
            const xPos = colOffset * (width * 0.28)
            
            return (
              <group key={colOffset}>
                <mesh position={[xPos, 0, depth / 2 + 0.02]}>
                  <planeGeometry args={[width * 0.24, windowHeight]} />
                  <meshStandardMaterial
                    color="#2a4a5a"
                    emissive="#4a7a8a"
                    emissiveIntensity={0.4}
                    metalness={0.95}
                    roughness={0.05}
                  />
                </mesh>
                
                <mesh position={[xPos, 0, -depth / 2 - 0.02]} rotation={[0, Math.PI, 0]}>
                  <planeGeometry args={[width * 0.24, windowHeight]} />
                  <meshStandardMaterial
                    color="#2a4a5a"
                    emissive="#4a7a8a"
                    emissiveIntensity={0.4}
                    metalness={0.95}
                    roughness={0.05}
                  />
                </mesh>
                
                <mesh position={[width / 2 + 0.02, 0, xPos * 0.5]} rotation={[0, Math.PI / 2, 0]}>
                  <planeGeometry args={[depth * 0.24, windowHeight]} />
                  <meshStandardMaterial
                    color="#2a4a5a"
                    emissive="#4a7a8a"
                    emissiveIntensity={0.4}
                    metalness={0.95}
                    roughness={0.05}
                  />
                </mesh>
                
                <mesh position={[-width / 2 - 0.02, 0, xPos * 0.5]} rotation={[0, -Math.PI / 2, 0]}>
                  <planeGeometry args={[depth * 0.24, windowHeight]} />
                  <meshStandardMaterial
                    color="#2a4a5a"
                    emissive="#4a7a8a"
                    emissiveIntensity={0.4}
                    metalness={0.95}
                    roughness={0.05}
                  />
                </mesh>
              </group>
            )
          })}
        </group>
      ))}
      
      <mesh position={[0, 0.15, depth / 2 + 1]} castShadow receiveShadow>
        <boxGeometry args={[width * 0.5, 0.3, 2]} />
        <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.15} />
      </mesh>
      
      {hasCorner && (
        <group position={[width / 2, height / 2, depth / 2]}>
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[width * 0.5, height, depth * 0.5]} />
            <meshStandardMaterial color="#f5f2eb" roughness={0.5} metalness={0.1} />
          </mesh>
          
          {[...Array(floors)].map((_, floor) => (
            <group key={floor} position={[0, 1.5 + floor * windowSpacing, 0]}>
              <mesh position={[0, 0, depth * 0.25 + 0.02]}>
                <planeGeometry args={[width * 0.35, windowHeight]} />
                <meshStandardMaterial
                  color="#2a4a5a"
                  emissive="#4a7a8a"
                  emissiveIntensity={0.4}
                  metalness={0.95}
                  roughness={0.05}
                />
              </mesh>
              <mesh position={[0, 0, -depth * 0.25 - 0.02]} rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[width * 0.35, windowHeight]} />
                <meshStandardMaterial
                  color="#2a4a5a"
                  emissive="#4a7a8a"
                  emissiveIntensity={0.4}
                  metalness={0.95}
                  roughness={0.05}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </group>
  )
}

function GlassBuilding({ position, floors, width, depth }: { position: [number, number, number], floors: number, width: number, depth: number }) {
  const height = floors * 3.2
  
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial 
          color="#e8e5de" 
          roughness={0.4} 
          metalness={0.15}
        />
      </mesh>
      
      <mesh position={[0, height + 0.2, 0]}>
        <boxGeometry args={[width * 0.92, 0.4, depth * 0.92]} />
        <meshStandardMaterial color="#d4d0c8" roughness={0.35} />
      </mesh>
      
      {[...Array(floors)].map((_, floor) => {
        const isBalcony = floor % 2 === 0
        return (
          <group key={floor} position={[0, 1.5 + floor * 3.2, 0]}>
            {[...Array(Math.floor(width / 2.8))].map((_, col) => (
              <group key={col} position={[-width / 3 + col * 2.8, 0, 0]}>
                <mesh position={[0, 0, depth / 2 + 0.02]}>
                  <planeGeometry args={[2.2, 2.4]} />
                  <meshStandardMaterial
                    color="#3a5a6a"
                    emissive="#5a8aa8"
                    emissiveIntensity={0.35}
                    metalness={0.9}
                    roughness={0.08}
                    transparent
                    opacity={0.92}
                  />
                </mesh>
                
                <mesh position={[0, 0, -depth / 2 - 0.02]} rotation={[0, Math.PI, 0]}>
                  <planeGeometry args={[2.2, 2.4]} />
                  <meshStandardMaterial
                    color="#3a5a6a"
                    emissive="#5a8aa8"
                    emissiveIntensity={0.35}
                    metalness={0.9}
                    roughness={0.08}
                    transparent
                    opacity={0.92}
                  />
                </mesh>
                
                {isBalcony && (
                  <group position={[0, -1.4, depth / 2 + 1.2]}>
                    <mesh position={[0, 0, 0]} castShadow>
                      <boxGeometry args={[2.4, 0.08, 1.2]} />
                      <meshStandardMaterial color="#f5f2eb" roughness={0.5} />
                    </mesh>
                    <mesh position={[0, 0.8, 0.5]}>
                      <boxGeometry args={[2.4, 1.2, 0.05]} />
                      <meshStandardMaterial 
                        color="#d4af37" 
                        metalness={0.85} 
                        roughness={0.15}
                        transparent
                        opacity={0.6}
                      />
                    </mesh>
                  </group>
                )}
              </group>
            ))}
          </group>
        )
      })}
      
      <mesh position={[width / 2 + 0.15, 2, 0]}>
        <boxGeometry args={[0.3, 4, depth * 0.3]} />
        <meshStandardMaterial color="#c4c0b8" roughness={0.6} />
      </mesh>
    </group>
  )
}

function PremiumVilla({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[12, 5, 10]} />
        <meshStandardMaterial color="#f5f2eb" roughness={0.45} metalness={0.1} />
      </mesh>
      
      <mesh position={[0, 5.8, 0]} rotation={[0, 0, Math.PI / 4]}>
        <coneGeometry args={[7, 3, 4]} />
        <meshStandardMaterial color="#8b7355" roughness={0.75} />
      </mesh>
      
      <mesh position={[0, 2.5, 5.5]} castShadow>
        <boxGeometry args={[4, 5, 0.3]} />
        <meshStandardMaterial 
          color="#2a4a5a"
          emissive="#4a6a7a"
          emissiveIntensity={0.3}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      
      <mesh position={[4.1, 1.5, 0]} castShadow>
        <boxGeometry args={[2, 3, 3]} />
        <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.15} />
      </mesh>
      
      <mesh position={[0, 0.15, 7]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 4]} />
        <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {[-4, 4].map((x) => (
        <group key={x} position={[x, 3.5, 5.1]}>
          <mesh position={[0, 0, 0]}>
            <planeGeometry args={[1.5, 2.2]} />
            <meshStandardMaterial
              color="#3a5a6a"
              emissive="#5a8aa8"
              emissiveIntensity={0.3}
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function LuxuryClubhouse({ position }: { position: [number, number, number] }) {
  const domeRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (domeRef.current) {
      domeRef.current.rotation.y = state.clock.elapsedTime * 0.02
    }
  })
  
  return (
    <group position={position}>
      <mesh position={[0, 6, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[25, 30, 12, 32]} />
        <meshStandardMaterial color="#f5f2eb" roughness={0.35} metalness={0.15} />
      </mesh>
      
      <mesh position={[0, 13, 0]}>
        <cylinderGeometry args={[20, 22, 2, 32]} />
        <meshStandardMaterial color="#e8e5de" roughness={0.3} />
      </mesh>
      
      <mesh position={[0, 14.5, 0]}>
        <torusGeometry args={[18, 2, 16, 48]} />
        <meshStandardMaterial 
          color="#d4af37" 
          metalness={0.92} 
          roughness={0.12}
        />
      </mesh>
      
      <mesh ref={domeRef} position={[0, 18, 0]}>
        <sphereGeometry args={[10, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial 
          color="#d4af37" 
          metalness={0.88} 
          roughness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const angle = (i / 8) * Math.PI * 2
        const x = Math.cos(angle) * 22
        const z = Math.sin(angle) * 22
        return (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[0, 7, 0]} castShadow>
              <cylinderGeometry args={[1.5, 1.5, 14, 16]} />
              <meshStandardMaterial color="#f5f2eb" roughness={0.4} />
            </mesh>
            <mesh position={[0, 15, 0]}>
              <sphereGeometry args={[2, 16, 16]} />
              <meshStandardMaterial 
                color="#d4af37" 
                metalness={0.9} 
                roughness={0.1}
                emissive="#d4af37"
                emissiveIntensity={0.4}
              />
            </mesh>
          </group>
        )
      })}
      
      <pointLight position={[0, 14, 0]} intensity={4} color="#d4af37" distance={50} />
      <pointLight position={[0, 20, 0]} intensity={2} color="#ffffff" distance={40} />
    </group>
  )
}

function RealisticLake({ position, size }: { position: [number, number, number], size: [number, number] }) {
  const waterRef = useRef<THREE.Mesh>(null)
  
  useFrame((_, delta) => {
    if (waterRef.current) {
      waterRef.current.rotation.z += delta * 0.015
    }
  })
  
  return (
    <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={position} receiveShadow>
      <planeGeometry args={[size[0], size[1], 48, 48]} />
      <meshStandardMaterial
        color="#8ab4c7"
        transparent
        opacity={0.75}
        metalness={0.95}
        roughness={0.02}
      />
    </mesh>
  )
}

function RealTree({ position, scale = 1, variant = 0 }: { position: [number, number, number], scale?: number, variant?: number }) {
  const trunkHeight = 5 * scale
  
  const trunkColor = '#5d4e37'
  const foliageColor = variant === 0 ? '#2d4a35' : variant === 1 ? '#3a5545' : '#2a4030'
  const foliageColor2 = variant === 0 ? '#3a5a45' : variant === 1 ? '#4a6a55' : '#3a5040'
  
  return (
    <group position={position}>
      <mesh position={[0, trunkHeight / 2, 0]} castShadow>
        <cylinderGeometry args={[0.3 * scale, 0.4 * scale, trunkHeight, 8]} />
        <meshStandardMaterial color={trunkColor} roughness={0.9} />
      </mesh>
      
      <mesh position={[0, trunkHeight + 2 * scale, 0]} castShadow>
        <sphereGeometry args={[2.5 * scale, 12, 12]} />
        <meshStandardMaterial color={foliageColor} roughness={0.8} />
      </mesh>
      
      <mesh position={[0.8 * scale, trunkHeight + 3 * scale, 0.5 * scale]} castShadow>
        <sphereGeometry args={[1.8 * scale, 10, 10]} />
        <meshStandardMaterial color={foliageColor2} roughness={0.8} />
      </mesh>
      
      <mesh position={[-0.6 * scale, trunkHeight + 2.5 * scale, -0.4 * scale]} castShadow>
        <sphereGeometry args={[1.5 * scale, 10, 10]} />
        <meshStandardMaterial color={foliageColor} roughness={0.8} />
      </mesh>
    </group>
  )
}

function PineTree({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  const trunkHeight = 4 * scale
  
  return (
    <group position={position}>
      <mesh position={[0, trunkHeight / 2, 0]} castShadow>
        <cylinderGeometry args={[0.25 * scale, 0.35 * scale, trunkHeight, 8]} />
        <meshStandardMaterial color="#4a3f2f" roughness={0.9} />
      </mesh>
      
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, trunkHeight + i * 1.5 * scale, 0]} castShadow>
          <coneGeometry args={[2 - i * 0.4, 2 * scale, 8]} />
          <meshStandardMaterial color="#2d4a3a" roughness={0.75} />
        </mesh>
      ))}
    </group>
  )
}

function Bush({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.6 * scale, 0]} castShadow>
        <sphereGeometry args={[1.2 * scale, 8, 8]} />
        <meshStandardMaterial color="#2d4a35" roughness={0.85} />
      </mesh>
      <mesh position={[0.5 * scale, 0.4 * scale, 0.3 * scale]}>
        <sphereGeometry args={[0.8 * scale, 8, 8]} />
        <meshStandardMaterial color="#3a5a45" roughness={0.85} />
      </mesh>
    </group>
  )
}

function Fountain({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[6, 7, 1, 32]} />
        <meshStandardMaterial color="#e8e5de" roughness={0.35} />
      </mesh>
      
      <mesh position={[0, 1.8, 0]}>
        <cylinderGeometry args={[5, 6, 1.5, 32]} />
        <meshStandardMaterial color="#f5f2eb" roughness={0.3} />
      </mesh>
      
      <mesh position={[0, 4, 0]}>
        <cylinderGeometry args={[0.5, 0.8, 3, 12]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.15} />
      </mesh>
      
      <mesh position={[0, 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[5.2, 32]} />
        <meshStandardMaterial
          color="#d4af37"
          transparent
          opacity={0.5}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      
      <pointLight position={[0, 5, 0]} intensity={2} color="#d4af37" distance={18} />
    </group>
  )
}

function Gate({ position, rotation = 0 }: { position: [number, number, number], rotation?: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[-6, 4.5, 0]} castShadow>
        <boxGeometry args={[0.7, 9, 0.7]} />
        <meshStandardMaterial color="#d4af37" metalness={0.88} roughness={0.12} />
      </mesh>
      
      <mesh position={[6, 4.5, 0]} castShadow>
        <boxGeometry args={[0.7, 9, 0.7]} />
        <meshStandardMaterial color="#d4af37" metalness={0.88} roughness={0.12} />
      </mesh>
      
      <mesh position={[0, 8.5, 0]}>
        <boxGeometry args={[12.5, 1.4, 0.5]} />
        <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.15} />
      </mesh>
      
      <mesh position={[0, 9, 0]}>
        <boxGeometry args={[12, 1, 0.4]} />
        <meshStandardMaterial color="#f5f2eb" roughness={0.3} />
      </mesh>
      
      <mesh position={[0, 8.5, 0.3]}>
        <boxGeometry args={[7, 0.7, 0.1]} />
        <meshStandardMaterial 
          color="#d4af37" 
          metalness={0.92} 
          roughness={0.1}
          emissive="#d4af37"
          emissiveIntensity={0.6}
        />
      </mesh>
      
      <pointLight position={[0, 8, 1.5]} intensity={0.8} color="#d4af37" distance={10} />
    </group>
  )
}

function PaverPath({ points }: { points: [number, number, number][] }) {
  return (
    <group>
      {points.map((point, i) => (
        <mesh key={i} position={point} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[1.8, 1.4]} />
          <meshStandardMaterial color="#c8c4bc" roughness={0.75} />
        </mesh>
      ))}
    </group>
  )
}

function Lawn({ position, size }: { position: [number, number, number], size: [number, number] }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={position} receiveShadow>
      <planeGeometry args={size} />
      <meshStandardMaterial color="#3a5a40" roughness={0.92} />
    </mesh>
  )
}

function Road({ points, width = 6 }: { points: [number, number, number][], width?: number }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[(points[0][0] + points[1][0]) / 2, 0.02, (points[0][2] + points[1][2]) / 2]}>
      <planeGeometry args={[
        Math.sqrt(Math.pow(points[1][0] - points[0][0], 2) + Math.pow(points[1][2] - points[0][2], 2)),
        width
      ]} />
      <meshStandardMaterial color="#4a4a48" roughness={0.85} />
    </mesh>
  )
}

export default function Scene() {
  const { camera } = useThree()
  const { scrollProgress } = useSceneStore()
  
  const targetPosition = useRef(new THREE.Vector3(0, 30, 50))
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0))
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0))
  
  const startPosRef = useRef(new THREE.Vector3())
  const endPosRef = useRef(new THREE.Vector3())
  const startTargetRef = useRef(new THREE.Vector3())
  const endTargetRef = useRef(new THREE.Vector3())
  
  const groupRef = useRef<THREE.Group>(null)
  
  useFrame(() => {
    const chapter = getChapterAtProgress(scrollProgress)
    const t = interpolateProgress(chapter, scrollProgress)
    
    startPosRef.current.set(...chapter.cameraStart.position)
    endPosRef.current.set(...chapter.cameraEnd.position)
    startTargetRef.current.set(...chapter.cameraStart.target)
    endTargetRef.current.set(...chapter.cameraEnd.target)
    
    lerpV3(targetPosition.current, startPosRef.current, endPosRef.current, t)
    lerpV3(targetLookAt.current, startTargetRef.current, endTargetRef.current, t)
    
    const perspCamera = camera as THREE.PerspectiveCamera
    perspCamera.position.lerp(targetPosition.current, 0.03)
    currentLookAt.current.lerp(targetLookAt.current, 0.03)
    perspCamera.lookAt(currentLookAt.current)
  })
  
  const buildings = useMemo(() => [
    { position: [-35, 0, -28] as [number, number, number], floors: 14, width: 14, depth: 14, hasCorner: true },
    { position: [-18, 0, -35] as [number, number, number], floors: 10, width: 12, depth: 12, hasCorner: false },
    { position: [2, 0, -38] as [number, number, number], floors: 18, width: 16, depth: 14, hasCorner: true },
    { position: [22, 0, -30] as [number, number, number], floors: 12, width: 13, depth: 13, hasCorner: false },
    { position: [38, 0, -20] as [number, number, number], floors: 16, width: 15, depth: 14, hasCorner: true },
    { position: [-25, 0, 10] as [number, number, number], floors: 8, width: 11, depth: 11, hasCorner: false },
    { position: [-12, 0, 18] as [number, number, number], floors: 6, width: 10, depth: 10, hasCorner: false },
    { position: [10, 0, 20] as [number, number, number], floors: 9, width: 12, depth: 12, hasCorner: false },
    { position: [25, 0, 12] as [number, number, number], floors: 5, width: 9, depth: 9, hasCorner: false },
    { position: [-40, 0, -10] as [number, number, number], floors: 7, width: 10, depth: 10, hasCorner: false },
    { position: [42, 0, 5] as [number, number, number], floors: 11, width: 13, depth: 12, hasCorner: false },
  ], [])
  
  const trees = useMemo(() => {
    const result: { position: [number, number, number], scale: number, variant: number, type: 'real' | 'pine' }[] = []
    
    for (let i = 0; i < 120; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 50 + Math.random() * 80
      result.push({
        position: [Math.cos(angle) * radius, 0, Math.sin(angle) * radius],
        scale: 0.8 + Math.random() * 0.8,
        variant: Math.floor(Math.random() * 3),
        type: Math.random() > 0.3 ? 'real' : 'pine',
      })
    }
    
    result.push({ position: [-12, 0, -12], scale: 1.5, variant: 0, type: 'real' })
    result.push({ position: [12, 0, -12], scale: 1.5, variant: 1, type: 'real' })
    result.push({ position: [-10, 0, 12], scale: 1.3, variant: 2, type: 'real' })
    result.push({ position: [10, 0, 12], scale: 1.3, variant: 0, type: 'real' })
    result.push({ position: [-18, 0, -8], scale: 1.4, variant: 1, type: 'pine' })
    result.push({ position: [18, 0, -8], scale: 1.4, variant: 0, type: 'pine' })
    result.push({ position: [-8, 0, -18], scale: 1.2, variant: 2, type: 'real' })
    result.push({ position: [8, 0, -18], scale: 1.2, variant: 0, type: 'real' })
    
    return result
  }, [])
  
  const pathwayPoints = useMemo(() => {
    const points: [number, number, number][] = []
    for (let i = -45; i <= 45; i += 3) {
      points.push([i, 0.02, 0])
      points.push([i, 0.02, 2])
      points.push([i, 0.02, -2])
    }
    for (let i = -40; i <= 40; i += 3) {
      points.push([0, 0.02, i])
      points.push([2, 0.02, i])
      points.push([-2, 0.02, i])
    }
    return points
  }, [])
  
  const bushes = useMemo(() => {
    const result: [number, number, number][] = []
    for (let i = 0; i < 40; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 30 + Math.random() * 40
      result.push([Math.cos(angle) * radius, 0, Math.sin(angle) * radius])
    }
    return result
  }, [])
  
  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[60, 80, 40]}
        intensity={2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={300}
        shadow-camera-left={-120}
        shadow-camera-right={120}
        shadow-camera-top={120}
        shadow-camera-bottom={-120}
        shadow-bias={-0.0001}
      />
      <directionalLight position={[-40, 50, -40]} intensity={0.6} color="#f4e4bc" />
      <pointLight position={[0, 40, 0]} intensity={2.5} color="#d4af37" distance={100} />
      <hemisphereLight args={['#ffffff', '#c8c4bc', 0.5]} />
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[500, 500]} />
        <meshStandardMaterial color="#d4d0c8" roughness={0.85} />
      </mesh>
      
      <Lawn position={[0, 0.01, -60]} size={[120, 80]} />
      <Lawn position={[-65, 0.01, 20]} size={[90, 110]} />
      <Lawn position={[0, 0.01, 60]} size={[160, 80]} />
      
      <Road points={[[-50, 0, 0], [50, 0, 0]]} width={7} />
      <Road points={[[0, 0, -50], [0, 0, 50]]} width={6} />
      <Road points={[[-30, 0, -30], [30, 0, 30]]} width={5} />
      <Road points={[[-30, 0, 30], [30, 0, -30]]} width={5} />
      
      {buildings.map((building, i) => (
        building.hasCorner ? (
          <ModernTower key={i} position={building.position} floors={building.floors} width={building.width} depth={building.depth} hasCorner={true} />
        ) : (
          <GlassBuilding key={i} position={building.position} floors={building.floors} width={building.width} depth={building.depth} />
        )
      ))}
      
      <PremiumVilla position={[-8, 0, 25]} />
      <PremiumVilla position={[12, 0, 28]} />
      
      <LuxuryClubhouse position={[0, 0, 0]} />
      
      <RealisticLake position={[0, 0.15, -55]} size={[90, 70]} />
      <RealisticLake position={[-60, 0.15, 20]} size={[70, 90]} />
      
      {trees.map((tree, i) => (
        tree.type === 'pine' ? (
          <PineTree key={i} position={tree.position} scale={tree.scale} />
        ) : (
          <RealTree key={i} position={tree.position} scale={tree.scale} variant={tree.variant} />
        )
      ))}
      
      {bushes.map((bush, i) => (
        <Bush key={i} position={bush} scale={0.8 + Math.random() * 0.5} />
      ))}
      
      <PaverPath points={pathwayPoints} />
      
      <Fountain position={[-18, 0, -18]} />
      <Fountain position={[18, 0, -18]} />
      <Fountain position={[0, 0, 25]} />
      
      <Gate position={[-45, 0, 0]} rotation={Math.PI / 2} />
      <Gate position={[45, 0, 0]} rotation={Math.PI / 2} />
      <Gate position={[0, 0, 45]} />
      
      <fog attach="fog" args={['#d4d0c8', 100, 400]} />
    </group>
  )
}
