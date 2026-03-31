import { useEffect } from 'react'
import { useSceneStore } from '../store/sceneStore'

export default function LoadingScreen() {
  const { isLoading, loadProgress, setLoading, setLoadProgress } = useSceneStore()

  useEffect(() => {
    if (!isLoading) return
    
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 15
      if (progress >= 100) {
        progress = 100
        setLoadProgress(100)
        setTimeout(() => setLoading(false), 500)
        clearInterval(interval)
      } else {
        setLoadProgress(progress)
      }
    }, 100)
    return () => clearInterval(interval)
  }, [isLoading, setLoading, setLoadProgress])

  if (!isLoading) return null

  return (
    <div
      style={{
        ...styles.container,
        background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a24 50%, #0d0d14 100%)',
        opacity: loadProgress >= 100 ? 0 : 1,
        pointerEvents: loadProgress >= 100 ? 'none' : 'auto',
      }}
    >
      <div style={styles.content}>
        <h1 style={styles.title}>MZ</h1>
        <p style={styles.subtitle}>Mizumi Reserve</p>
        <div style={styles.progressContainer}>
          <div style={styles.progressTrack} />
          <div
            style={{
              ...styles.progressFill,
              width: `${Math.min(loadProgress, 100)}%`,
            }}
          />
        </div>
        <p style={styles.percentage}>{Math.min(Math.round(loadProgress), 100)}%</p>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    position: 'fixed',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    transition: 'opacity 0.8s ease',
  },
  content: {
    textAlign: 'center',
  },
  title: {
    fontSize: 72,
    fontWeight: 300,
    color: '#d4af37',
    letterSpacing: 8,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
    letterSpacing: 4,
    marginBottom: 48,
    textTransform: 'uppercase',
  },
  progressContainer: {
    position: 'relative',
    width: 200,
    height: 2,
    margin: '0 auto',
  },
  progressTrack: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(255,255,255,0.1)',
    borderRadius: 1,
  },
  progressFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: '100%',
    background: 'linear-gradient(90deg, #d4af37, #f4e4bc)',
    borderRadius: 1,
    transition: 'width 0.3s ease',
  },
  percentage: {
    marginTop: 16,
    fontSize: 12,
    color: 'rgba(255,255,255,0.4)',
    fontFamily: 'monospace',
  },
}
