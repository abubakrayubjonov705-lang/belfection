import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function App() {
  return (
    <main className="grid min-h-screen place-content-center bg-rose-50 text-center text-rose-950">
      <h1 className="font-serif text-6xl tracking-tight sm:text-8xl">Bellfection</h1>
      <p className="mt-5 text-sm tracking-widest">Скоро открытие</p>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
