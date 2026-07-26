import React from 'react'
import ReactDOM from 'react-dom/client'
// Los estilos base van ANTES que los componentes: si se importan después,
// se inyectan al final y ganan la cascada sobre el CSS de cada componente
// (p. ej. .btn anulaba el display:none de .nav__cta-mobile).
import './index.css'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
