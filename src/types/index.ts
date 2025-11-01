// 레시피 데이터 구조
export interface Ingredient {
  id: string
  name: string
  amount: string
  unit: string
}

export interface Tool {
  id: string
  name: string
  icon?: string
}

export interface Step {
  stepIndex: number
  description: string
  image?: string
  durationSec?: number // 등록자가 설정한 타이머 시간 (초 단위)
  autoNext: boolean
  tip?: string
}

export interface Recipe {
  id: string
  title: string
  coverImage?: string
  servings: number
  totalTime: number // 총 조리 시간 (분 단위)
  difficulty: 'easy' | 'medium' | 'hard'
  tags: string[]
  ingredients: Ingredient[]
  tools: Tool[]
  steps: Step[]
  author: {
    id: string
    name: string
    avatar?: string
  }
  createdAt: string
  updatedAt: string
  isBookmarked?: boolean
}

// 타이머 상태
export interface ActiveTimer {
  id: string
  recipeId: string
  recipeTitle: string
  stepIndex: number
  stepDescription: string
  durationSec: number
  remainingSec: number
  isPaused: boolean
  startedAt: number
}

// 난이도 타입
export type Difficulty = 'easy' | 'medium' | 'hard'

// 정렬 옵션
export type SortOption = 'popular' | 'recent' | 'time'

// 등록 단계
export type RegisterStep = 'basic' | 'ingredients' | 'tools' | 'steps' | 'preview'

