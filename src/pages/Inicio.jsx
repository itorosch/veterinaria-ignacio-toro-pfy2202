import React from 'react'
import { Link } from 'react-router-dom'

function Inicio() {
  return (
    <div className="max-w-2xl mx-auto text-center py-12">
      <div className="text-8xl mb-6">🐾</div>
      <h2 className="text-3xl font-bold text-teal-700 mb-3">
        Bienvenido a Cuidado Animal
      </h2>
      <p className="text-gray-500 text-lg mb-8">
        Sistema de gestión de clientes, mascotas y atenciones veterinarias.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/clientes"
          className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-xl font-semibold text-lg transition-colors"
        >
          👥 Ver Clientes
        </Link>
        <Link
          to="/atenciones"
          className="bg-white border-2 border-teal-600 text-teal-600 hover:bg-teal-50 px-8 py-3 rounded-xl font-semibold text-lg transition-colors"
        >
          📅 Ver Atenciones
        </Link>
      </div>
    </div>
  )
}

export default Inicio
