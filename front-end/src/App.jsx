import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


import { Routes, Route } from "react-router-dom";
import { Home } from "./components/home.jsx";
import WatchPage from "./components/watchPage.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/watch/:id" element={<WatchPage />} />
    </Routes>
  );
}
export default App
