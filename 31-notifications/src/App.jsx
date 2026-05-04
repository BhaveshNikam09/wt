import NotificationForm from './components/NotificationForm'
import NotificationList from './components/NotificationList'

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="brand-dot" aria-hidden="true" />
            <span className="brand-name">Notifyr</span>
          </div>
          <p className="header-sub">System Notification Manager · Redux</p>
        </div>
      </header>

      <main className="app-main">
        <section className="panel panel--form" aria-label="Add notification">
          <NotificationForm />
        </section>

        <section className="panel panel--list" aria-label="Notification feed">
          <NotificationList />
        </section>
      </main>
    </div>
  )
}
