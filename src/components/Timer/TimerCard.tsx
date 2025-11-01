import React, { useEffect, useState } from 'react'
import { ActiveTimer } from '@/types'
import './TimerCard.css'

interface TimerCardProps {
  timer: ActiveTimer
  onPause: () => void
  onResume: () => void
  onStop: () => void
  onUpdate: (remainingSec: number) => void
}

export const TimerCard: React.FC<TimerCardProps> = ({
  timer,
  onPause,
  onResume,
  onStop,
  onUpdate,
}) => {
  const [remaining, setRemaining] = useState(timer.remainingSec)

  useEffect(() => {
    setRemaining(timer.remainingSec)
  }, [timer.remainingSec])

  useEffect(() => {
    if (timer.isPaused || remaining <= 0) return

    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - timer.startedAt) / 1000)
      const newRemaining = Math.max(0, timer.durationSec - elapsed)
      setRemaining(newRemaining)
      onUpdate(newRemaining)

      if (newRemaining === 0) {
        // 타이머 완료 - 알림 표시
        clearInterval(interval)
        showTimerCompleteNotification(timer)
      }
    }, 100)

    return () => clearInterval(interval)
  }, [timer.isPaused, timer.startedAt, timer.durationSec, onUpdate, timer])

  const showTimerCompleteNotification = (completedTimer: ActiveTimer) => {
    // 브라우저 알림 권한 요청
    if ('Notification' in window) {
      if (Notification.permission === 'granted') {
        new Notification('🎉 타이머 완료!', {
          body: `스텝 ${completedTimer.stepIndex}: ${completedTimer.stepDescription}의 조리시간이 완료되었습니다!`,
          icon: '/dog-icon.svg',
          badge: '/dog-icon.svg',
        })
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then((permission) => {
          if (permission === 'granted') {
            new Notification('🎉 타이머 완료!', {
              body: `스텝 ${completedTimer.stepIndex}: ${completedTimer.stepDescription}의 조리시간이 완료되었습니다!`,
              icon: '/dog-icon.svg',
              badge: '/dog-icon.svg',
            })
          }
        })
      }
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const progress = timer.durationSec > 0 ? (remaining / timer.durationSec) * 100 : 0
  const isFinished = remaining === 0

  return (
    <div className={`timer-card ${isFinished ? 'finished' : ''}`}>
      <div className="timer-header">
        <h3 className="timer-recipe-title">{timer.recipeTitle}</h3>
        <button className="timer-close-btn" onClick={onStop}>
          ✕
        </button>
      </div>

      <div className="timer-step-info">
        <span className="timer-step-number">Step {timer.stepIndex}</span>
        <p className="timer-step-desc">{timer.stepDescription}</p>
        {isFinished && (
          <div className="timer-complete-notification">
            🎉 조리시간이 완료되었습니다!
          </div>
        )}
      </div>

      <div className="timer-circle">
        <svg className="timer-svg" viewBox="0 0 100 100">
          <circle
            className="timer-bg-circle"
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#e9e2d8"
            strokeWidth="8"
          />
          <circle
            className="timer-progress-circle"
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#b86b3c"
            strokeWidth="8"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${(2 * Math.PI * 45 * (100 - progress)) / 100}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="timer-time">
          {isFinished ? (
            <div className="timer-finished-text">
              <div className="finished-icon">🎉</div>
              <span>완료!</span>
            </div>
          ) : (
            formatTime(remaining)
          )}
        </div>
      </div>

      <div className="timer-controls">
        {!timer.isPaused && !isFinished && (
          <button className="timer-btn pause-btn" onClick={onPause}>
            ⏸ 일시정지
          </button>
        )}
        {timer.isPaused && !isFinished && (
          <button className="timer-btn resume-btn" onClick={onResume}>
            ▶ 재개
          </button>
        )}
      </div>
    </div>
  )
}

