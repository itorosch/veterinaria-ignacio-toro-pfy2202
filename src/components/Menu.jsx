import React from 'react'
import { NavLink } from 'react-router-dom'

function Menu() {
  const linkClass = ({ isActive }) =>
    `block px-4 py-3 rounded-lg font-medium transition-colors ${
      isActive
        ? 'bg-teal-600 text-white'
        : 'text-gray-700 hover:bg-teal-50 hover:text-teal-700'
    }`

  return (
    <nav className="w-full md:w-56 bg-white border-r border-gray-200 p-4 flex flex-col gap-2 shadow-sm" aria-label="Menú principal">
      <p className="text-xs uppercase text-gray-400 tracking-widest mb-2 px-2">Navegación</p>
      <NavLink to="/" end className={linkClass}>
        🏠 Inicio
      </NavLink>
      <NavLink to="/clientes" className={linkClass}>
        👥 Clientes
      </NavLink>
      <NavLink to="/atenciones" className={linkClass}>
        📅 Atenciones
      </NavLink>
    </nav>
  )
}

export default Menu
