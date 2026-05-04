import { useDispatch } from 'react-redux'
import { removeNotification } from '../store/notificationsSlice'

const TYPE_META = {
  info:    { icon: 'ℹ', label: 'Info',    bg: '#e8f1fb', accent: '#4a90d9' },
  success: { icon: '✔', label: 'Success', bg: '#e8f6ef', accent: '#4caf82' },
  warning: { icon: '⚠', label: 'Warning', bg: '#fdf4e3', accent: '#e0a84b' },
  error:   { icon: '✕', label: 'Error',   bg: '#fbeaea', accent: '#d9534a' },
}

function formatTime(iso) {
  const d = new Date(iso)
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function NotificationItem({ notification }) {
  const dispatch = useDispatch()
  const { id, message, title, type, timestamp } = notification
  const meta = TYPE_META[type] || TYPE_META.info

  const handleDismiss = () => dispatch(removeNotification(id))

  return (
    <li
      className="notif-item"
      style={{ '--item-bg': meta.bg, '--item-accent': meta.accent }}
      role="alert"
      aria-label={`${meta.label} notification`}
    >
      <span className="notif-icon" aria-hidden="true">{meta.icon}</span>

      <div className="notif-body">
        {title && <p className="notif-title">{title}</p>}
        <p className="notif-message">{message}</p>
        <span className="notif-time">{formatTime(timestamp)}</span>
      </div>

      {/* Task 5: Dismiss button */}
      <button
        id={`dismiss-${id}`}
        className="notif-dismiss"
        onClick={handleDismiss}
        aria-label="Dismiss notification"
        title="Dismiss"
      >
        ×
      </button>
    </li>
  )
}
