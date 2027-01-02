import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './fonts.css'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Собранные заранее страницы уже с текстом: оживляем их, а не рисуем заново
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
