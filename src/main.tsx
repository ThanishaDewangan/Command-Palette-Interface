import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PaletteProvider } from './store/palette-store'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PaletteProvider>
      <App />
    </PaletteProvider>
  </StrictMode>
)
