import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './components/app/App.tsx'
import {BrowserRouter} from "react-router-dom";
import {ShopProvider} from "./context/ShopProvider.tsx";
import AuthProvider from "./context/AuthProvider.tsx";


const container = document.getElementById('root')

if (!container) {
  throw new Error('Container #app not found');
}

createRoot(container).render(
  <StrictMode>
    <AuthProvider>
      <ShopProvider>
        <BrowserRouter basename="/krivolesye">
          <App />
        </BrowserRouter>
      </ShopProvider>
    </AuthProvider>
  </StrictMode>,
)
