import React from 'react'
import { Link } from 'react-router-dom'
import { Recipe } from '@/types'
import { useRecipeStore } from '@/stores/recipeStore'
import './RecipeCard.css'

interface RecipeCardProps {
  recipe: Recipe
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  const toggleBookmark = useRecipeStore((state) => state.toggleBookmark)

  const difficultyLabels = {
    easy: '쉬움',
    medium: '보통',
    hard: '어려움',
  }

  return (
    <Link to={`/recipe/${recipe.id}`} className="recipe-card">
      <div className="recipe-card-image">
        {recipe.coverImage ? (
          <img src={recipe.coverImage} alt={recipe.title} />
        ) : (
          <div className="recipe-card-placeholder">🍳</div>
        )}
        <button
          className={`recipe-card-bookmark ${recipe.isBookmarked ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault()
            toggleBookmark(recipe.id)
          }}
        >
          {recipe.isBookmarked ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="recipe-card-content">
        <h3 className="recipe-card-title">{recipe.title}</h3>

        <div className="recipe-card-meta">
          <span className="recipe-card-time">
            ⏱️ {recipe.totalTime}분
          </span>
          <span className="recipe-card-difficulty">
            {difficultyLabels[recipe.difficulty]}
          </span>
        </div>

        {recipe.tags.length > 0 && (
          <div className="recipe-card-tags">
            {recipe.tags.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="recipe-card-tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}

