import React from 'react'
import { Link } from 'react-router-dom'
import { TimerDisplay } from '@/components/Timer/TimerDisplay'
import { useRecipeStore } from '@/stores/recipeStore'
import { Button } from '@/components/common/Button'
import './Timer.css'

export const Timer: React.FC = () => {
  const activeTimers = useRecipeStore((state) => state.activeTimers)

  return (
    <div className="timer-page">
      <div className="timer-header">
        <h1 className="timer-title">
          <span className="timer-icon">⏰</span>
          타이머
        </h1>
        <p className="timer-subtitle">조리 중인 타이머를 확인하세요</p>
      </div>

      {activeTimers.length === 0 ? (
        <div className="timer-empty-page">
          <div className="timer-empty-illustration">⏰</div>
          <h2>진행 중인 타이머가 없습니다</h2>
          <p>레시피를 시작하면 타이머가 여기에 표시됩니다</p>
          <Link to="/browse">
            <Button variant="primary" size="large">
              레시피 찾기
            </Button>
          </Link>
        </div>
      ) : (
        <TimerDisplay />
      )}
    </div>
  )
}

