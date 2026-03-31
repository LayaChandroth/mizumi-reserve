import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { useSceneStore } from '../store/sceneStore'

export default function Effects() {
  const { isLowPerf } = useSceneStore()

  return (
    <EffectComposer>
      <Bloom
        intensity={isLowPerf ? 0.2 : 0.5}
        luminanceThreshold={0.6}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
    </EffectComposer>
  )
}
