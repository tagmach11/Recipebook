import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useRecipeStore } from '@/stores/recipeStore'
import { useCartStore } from '@/stores/cartStore'
import { Button } from '@/components/common/Button'
import { getIngredientIcon } from '@/utils/ingredientIcons'
import './RecipeDetail.css'

export const RecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const recipes = useRecipeStore((state) => state.recipes)
  const toggleBookmark = useRecipeStore((state) => state.toggleBookmark)
  const startTimer = useRecipeStore((state) => state.startTimer)
  const pauseTimer = useRecipeStore((state) => state.pauseTimer)
  const resumeTimer = useRecipeStore((state) => state.resumeTimer)
  const stopTimer = useRecipeStore((state) => state.stopTimer)
  const updateTimer = useRecipeStore((state) => state.updateTimer)
  const addItems = useCartStore((state) => state.addItems)
  const activeTimers = useRecipeStore((state) => state.activeTimers)
  
  const [showCartModal, setShowCartModal] = useState(false)
  const [localTimers, setLocalTimers] = useState<any[]>([])

  const recipe = recipes.find((r) => r.id === id)
  
  // 이 레시피의 활성 타이머만 필터링
  useEffect(() => {
    if (recipe) {
      setLocalTimers(activeTimers.filter(t => t.recipeId === recipe.id))
    }
  }, [activeTimers, recipe])

  if (!recipe) {
    return (
      <div className="recipe-detail-not-found">
        <h2>레시피를 찾을 수 없습니다</h2>
        <Button onClick={() => navigate('/')}>홈으로 가기</Button>
      </div>
    )
  }

  const difficultyLabels = {
    easy: '쉬움',
    medium: '보통',
    hard: '어려움',
  }

  const handleStartTimer = (stepIndex: number, durationSec?: number) => {
    if (durationSec) {
      startTimer(recipe.id, stepIndex, durationSec)
    }
  }

  const handleAddToCart = () => {
    setShowCartModal(true)
  }

  const handleConfirmCart = () => {
    const cartItems = recipe.ingredients.map((ing, idx) => ({
      ...ing,
      id: `cart-${Date.now()}-${idx}`,
      recipeId: recipe.id,
      recipeTitle: recipe.title,
    }))
    addItems(cartItems)
    setShowCartModal(false)
  }

  return (
    <div className="recipe-detail">
      <div className="recipe-detail-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 뒤로
        </button>
        <button
          className="bookmark-btn"
          onClick={() => toggleBookmark(recipe.id)}
        >
          {recipe.isBookmarked ? '❤️' : '🤍'}
        </button>
      </div>

      {recipe.coverImage && (
        <div className="recipe-cover">
          <img src={recipe.coverImage} alt={recipe.title} />
        </div>
      )}

      <div className="recipe-content">
        <h1 className="recipe-title">{recipe.title}</h1>

        <div className="recipe-meta">
          <span>⏱️ {recipe.totalTime}분</span>
          <span>👥 {recipe.servings}인분</span>
          <span>{difficultyLabels[recipe.difficulty]}</span>
        </div>

        {recipe.tags.length > 0 && (
          <div className="recipe-tags">
            {recipe.tags.map((tag, idx) => (
              <span key={idx} className="recipe-tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="recipe-section">
          <div className="section-header-with-btn">
            <h2 className="section-title">재료</h2>
            <Button variant="primary" size="small" onClick={handleAddToCart}>
              🛒 장바구니에 담기
            </Button>
          </div>
          <div className="ingredients-list">
            {recipe.ingredients.map((ing, idx) => (
              <div key={idx} className="ingredient">
                <span className="ingredient-icon">{getIngredientIcon(ing.name)}</span>
                <span className="ingredient-name">{ing.name}</span>
                <span className="ingredient-amount">
                  {ing.amount} {ing.unit}
                </span>
              </div>
            ))}
          </div>
        </div>

        {recipe.tools.length > 0 && (
          <div className="recipe-section">
            <h2 className="section-title">필요한 도구</h2>
            <div className="tools-list">
              {recipe.tools.map((tool) => (
                <span key={tool.id} className="tool">
                  {tool.icon && <span>{tool.icon}</span>}
                  {tool.name}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="recipe-section">
          <h2 className="section-title">조리 과정</h2>
          <div className="steps-list">
            {recipe.steps.map((step) => {
              const activeTimerForStep = localTimers.find(t => t.stepIndex === step.stepIndex)
              const hasActiveTimer = !!activeTimerForStep
              
              return (
                <div key={step.stepIndex} className="step">
                  <div className="step-header">
                    <span className="step-number">Step {step.stepIndex}</span>
                    {step.durationSec && !hasActiveTimer && (
                      <Button
                        variant="secondary"
                        size="small"
                        onClick={() => handleStartTimer(step.stepIndex, step.durationSec)}
                      >
                        ⏱️ 타이머 시작
                      </Button>
                    )}
                  </div>
                  
                  {hasActiveTimer && (
                    <InlineTimer 
                      timer={activeTimerForStep}
                      onPause={() => pauseTimer(activeTimerForStep.id)}
                      onResume={() => resumeTimer(activeTimerForStep.id)}
                      onStop={() => stopTimer(activeTimerForStep.id)}
                      onUpdate={(remaining) => updateTimer(activeTimerForStep.id, remaining)}
                    />
                  )}
                  
                  <p className="step-description">{step.description}</p>
                  {step.image && (
                    <img src={step.image} alt={`Step ${step.stepIndex}`} className="step-image" />
                  )}
                  {step.tip && (
                    <div className="step-tip">
                      <span className="tip-icon">💡</span>
                      {step.tip}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="recipe-footer">
          <div className="recipe-author">
            <span>작성자: {recipe.author.name}</span>
          </div>
        </div>
      </div>

      {showCartModal && (
        <div className="cart-modal-overlay" onClick={() => setShowCartModal(false)}>
          <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="cart-modal-title">장바구니에 담기</h3>
            <p className="cart-modal-text">
              이 레시피의 재료를 장바구니에 담겠습니까?
            </p>
            <div className="cart-modal-ingredients">
              {recipe.ingredients.map((ing, idx) => (
                <div key={idx} className="cart-modal-ingredient">
                  <span className="ingredient-icon">{getIngredientIcon(ing.name)}</span>
                  <span>{ing.name} {ing.amount} {ing.unit}</span>
                </div>
              ))}
            </div>
            <div className="cart-modal-actions">
              <Button variant="outline" onClick={() => setShowCartModal(false)}>
                취소
              </Button>
              <Button variant="primary" onClick={handleConfirmCart}>
                확인
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Inline Timer Component
const InlineTimer: React.FC<any> = ({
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
        clearInterval(interval)
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('🎉 타이머 완료!', {
            body: `스텝 ${timer.stepIndex}: ${timer.stepDescription}의 조리시간이 완료되었습니다!`,
            icon: '/dog-icon.svg',
          })
        }
      }
    }, 100)

    return () => clearInterval(interval)
  }, [timer.isPaused, timer.startedAt, timer.durationSec, onUpdate, remaining, timer])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const progress = timer.durationSec > 0 ? (remaining / timer.durationSec) * 100 : 0
  const isFinished = remaining === 0

  return (
    <div className={`inline-timer ${isFinished ? 'finished' : ''}`}>
      <div className="inline-timer-main">
        <div className="inline-timer-display">
          <div className="inline-timer-time-text">
            {isFinished ? '🎉' : formatTime(remaining)}
          </div>
          {!isFinished && <div className="inline-timer-label">남은 시간</div>}
        </div>
        <div className="inline-timer-controls">
          {!timer.isPaused && !isFinished && (
            <button className="inline-timer-btn" onClick={onPause}>
              ⏸
            </button>
          )}
          {timer.isPaused && !isFinished && (
            <button className="inline-timer-btn" onClick={onResume}>
              ▶
            </button>
          )}
          <button className="inline-timer-btn stop" onClick={onStop}>
            ✕
          </button>
        </div>
      </div>
      {!isFinished && (
        <div className="inline-timer-progress-bar">
          <div 
            className="inline-timer-progress-fill" 
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  )
}

