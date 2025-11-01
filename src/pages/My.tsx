import React from 'react'
import { useRecipeStore } from '@/stores/recipeStore'
import { RecipeCard } from '@/components/common/RecipeCard'
import './My.css'

export const My: React.FC = () => {
  const recipes = useRecipeStore((state) => state.recipes)
  const myRecipes = recipes.filter((r) => r.author.id === 'current-user')

  return (
    <div className="my-page">
      <div className="my-header">
        <div className="my-profile">
          <div className="profile-avatar">🐕</div>
          <div className="profile-info">
            <h2 className="profile-name">주방장 강아지</h2>
            <p className="profile-stats">{myRecipes.length}개의 레시피</p>
          </div>
        </div>
      </div>

      <section className="my-section">
        <h3 className="section-title">
          <span className="section-icon">📝</span>
          내 레시피
        </h3>
        {myRecipes.length > 0 ? (
          <div className="recipe-grid">
            {myRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>아직 등록한 레시피가 없습니다</p>
          </div>
        )}
      </section>

      <section className="my-section">
        <h3 className="section-title">
          <span className="section-icon">⚙️</span>
          설정
        </h3>
        <div className="settings-list">
          <button className="settings-item">
            <span>🔔 알림 설정</span>
            <span>›</span>
          </button>
          <button className="settings-item">
            <span>🔊 사운드 설정</span>
            <span>›</span>
          </button>
          <button className="settings-item">
            <span>📊 단위 변환</span>
            <span>›</span>
          </button>
          <button className="settings-item">
            <span>🌐 언어</span>
            <span>›</span>
          </button>
        </div>
      </section>
    </div>
  )
}

