import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCartStore } from '@/stores/cartStore'
import './BottomNav.css'

interface NavItem {
  path: string
  label: string
  icon: string
}

const navItems: NavItem[] = [
  { path: '/', label: '홈', icon: '🏠' },
  { path: '/browse', label: '탐색', icon: '🔍' },
  { path: '/register', label: '등록', icon: '✏️' },
  { path: '/cart', label: '장바구니', icon: '🛒' },
  { path: '/my', label: '내 정보', icon: '👤' },
]

export const BottomNav: React.FC = () => {
  const location = useLocation()
  const cartCount = useCartStore((state) => state.getTotalItems())

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const showBadge = item.path === '/cart' && cartCount > 0
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`bottom-nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="bottom-nav-icon-wrapper">
              <span className="bottom-nav-icon">{item.icon}</span>
              {showBadge && <span className="bottom-nav-badge">{cartCount}</span>}
            </span>
            <span className="bottom-nav-label">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

