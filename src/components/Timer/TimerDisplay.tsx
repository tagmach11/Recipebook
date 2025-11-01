import React from 'react'
import { TimerCard } from './TimerCard'
import { useRecipeStore } from '@/stores/recipeStore'
import './TimerDisplay.css'

export const TimerDisplay: React.FC = () => {
  const activeTimers = useRecipeStore((state) => state.activeTimers)
  const pauseTimer = useRecipeStore((state) => state.pauseTimer)
  const resumeTimer = useRecipeStore((state) => state.resumeTimer)
  const stopTimer = useRecipeStore((state) => state.stopTimer)
  const updateTimer = useRecipeStore((state) => state.updateTimer)

  if (activeTimers.length === 0) {
    return (
      <div className="timer-display-empty">
        <div className="timer-empty-icon">⏰</div>
        <p>진행 중인 타이머가 없습니다</p>
      </div>
    )
  }

  return (
    <div className="timer-display">
      {activeTimers.map((timer) => (
        <TimerCard
          key={timer.id}
          timer={timer}
          onPause={() => pauseTimer(timer.id)}
          onResume={() => resumeTimer(timer.id)}
          onStop={() => stopTimer(timer.id)}
          onUpdate={(remaining) => updateTimer(timer.id, remaining)}
        />
      ))}
    </div>
  )
}

