import { create } from 'zustand'

export interface SceneState {
  currentChapter: number
  scrollProgress: number
  cameraPosition: [number, number, number]
  cameraTarget: [number, number, number]
  isLoading: boolean
  loadProgress: number
  isMobile: boolean
  isLowPerf: boolean
  setCurrentChapter: (chapter: number) => void
  setScrollProgress: (progress: number) => void
  setCamera: (position: [number, number, number], target: [number, number, number]) => void
  setLoading: (loading: boolean) => void
  setLoadProgress: (progress: number) => void
  setMobile: (mobile: boolean) => void
  setLowPerf: (lowPerf: boolean) => void
}

export const useSceneStore = create<SceneState>((set) => ({
  currentChapter: 0,
  scrollProgress: 0,
  cameraPosition: [0, 30, 50],
  cameraTarget: [0, 0, 0],
  isLoading: true,
  loadProgress: 0,
  isMobile: false,
  isLowPerf: false,
  setCurrentChapter: (chapter) => set({ currentChapter: chapter }),
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  setCamera: (position, target) => set({ cameraPosition: position, cameraTarget: target }),
  setLoading: (loading) => set({ isLoading: loading }),
  setLoadProgress: (progress) => set({ loadProgress: progress }),
  setMobile: (mobile) => set({ isMobile: mobile }),
  setLowPerf: (lowPerf) => set({ isLowPerf: lowPerf }),
}))

export interface Chapter {
  id: string
  title: string
  subtitle: string
  scrollRange: [number, number]
  cameraStart: { position: [number, number, number]; target: [number, number, number] }
  cameraEnd: { position: [number, number, number]; target: [number, number, number] }
}

export const CHAPTERS: Chapter[] = [
  {
    id: 'hero',
    title: 'Mizumi Reserve',
    subtitle: 'Luxury Lakeside Living',
    scrollRange: [0, 0.15],
    cameraStart: { position: [0, 80, 100], target: [0, 0, 0] },
    cameraEnd: { position: [0, 40, 60], target: [0, 0, 0] },
  },
  {
    id: 'lakes',
    title: 'Serene Lakes',
    subtitle: 'Two pristine waterfronts',
    scrollRange: [0.15, 0.28],
    cameraStart: { position: [-30, 25, 50], target: [0, 5, 0] },
    cameraEnd: { position: [30, 20, 40], target: [0, 5, 0] },
  },
  {
    id: 'clubhouse',
    title: 'Grand Clubhouse',
    subtitle: '~63,000 sq.ft. of luxury',
    scrollRange: [0.28, 0.42],
    cameraStart: { position: [0, 15, 30], target: [0, 8, 0] },
    cameraEnd: { position: [0, 10, 20], target: [0, 8, 0] },
  },
  {
    id: 'residences',
    title: 'Bespoke Homes',
    subtitle: '3 & 4 BHK crafted residences',
    scrollRange: [0.42, 0.58],
    cameraStart: { position: [-20, 12, 25], target: [0, 5, 0] },
    cameraEnd: { position: [20, 12, 25], target: [0, 5, 0] },
  },
  {
    id: 'amenities',
    title: 'World-Class Amenities',
    subtitle: '30+ curated experiences',
    scrollRange: [0.58, 0.72],
    cameraStart: { position: [0, 15, 35], target: [0, 0, 0] },
    cameraEnd: { position: [0, 20, 45], target: [0, 0, 0] },
  },
  {
    id: 'masterplan',
    title: 'Master Plan',
    subtitle: 'Thoughtfully designed community',
    scrollRange: [0.72, 0.85],
    cameraStart: { position: [0, 60, 80], target: [0, 0, 0] },
    cameraEnd: { position: [0, 90, 100], target: [0, 0, 0] },
  },
  {
    id: 'contact',
    title: 'Experience Mizumi',
    subtitle: 'Schedule your visit today',
    scrollRange: [0.85, 1],
    cameraStart: { position: [0, 30, 50], target: [0, 0, 0] },
    cameraEnd: { position: [0, 25, 40], target: [0, 0, 0] },
  },
]

export function getChapterAtProgress(progress: number): Chapter {
  return CHAPTERS.find(
    (ch) => progress >= ch.scrollRange[0] && progress < ch.scrollRange[1]
  ) ?? CHAPTERS[CHAPTERS.length - 1]
}

export function interpolateProgress(chapter: Chapter, progress: number): number {
  const [start, end] = chapter.scrollRange
  return (progress - start) / (end - start)
}
