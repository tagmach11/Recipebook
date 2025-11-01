import React, { useState, useMemo } from 'react'
import { useRecipeStore } from '@/stores/recipeStore'
import { RecipeCard } from '@/components/common/RecipeCard'
import { SortOption } from '@/types'
import './Browse.css'

export const Browse: React.FC = () => {
  const recipes = useRecipeStore((state) => state.recipes)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('recent')

  const filteredAndSortedRecipes = useMemo(() => {
    let filtered = recipes

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (recipe) =>
          recipe.title.toLowerCase().includes(query) ||
          recipe.ingredients.some((ing) => ing.name.toLowerCase().includes(query)) ||
          recipe.tags.some((tag) => tag.toLowerCase().includes(query))
      )
    }

    // Sort
    const sorted = [...filtered]
    switch (sortBy) {
      case 'popular':
        // TODO: 실제로는 조회수나 좋아요 기준으로 정렬
        return sorted
      case 'time':
        return sorted.sort((a, b) => a.totalTime - b.totalTime)
      case 'recent':
      default:
        return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }
  }, [recipes, searchQuery, sortBy])

  return (
    <div className="browse-page">
      <div className="browse-header">
        <h1 className="browse-title">
          <span className="browse-icon">🔍</span>
          레시피 탐색
        </h1>
      </div>

      <div className="search-section">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="재료나 레시피 이름을 입력하세요"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="sort-filters">
          <button
            className={`sort-btn ${sortBy === 'recent' ? 'active' : ''}`}
            onClick={() => setSortBy('recent')}
          >
            최신순
          </button>
          <button
            className={`sort-btn ${sortBy === 'popular' ? 'active' : ''}`}
            onClick={() => setSortBy('popular')}
          >
            인기순
          </button>
          <button
            className={`sort-btn ${sortBy === 'time' ? 'active' : ''}`}
            onClick={() => setSortBy('time')}
          >
            조리시간순
          </button>
        </div>
      </div>

      <div className="browse-content">
        {filteredAndSortedRecipes.length > 0 ? (
          <div className="recipe-grid">
            {filteredAndSortedRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <p>검색 결과가 없습니다</p>
            <p className="empty-hint">다른 키워드로 검색해보세요</p>
          </div>
        )}
      </div>
    </div>
  )
}

