import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronDown, Search, SearchX, SlidersHorizontal, X } from 'lucide-react'
import CourseCard from '../components/CourseCard'
import { Button, Container } from '../components/ui'
import { categories, courses, getCategory, getInstructor } from '../data/courses'

const levels = ['All levels', 'Beginner', 'Intermediate', 'Advanced']
const sorts = [
  { id: 'popular', label: 'Most popular' },
  { id: 'rating', label: 'Highest rated' },
  { id: 'price-low', label: 'Price: low to high' },
  { id: 'price-high', label: 'Price: high to low' },
]

export default function Courses() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const category = params.get('category') || 'all'
  const level = params.get('level') || 'any'
  const sort = params.get('sort') || 'popular'

  const update = (key, value, fallback) => {
    const next = new URLSearchParams(params)
    if (!value || value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    const list = courses.filter((c) => {
      if (category !== 'all' && c.category !== category) return false
      if (level !== 'any' && c.level !== level) return false
      if (!term) return true
      const haystack = [c.title, c.subtitle, c.description, getInstructor(c.instructor).name, getCategory(c.category).name, ...c.learn].join(' ').toLowerCase()
      return term.split(/\s+/).every((w) => haystack.includes(w))
    })
    const sorters = {
      popular: (a, b) => b.students - a.students,
      rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
      'price-low': (a, b) => a.price - b.price,
      'price-high': (a, b) => b.price - a.price,
    }
    return [...list].sort(sorters[sort] || sorters.popular)
  }, [q, category, level, sort])

  const activeCategory = category !== 'all' ? getCategory(category) : null
  const hasFilters = q || category !== 'all' || level !== 'any'

  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <Container className="py-12 sm:py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-500">Course marketplace</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">{activeCategory ? activeCategory.name : 'Explore all courses'}</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            {activeCategory ? `${activeCategory.description}. ` : ''}Learn from industry experts with practical, project-based courses.
          </p>

          <label className="relative mt-8 block max-w-2xl">
            <span className="sr-only">Search courses</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={q}
              onChange={(e) => update('q', e.target.value, '')}
              placeholder="Search by course, skill or instructor"
              className="h-14 w-full rounded-xl border border-slate-200 bg-surface pl-12 pr-12 text-[15px] text-navy placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100 [&::-webkit-search-cancel-button]:hidden"
            />
            {q && (
              <button type="button" onClick={() => update('q', '', '')} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy" aria-label="Clear search">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
        </Container>
      </section>

      <section className="sticky top-16 z-30 border-b border-slate-200 bg-white/95 backdrop-blur lg:top-[72px]">
        <Container className="flex items-center gap-4 py-3">
          <div className="no-scrollbar -mx-4 flex flex-1 gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter by category">
            {[{ id: 'all', name: 'All courses' }, ...categories].map((c) => {
              const active = category === c.id
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => update('category', c.id, 'all')}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${active ? 'bg-navy text-white' : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-navy'}`}
                >
                  {c.name}
                </button>
              )
            })}
          </div>
        </Container>
      </section>

      <Container className="py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600" aria-live="polite">
            Showing <span className="font-semibold text-navy">{results.length}</span> {results.length === 1 ? 'course' : 'courses'}
            {q && (
              <>
                {' '}for “<span className="font-semibold text-navy">{q}</span>”
              </>
            )}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <SlidersHorizontal className="hidden h-4 w-4 text-slate-400 sm:block" />
            <Select label="Level" value={level} onChange={(v) => update('level', v, 'any')} options={[{ id: 'any', label: 'Any level' }, ...levels.map((l) => ({ id: l, label: l }))]} />
            <Select label="Sort by" value={sort} onChange={(v) => update('sort', v, 'popular')} options={sorts} />
            {hasFilters && (
              <button type="button" onClick={() => setParams({}, { replace: true })} className="text-sm font-semibold text-brand-500 hover:text-brand-600">
                Clear filters
              </button>
            )}
          </div>
        </div>

        {results.length ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
              <SearchX className="h-6 w-6 text-slate-500" />
            </div>
            <h2 className="mt-5 font-display text-xl font-bold text-navy">No courses match your search</h2>
            <p className="mt-2 max-w-md text-sm text-slate-600">Try a different keyword, choose another category, or clear your filters to see every course.</p>
            <Button variant="outline" className="mt-6" onClick={() => setParams({}, { replace: true })}>
              Clear all filters
            </Button>
          </div>
        )}
      </Container>
    </>
  )
}

function Select({ label, value, onChange, options }) {
  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 appearance-none rounded-lg border border-slate-200 bg-white pl-3.5 pr-9 text-sm font-medium text-navy hover:border-slate-300 focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-100"
      >
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
    </label>
  )
}
