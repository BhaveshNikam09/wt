import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addNotification } from '../store/notificationsSlice'

const TYPES = [
  { value: 'info',    label: 'Info',    color: '#4a90d9' },
  { value: 'success', label: 'Success', color: '#4caf82' },
  { value: 'warning', label: 'Warning', color: '#e0a84b' },
  { value: 'error',   label: 'Error',   color: '#d9534a' },
]

export default function NotificationForm() {
  const dispatch = useDispatch()
  const [message, setMessage] = useState('')
  const [title, setTitle]     = useState('')
  const [type, setType]       = useState('info')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!message.trim()) return
    dispatch(addNotification({ message: message.trim(), title: title.trim(), type }))
    setMessage('')
    setTitle('')
  }

  return (
    <form className="notif-form" onSubmit={handleSubmit}>
      <h2 className="form-heading">New Notification</h2>

      <div className="form-row">
        <label htmlFor="notif-title">Title <span className="optional">(optional)</span></label>
        <input
          id="notif-title"
          type="text"
          placeholder="e.g. System Alert"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={60}
        />
      </div>

      <div className="form-row">
        <label htmlFor="notif-message">Message <span className="required">*</span></label>
        <textarea
          id="notif-message"
          placeholder="Type your notification message here…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          maxLength={200}
          required
        />
      </div>

      <div className="form-row">
        <label>Type</label>
        <div className="type-pills">
          {TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              id={`type-${t.value}`}
              className={`pill ${type === t.value ? 'pill--active' : ''}`}
              style={{ '--pill-color': t.color }}
              onClick={() => setType(t.value)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <button id="btn-add-notification" type="submit" className="btn-submit">
        Add Notification
      </button>
    </form>
  )
}
