import React from 'react'
import { BottomNav } from './BottomNav'
import './PageLayout.css'

interface PageLayoutProps {
  children: React.ReactNode
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  return (
    <div className="page-layout">
      <main className="page-content">{children}</main>
      <BottomNav />
    </div>
  )
}

