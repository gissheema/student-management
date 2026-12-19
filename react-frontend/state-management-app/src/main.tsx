import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'


import { Provider } from "react-redux";
import { storage } from "./app/storage.ts";



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={storage}>
      <App />
    </Provider>
  </StrictMode>,
)
