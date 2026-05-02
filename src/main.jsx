import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// AuthProvider import kora holo
import { AuthProvider } from './context/AuthContext.jsx' 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* AuthProvider ke App er upore dewa holo jate pura project data pay */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)