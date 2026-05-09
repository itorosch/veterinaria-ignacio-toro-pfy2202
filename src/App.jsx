import React from 'react'
import Menu from './components/Menu'
import AppRoutes from './components/AppRoutes'

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-6 bg-teal-700 text-white shadow-md">
        <div className="flex items-center gap-3">
          <span className="text-4xl">🐾</span>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Cuidado Animal
            </h1>
            <p className="text-teal-200 text-sm mt-1 tracking-widest uppercase">
              Veterinaria · Sistema de Gestión
            </p>
          </div>
        </div>
      </header>

      <div className="flex flex-col md:flex-row flex-1">
        <Menu />
        <main className="flex-1 p-6 bg-gray-50">
          <AppRoutes />
        </main>
      </div>

      <footer className="p-4 bg-teal-800 text-white text-center text-sm font-semibold">
        Ignacio Toro · PFY2202 · Cuidado Animal
      </footer>
    </div>
  )
}

export default App
