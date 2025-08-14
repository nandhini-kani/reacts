import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Comp from './comp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Comp />
  </StrictMode>,
)
