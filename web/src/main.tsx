// Pointed to by index.html
// Points to App.tsx file and loads it inside the root of index.html
// inside in strict mode
// StrictMode enables extra development checks for catching bugs
// see https://react.dev/reference/react/StrictMode
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Creates a root DOM (html element) in which react handles the further
// DOM tree of html elements. Required to render elements
// Render calls this on the entire app. Can call render on subsections?
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
