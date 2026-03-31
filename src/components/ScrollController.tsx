import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { useSceneStore, CHAPTERS, getChapterAtProgress } from '../store/sceneStore'

export default function ScrollController() {
  const { setScrollProgress, setCurrentChapter } = useSceneStore()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })
    lenisRef.current = lenis

    lenis.on('scroll', (e: { progress: number }) => {
      const progress = e.progress
      setScrollProgress(progress)
      
      const chapter = getChapterAtProgress(progress)
      const chapterIndex = CHAPTERS.findIndex((c) => c.id === chapter.id)
      setCurrentChapter(chapterIndex >= 0 ? chapterIndex : 0)
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    const rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [setScrollProgress, setCurrentChapter])

  return null
}
