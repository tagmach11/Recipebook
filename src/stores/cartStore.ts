import { create } from 'zustand'
import { Ingredient } from '@/types'

export interface CartItem extends Ingredient {
  id: string
  recipeId?: string
  recipeTitle?: string
}

interface CartState {
  items: CartItem[]
  
  addItems: (items: CartItem[]) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, amount: string) => void
  clearCart: () => void
  getTotalItems: () => number
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addItems: (newItems) =>
    set((state) => {
      const updatedItems = [...state.items]
      
      newItems.forEach((newItem) => {
        const existingIndex = updatedItems.findIndex(
          (item) => item.name === newItem.name && item.unit === newItem.unit
        )
        
        if (existingIndex >= 0) {
          // 기존 아이템이 있으면 수량 추가
          const existing = updatedItems[existingIndex]
          const existingAmount = parseFloat(existing.amount)
          const newAmount = parseFloat(newItem.amount)
          updatedItems[existingIndex] = {
            ...existing,
            amount: String(existingAmount + newAmount),
          }
        } else {
          // 새 아이템 추가
          updatedItems.push(newItem)
        }
      })
      
      return { items: updatedItems }
    }),

  removeItem: (itemId) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== itemId),
    })),

  updateQuantity: (itemId, amount) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === itemId ? { ...item, amount } : item
      ),
    })),

  clearCart: () => set({ items: [] }),

  getTotalItems: () => {
    return get().items.length
  },
}))

