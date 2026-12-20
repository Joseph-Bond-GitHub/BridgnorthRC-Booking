// This is the first file the browser runs
// It finds the root element in web/index.html and renders <App />
// inside in strict mode
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
