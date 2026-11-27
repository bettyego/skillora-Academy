import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { courses, getCourse, lessonKeys, lessonMinutes } from '../data/courses'

const STORAGE_KEY = 'skillora-demo-state-v1'
const LearningContext = createContext(null)

const pad = (n) => String(n).padStart(2, '0')
const dayKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
const daysAgo = (n) => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d
}

/** Seed data for the demo student so the dashboard feels lived-in on first visit. */
function createDemoState() {
  const firstN = (id, n) => lessonKeys(getCourse(id)).slice(0, n)
  return {
    student: { name: 'Amara Nwosu', email: 'amara.nwosu@example.com', joined: 'March 2026' },
    enrolled: {
      'modern-react-development': { enrolledAt: daysAgo(34).toISOString(), lastAccessed: daysAgo(0).toISOString(), completed: firstN('modern-react-development', 10) },
      'ui-ux-design-masterclass': { enrolledAt: daysAgo(21).toISOString(), lastAccessed: daysAgo(2).toISOString(), completed: firstN('ui-ux-design-masterclass', 5) },
      'data-analytics-sql-python': { enrolledAt: daysAgo(60).toISOString(), lastAccessed: daysAgo(4).toISOString(), completed: firstN('data-analytics-sql-python', 3) },
      'content-email-marketing': { enrolledAt: daysAgo(80).toISOString(), lastAccessed: daysAgo(9).toISOString(), completedAt: daysAgo(12).toISOString(), completed: lessonKeys(getCourse('content-email-marketing')) },
    },
    saved: ['brand-identity-design', 'power-bi-dashboards'],
    activity: {
      [dayKey(daysAgo(6))]: 45,
      [dayKey(daysAgo(5))]: 70,
      [dayKey(daysAgo(4))]: 30,
      [dayKey(daysAgo(3))]: 95,
      [dayKey(daysAgo(2))]: 60,
      [dayKey(daysAgo(1))]: 25,
      [dayKey(daysAgo(0))]: 40,
    },
  }
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      // drop any course ids that no longer exist
      parsed.enrolled = Object.fromEntries(Object.entries(parsed.enrolled || {}).filter(([id]) => getCourse(id)))
      parsed.saved = (parsed.saved || []).filter((id) => getCourse(id))
      return { ...createDemoState(), ...parsed }
    }
  } catch {
    /* storage unavailable — fall back to demo state */
  }
  return createDemoState()
}

export function LearningProvider({ children }) {
  const [state, setState] = useState(loadState)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* ignore */
    }
  }, [state])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(t)
  }, [toast])

  const notify = useCallback((message, tone = 'success') => setToast({ message, tone, id: Date.now() }), [])

  const enroll = useCallback((id) => {
    setState((s) => {
      if (s.enrolled[id]) return s
      const now = new Date().toISOString()
      return { ...s, enrolled: { ...s.enrolled, [id]: { enrolledAt: now, lastAccessed: now, completed: [] } } }
    })
  }, [])

  const unenroll = useCallback((id) => {
    setState((s) => {
      const next = { ...s.enrolled }
      delete next[id]
      return { ...s, enrolled: next }
    })
  }, [])

  const toggleSave = useCallback(
    (id) => {
      const nowSaved = !state.saved.includes(id)
      setState((s) => ({ ...s, saved: nowSaved ? [...new Set([...s.saved, id])] : s.saved.filter((x) => x !== id) }))
      notify(nowSaved ? 'Course saved to your wishlist' : 'Removed from saved courses', nowSaved ? 'success' : 'neutral')
    },
    [notify, state.saved],
  )

  const touch = useCallback((id) => {
    setState((s) => (s.enrolled[id] ? { ...s, enrolled: { ...s.enrolled, [id]: { ...s.enrolled[id], lastAccessed: new Date().toISOString() } } } : s))
  }, [])

  const toggleLesson = useCallback((id, key) => {
    setState((s) => {
      const entry = s.enrolled[id]
      if (!entry) return s
      const course = getCourse(id)
      const done = entry.completed.includes(key)
      const completed = done ? entry.completed.filter((k) => k !== key) : [...entry.completed, key]
      const today = dayKey(new Date())
      const minutes = lessonMinutes(course, key)
      const activity = { ...s.activity, [today]: Math.max(0, (s.activity[today] || 0) + (done ? -minutes : minutes)) }
      return {
        ...s,
        activity,
        enrolled: {
          ...s.enrolled,
          [id]: {
            ...entry,
            completed,
            lastAccessed: new Date().toISOString(),
            completedAt: completed.length === lessonKeys(course).length ? entry.completedAt || new Date().toISOString() : null,
          },
        },
      }
    })
  }, [])

  /** Marks the next unfinished lesson as complete. Returns the key completed, or null. */
  const completeNextLesson = useCallback(
    (id) => {
      const entry = state.enrolled[id]
      if (!entry) return null
      const next = lessonKeys(getCourse(id)).find((k) => !entry.completed.includes(k))
      if (next) toggleLesson(id, next)
      return next || null
    },
    [state.enrolled, toggleLesson],
  )

  const resetDemo = useCallback(() => {
    setState(createDemoState())
    notify('Demo data has been reset', 'neutral')
  }, [notify])

  const value = useMemo(() => {
    const progressOf = (id) => {
      const course = getCourse(id)
      const entry = state.enrolled[id]
      const total = lessonKeys(course).length
      const done = entry ? entry.completed.length : 0
      const minutes = entry ? entry.completed.reduce((n, k) => n + lessonMinutes(course, k), 0) : 0
      return { done, total, percent: total ? Math.round((done / total) * 100) : 0, minutes }
    }

    const enrolledCourses = Object.entries(state.enrolled)
      .map(([id, entry]) => ({ course: getCourse(id), entry, progress: progressOf(id) }))
      .filter((x) => x.course)

    return {
      state,
      student: state.student,
      courses,
      enrolledCourses,
      savedCourses: state.saved.map(getCourse).filter(Boolean),
      isEnrolled: (id) => Boolean(state.enrolled[id]),
      isSaved: (id) => state.saved.includes(id),
      isLessonDone: (id, key) => Boolean(state.enrolled[id]?.completed.includes(key)),
      progressOf,
      enroll,
      unenroll,
      toggleSave,
      toggleLesson,
      completeNextLesson,
      touch,
      resetDemo,
      notify,
      toast,
      dismissToast: () => setToast(null),
    }
  }, [state, enroll, unenroll, toggleSave, toggleLesson, completeNextLesson, touch, resetDemo, notify, toast])

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>
}

export function useLearning() {
  const ctx = useContext(LearningContext)
  if (!ctx) throw new Error('useLearning must be used inside LearningProvider')
  return ctx
}

export { dayKey }
