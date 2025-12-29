import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Scoreboard from './pages/ScoreBoard/Scoreboard.tsx'

import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Scoreboard />
  </StrictMode>,
)
