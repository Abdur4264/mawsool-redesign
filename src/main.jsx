import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Always open at the top. Browsers otherwise return to the old scroll position on refresh,
// so the loader would lift onto the middle of the page.
history.scrollRestoration = 'manual'
window.scrollTo({ top: 0, behavior: 'instant' })

createRoot(document.getElementById('root')).render(<App />)
