import { CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { useLearning } from '../context/LearningContext'

const tones = {
  success: { icon: CheckCircle2, cls: 'text-emerald-400' },
  neutral: { icon: Info, cls: 'text-brand-300' },
  error: { icon: XCircle, cls: 'text-rose-400' },
}

export default function Toast() {
  const { toast, dismissToast } = useLearning()
  if (!toast) return null
  const { icon: Icon, cls } = tones[toast.tone] || tones.success
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4 sm:bottom-6" role="status" aria-live="polite">
      <div key={toast.id} className="toast-in pointer-events-auto flex max-w-md items-center gap-3 rounded-xl bg-navy px-4 py-3 text-sm font-medium text-white shadow-lift">
        <Icon className={`h-5 w-5 shrink-0 ${cls}`} />
        <span>{toast.message}</span>
        <button type="button" onClick={dismissToast} className="ml-2 rounded p-1 text-slate-400 hover:text-white" aria-label="Dismiss notification">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
