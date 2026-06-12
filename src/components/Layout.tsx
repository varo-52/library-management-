import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Books', icon: '📚' },
  { to: '/categories', label: 'Categories', icon: '🏷️' },
  { to: '/borrow-history', label: 'Borrow History', icon: '📋' },
  { to: '/borrow', label: 'Borrow Book', icon: '📖' },
]

export default function Layout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">📚</span>
          <div>
            <h1>Library</h1>
            <p>Management System</p>
          </div>
        </div>

        <nav className="nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
