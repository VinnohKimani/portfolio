import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import './index.css'
import { NavigationBar } from './Nav'
import { Home } from 'lucide-react';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      {" "}
      <NavigationBar />
      <Home />
    </BrowserRouter>
  </StrictMode>
);
