import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import { Suspense, useState } from 'react'
import { DogModel } from './components/DogModel'
import { UIOverlay } from './components/UIOverlay'

export default function App() {
  const [mood, setMood] = useState(50)
  const [hunger, setHunger] = useState(50)

  const handlePet = () => {
    setMood(prev => Math.min(100, prev + 10))
  }

  const handleFeed = () => {
    setHunger(prev => Math.min(100, prev + 20))
  }

  return (
    <>
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 1.5, 4], fov: 50 }} shadows>
          {/* 光照设置 */}
          <ambientLight intensity={0.5} />
          <directionalLight castShadow position={[2, 5, 2]} intensity={1.5} shadow-mapSize={[1024, 1024]} />

          <Suspense fallback={null}>
            <DogModel onPet={handlePet} />

            {/* 底部阴影 */}
            <ContactShadows position={[0, -1, 0]} opacity={0.4} scale={10} blur={2} far={4} />

            {/* 环境反射光 HDR */}
            <Environment preset="city" />
          </Suspense>

          {/* 允许用户拖拽旋转视图 */}
          <OrbitControls
            enablePan={false}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2 + 0.1}
            minDistance={2}
            maxDistance={8}
          />
        </Canvas>
      </div>

      <UIOverlay
        mood={mood}
        hunger={hunger}
        onFeed={handleFeed}
        onPet={handlePet}
      />
    </>
  )
}
