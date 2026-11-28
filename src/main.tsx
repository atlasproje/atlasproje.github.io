import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { LanguageProvider } from './context/LanguageContext'
import { RouterProvider } from './lib/router'

const root = document.getElementById('root')!
const app = (
  <React.StrictMode>
    <RouterProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </RouterProvider>
  </React.StrictMode>
)

// Built pages arrive pre-rendered (scripts/prerender.mjs): attach to that HTML.
// In dev the root is empty, so render from scratch.
if (root.firstElementChild) {
  ReactDOM.hydrateRoot(root, app)
} else {
  ReactDOM.createRoot(root).render(app)
}
