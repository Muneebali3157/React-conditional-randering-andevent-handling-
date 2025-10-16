import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import Event from './event.jsx'
import Event2 from './event2.jsx'
import Event3 from './event3.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
    <Event />
    <Event2 />
    <Event3 />
  </StrictMode>,
)
