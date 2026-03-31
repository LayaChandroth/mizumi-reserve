import { useEffect, useRef, useState, useMemo } from 'react'
import { useSceneStore } from './store/sceneStore'
import ScrollController from './components/ScrollController'
import UIOverlay from './components/UIOverlay'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'

const TOTAL_FRAMES = 240
const FRAME_PATH = '/frames/ezgif-frame-'

function getFrameUrl(frameNum: number): string {
  return `${FRAME_PATH}${String(frameNum).padStart(3, '0')}.png`
}

export default function App() {
  const { setMobile, setLowPerf, isMobile, scrollProgress } = useSceneStore()
  const imageRef = useRef<HTMLImageElement>(null)
  const [currentFrame, setCurrentFrame] = useState(1)
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const targetFrameRef = useRef(1)
  const currentFrameRef = useRef(1)
  const rafRef = useRef<number>()

  const frameUrls = useMemo(() => {
    return Array.from({ length: TOTAL_FRAMES }, (_, i) => getFrameUrl(i + 1))
  }, [])

  useEffect(() => {
    const checkPerformance = () => {
      const mobile = window.innerWidth < 768
      const lowPerf = !window.matchMedia('(min-device-pixel-ratio: 2)').matches
      setMobile(mobile)
      setLowPerf(lowPerf)
    }
    checkPerformance()
    window.addEventListener('resize', checkPerformance)
    return () => window.removeEventListener('resize', checkPerformance)
  }, [setMobile, setLowPerf])

  useEffect(() => {
    const preloadImages = async () => {
      const promises = frameUrls.map((url) => {
        return new Promise<void>((resolve) => {
          const img = new Image()
          img.src = url
          img.onload = () => resolve()
          img.onerror = () => resolve()
        })
      })
      await Promise.all(promises)
      setImagesLoaded(true)
    }
    preloadImages()
  }, [frameUrls])

  useEffect(() => {
    if (imagesLoaded) {
      targetFrameRef.current = Math.round(scrollProgress * TOTAL_FRAMES) + 1
    }
  }, [scrollProgress, imagesLoaded])

  useEffect(() => {
    if (!imagesLoaded) return

    const smoothFrame = () => {
      const diff = targetFrameRef.current - currentFrameRef.current
      currentFrameRef.current += diff * 0.25

      const frame = Math.round(currentFrameRef.current)
      if (frame !== currentFrame && frame >= 1 && frame <= TOTAL_FRAMES) {
        setCurrentFrame(frame)
      }

      rafRef.current = requestAnimationFrame(smoothFrame)
    }

    rafRef.current = requestAnimationFrame(smoothFrame)

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [imagesLoaded, currentFrame])

  return (
    <>
      {!isMobile && <CustomCursor />}
      <LoadingScreen />
      
      <div className="hero-background" />
      <div className="building-layer" />
      <div className="lake-reflection" />
      
      {imagesLoaded && (
        <img
          ref={imageRef}
          src={getFrameUrl(currentFrame)}
          alt="Mizumi Reserve"
          style={{
            position: 'fixed',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: -1,
          }}
        />
      )}
      
      <div style={{ height: '500vh' }} />
      <ScrollController />
      <UIOverlay />
    </>
  )
}
