import { create } from 'zustand'
import { Recipe, ActiveTimer } from '@/types'

interface RecipeState {
  recipes: Recipe[]
  activeTimers: ActiveTimer[]
  bookmarkedRecipeIds: Set<string>

  // Actions
  addRecipe: (recipe: Recipe) => void
  updateRecipe: (id: string, updates: Partial<Recipe>) => void
  deleteRecipe: (id: string) => void
  toggleBookmark: (recipeId: string) => void
  
  // Timer actions
  startTimer: (recipeId: string, stepIndex: number, durationSec: number) => void
  pauseTimer: (timerId: string) => void
  resumeTimer: (timerId: string) => void
  stopTimer: (timerId: string) => void
  updateTimer: (timerId: string, remainingSec: number) => void
}

// 샘플 데이터
const sampleRecipes: Recipe[] = [
  {
    id: '1',
    title: '토마토 파스타',
    coverImage: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800',
    servings: 2,
    totalTime: 30,
    difficulty: 'easy',
    tags: ['파스타', '이탈리안', '간단'],
    ingredients: [
      { id: '1', name: '스파게티', amount: '200', unit: 'g' },
      { id: '2', name: '토마토', amount: '2', unit: '개' },
      { id: '3', name: '마늘', amount: '3', unit: '쪽' },
      { id: '4', name: '올리브 오일', amount: '2', unit: 'Tbsp' },
    ],
    tools: [
      { id: '1', name: '팬', icon: '🍳' },
      { id: '2', name: '뚝배기', icon: '🔥' },
    ],
    steps: [
      {
        stepIndex: 1,
        description: '스파게티 면을 끓는 물에 넣고 삶습니다',
        image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400',
        durationSec: 420, // 7분
        autoNext: true,
        tip: '면이 알 dente가 될 때까지',
      },
      {
        stepIndex: 2,
        description: '팬에 올리브 오일을 두르고 마늘을 볶습니다',
        image: 'https://images.unsplash.com/photo-1613485530607-d04848a126be?w=400',
        durationSec: 120, // 2분
        autoNext: false,
        tip: '마늘이 노란색이 되면 불을 줄이세요',
      },
      {
        stepIndex: 3,
        description: '토마토를 넣고 볶다가 익힌 면과 섞습니다',
        durationSec: 60, // 1분
        autoNext: false,
      },
    ],
    author: {
      id: 'user1',
      name: '주방장 강아지',
      avatar: 'https://images.unsplash.com/photo-1534361960057-19889dbdf1bb?w=100',
    },
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    isBookmarked: true,
  },
  {
    id: '2',
    title: '계란볶음밥',
    coverImage: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800',
    servings: 1,
    totalTime: 15,
    difficulty: 'easy',
    tags: ['한식', '초간단', '아침식사'],
    ingredients: [
      { id: '1', name: '밥', amount: '1', unit: '공기' },
      { id: '2', name: '계란', amount: '2', unit: '개' },
      { id: '3', name: '대파', amount: '1/2', unit: '대' },
      { id: '4', name: '식용유', amount: '1', unit: 'Tbsp' },
    ],
    tools: [
      { id: '1', name: '후라이팬', icon: '🍳' },
    ],
    steps: [
      {
        stepIndex: 1,
        description: '계란을 풀어서 팬에 익힙니다',
        durationSec: 180, // 3분
        autoNext: true,
      },
      {
        stepIndex: 2,
        description: '밥을 넣고 볶습니다',
        durationSec: 180, // 3분
        autoNext: false,
      },
      {
        stepIndex: 3,
        description: '대파와 간장을 넣고 마무리합니다',
        durationSec: 60, // 1분
        autoNext: false,
      },
    ],
    author: {
      id: 'user2',
      name: '똑똑한 고양이',
      avatar: 'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=100',
    },
    createdAt: '2024-01-10T14:30:00Z',
    updatedAt: '2024-01-10T14:30:00Z',
  },
]

export const useRecipeStore = create<RecipeState>((set, get) => ({
  recipes: sampleRecipes,
  activeTimers: [],
  bookmarkedRecipeIds: new Set(['1']),

  addRecipe: (recipe) =>
    set((state) => ({
      recipes: [recipe, ...state.recipes],
    })),

  updateRecipe: (id, updates) =>
    set((state) => ({
      recipes: state.recipes.map((recipe) =>
        recipe.id === id ? { ...recipe, ...updates } : recipe
      ),
    })),

  deleteRecipe: (id) =>
    set((state) => ({
      recipes: state.recipes.filter((recipe) => recipe.id !== id),
    })),

  toggleBookmark: (recipeId) =>
    set((state) => {
      const newBookmarked = new Set(state.bookmarkedRecipeIds)
      if (newBookmarked.has(recipeId)) {
        newBookmarked.delete(recipeId)
      } else {
        newBookmarked.add(recipeId)
      }
      return {
        bookmarkedRecipeIds: newBookmarked,
        recipes: state.recipes.map((recipe) =>
          recipe.id === recipeId
            ? { ...recipe, isBookmarked: newBookmarked.has(recipeId) }
            : recipe
        ),
      }
    }),

  startTimer: (recipeId, stepIndex, durationSec) => {
    const recipe = get().recipes.find((r) => r.id === recipeId)
    if (!recipe) return

    const timerId = `${recipeId}-${stepIndex}-${Date.now()}`
    const newTimer: ActiveTimer = {
      id: timerId,
      recipeId,
      recipeTitle: recipe.title,
      stepIndex,
      stepDescription: recipe.steps[stepIndex - 1].description,
      durationSec,
      remainingSec: durationSec,
      isPaused: false,
      startedAt: Date.now(),
    }

    set((state) => ({
      activeTimers: [...state.activeTimers, newTimer],
    }))
  },

  pauseTimer: (timerId) =>
    set((state) => ({
      activeTimers: state.activeTimers.map((timer) =>
        timer.id === timerId ? { ...timer, isPaused: true } : timer
      ),
    })),

  resumeTimer: (timerId) =>
    set((state) => ({
      activeTimers: state.activeTimers.map((timer) =>
        timer.id === timerId
          ? { ...timer, isPaused: false, startedAt: Date.now() }
          : timer
      ),
    })),

  stopTimer: (timerId) =>
    set((state) => ({
      activeTimers: state.activeTimers.filter((timer) => timer.id !== timerId),
    })),

  updateTimer: (timerId, remainingSec) =>
    set((state) => ({
      activeTimers: state.activeTimers.map((timer) =>
        timer.id === timerId ? { ...timer, remainingSec } : timer
      ),
    })),
}))

