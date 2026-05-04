import { useSelector, useDispatch } from 'react-redux'
import { clearAll } from '../store/notificationsSlice'
import NotificationItem from './NotificationItem'

export default function NotificationList() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.notifications.items)

  if (items.length === 0) {
    return (
      <div className="notif-empty">
        <span className="empty-icon">🔔</span>
        <p>No notifications yet.</p>
        <p className="empty-sub">Add one using the form on the left.</p>
      </div>
    )
  }

  return (
    <div className="notif-list-wrapper">
      <div className="list-header">
        <h2 className="list-heading">
          Notifications
          <span className="notif-count">{items.length}</span>
        </h2>
        <button
          id="btn-clear-all"
          className="btn-clear"
          onClick={() => dispatch(clearAll())}
        >
          Clear All
        </button>
      </div>

      {/* Task 4: Display notifications */}
      <ul className="notif-list" aria-label="Notification list">
        {[...items].reverse().map((n) => (
          <NotificationItem key={n.id} notification={n} />
        ))}
      </ul>
    </div>
  )
}
