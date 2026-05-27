import '../styles/toast.css'
import type { ToastMsg } from '../types'

type Props = {
  toasts: ToastMsg[]
}

function Toast({ toasts }: Props) {
  return (
    <div className="toast-stack">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          {t.text}
        </div>
      ))}
    </div>
  )
}

export default Toast
