import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import Homeroute from './routes/home-route'
import './css/index.css'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Router yönetimi */}
    <BrowserRouter>
      <Homeroute />
    </BrowserRouter>
  </StrictMode>,
)
