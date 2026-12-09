import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* BrowserRouter keeps the URL in the address bar in sync with the page shown. */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
