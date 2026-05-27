import React from 'react';
import { NavLink } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="layout">
      <aside className="layout__sidebar">
        <div className="layout__logo">
          <div className="layout__logo-icon">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00d4ff" />
                  <stop offset="100%" stopColor="#7c3aed" />
                </linearGradient>
              </defs>
              <circle cx="14" cy="14" r="12" stroke="url(#logoGrad)" strokeWidth="2.5" fill="none" />
              <path
                d="M14 8a3.5 3.5 0 110 7 3.5 3.5 0 010-7zM8.5 20.5c0-2.5 2.5-4 5.5-4s5.5 1.5 5.5 4"
                stroke="url(#logoGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
          <span className="layout__logo-text">UserFlow</span>
        </div>

        <nav className="layout__nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `layout__nav-link ${isActive ? 'layout__nav-link--active' : ''}`
            }
          >
            <svg className="layout__nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>Users</span>
          </NavLink>

          <NavLink
            to="/users/new"
            className={({ isActive }) =>
              `layout__nav-link ${isActive ? 'layout__nav-link--active' : ''}`
            }
          >
            <svg className="layout__nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="8.5" cy="7" r="4" />
              <line x1="20" y1="8" x2="20" y2="14" />
              <line x1="23" y1="11" x2="17" y2="11" />
            </svg>
            <span>Add User</span>
          </NavLink>
        </nav>

        <div className="layout__sidebar-footer">
          <div className="layout__version">v1.0.0</div>
        </div>
      </aside>

      <main className="layout__main">
        <div className="layout__content">{children}</div>
      </main>
    </div>
  );
};

export default Layout;
