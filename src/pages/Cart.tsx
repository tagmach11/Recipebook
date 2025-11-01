import React from 'react'
import { useCartStore } from '@/stores/cartStore'
import { getIngredientIcon } from '@/utils/ingredientIcons'
import { Button } from '@/components/common/Button'
import './Cart.css'

export const Cart: React.FC = () => {
  const items = useCartStore((state) => state.items)
  const removeItem = useCartStore((state) => state.removeItem)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const clearCart = useCartStore((state) => state.clearCart)

  const handleQuantityChange = (itemId: string, newQuantity: string) => {
    if (newQuantity === '0' || newQuantity === '') {
      removeItem(itemId)
    } else {
      updateQuantity(itemId, newQuantity)
    }
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1 className="cart-title">
          <span className="cart-icon">🛒</span>
          장바구니
        </h1>
        {items.length > 0 && (
          <button className="clear-cart-btn" onClick={clearCart}>
            전체 삭제
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h2>장바구니가 비어있습니다</h2>
          <p>레시피를 선택하여 재료를 담아보세요</p>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-icon">{getIngredientIcon(item.name)}</div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  {item.recipeTitle && (
                    <div className="cart-item-recipe">from {item.recipeTitle}</div>
                  )}
                </div>
                <div className="cart-item-quantity">
                  <input
                    type="number"
                    value={item.amount}
                    onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                    min="0"
                    step="0.5"
                    className="quantity-input"
                  />
                  <span className="cart-item-unit">{item.unit}</span>
                </div>
                <button
                  className="cart-item-remove"
                  onClick={() => removeItem(item.id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart-footer">
            <Button variant="primary" size="large" className="checkout-btn">
              구매하기 ({items.length}개)
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

