import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { PageLayout } from '@/components/layout/PageLayout'
import { Home } from '@/pages/Home'
import { Browse } from '@/pages/Browse'
import { Register } from '@/pages/Register'
import { Cart } from '@/pages/Cart'
import { My } from '@/pages/My'
import { RecipeDetail } from '@/pages/RecipeDetail'
import '@/styles/GlobalStyles.css'

function App() {
  return (
    <BrowserRouter>
      <PageLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/my" element={<My />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
        </Routes>
      </PageLayout>
    </BrowserRouter>
  )
}

export default App

