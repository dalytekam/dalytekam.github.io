import { hydrateRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const root = document.getElementById('root')

if (import.meta.env.DEV) {
  const { createRoot } = await import('react-dom/client')
  createRoot(root).render(<App />)
} else {
  hydrateRoot(root, <App />)
}
