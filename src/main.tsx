import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import GradeApp from './GradeApp.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <GradeApp />
  </StrictMode>,
)
