import { BrowserRouter, Routes, Route } from "react-router"
import { lazy, Suspense } from 'react'
import App from './App.tsx'

// Lazy load Article component to reduce initial bundle size
const Article = lazy(() => import('./components/Article.tsx'))

export default function SiteRoutes() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/article/:slug" element={
            <Suspense fallback={<div style={{padding: '2rem', textAlign: 'center'}}>Loading article...</div>}>
              <Article />
            </Suspense>
          } />
        </Routes>
      </BrowserRouter>
  )
}
