import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Footer from './components/Footer.jsx'
import Medium from "./components/Medium.jsx"
import Middle from "./components/Middle.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
    <Middle/>
    <Medium/>
    <Footer/>
  </StrictMode>,
)
