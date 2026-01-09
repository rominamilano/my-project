import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Users from './Users.tsx'
import Button from '@mui/material/Button'
import { BrowserRouter } from 'react-router-dom';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* BrowserRouter enables client-side routing */}
    <BrowserRouter>
      <App />
    </BrowserRouter>

  
  </StrictMode>,
)

export default function ButtonUsage() {
  return <Button variant="contained">Hello world</Button>;
}
