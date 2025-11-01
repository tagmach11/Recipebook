import React from 'react'
import { useRecipeStore } from '@/stores/recipeStore'
import { useCartStore } from '@/stores/cartStore'
import { RecipeCard } from '@/components/common/RecipeCard'
import hamuIcon from '@/assets/Hamu.png'
import './Home.css'

export const Home: React.FC = () => {
  const recipes = useRecipeStore((state) => state.recipes)
  const bookmarkedRecipes = recipes.filter((r) => r.isBookmarked)
  const recentRecipes = recipes.slice(0, 6)

  return (
    <div className="home-page">
      <div className="home-header">
        <h1 className="home-title">
          <img src={hamuIcon} alt="Hamu" className="home-icon-img" />
          오늘 뭐 먹지?
        </h1>
        <p className="home-subtitle">맛있는 레시피를 찾아보세요</p>
      </div>


      <section className="home-section">
        <h2 className="section-title">
          <span className="section-icon">⭐</span>
          즐겨찾기
        </h2>
        {bookmarkedRecipes.length > 0 ? (
          <div className="recipe-grid">
            {bookmarkedRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>아직 즐겨찾는 레시피가 없습니다</p>
          </div>
        )}
      </section>

      <section className="home-section">
        <h2 className="section-title">
          <span className="section-icon">🔥</span>
          추천 레시피
        </h2>
        <div className="recipe-grid">
          {recentRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>
    </div>
  )
}

