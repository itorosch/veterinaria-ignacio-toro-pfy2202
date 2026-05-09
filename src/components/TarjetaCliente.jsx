import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { seleccionarCliente } from '../store/clientesSlice'

function TarjetaCliente({ cliente }) {
  const dispatch = useDispatch()

  const handleSeleccionar = () => {
    dispatch(seleccionarCliente(cliente))
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-3xl">👤</span>
        <div>
          <h2 className="font-bold text-gray-800 text-lg">{cliente.nombre}</h2>
          <p className="text-sm text-gray-500">{cliente.telefono}</p>
        </div>
      </div>
      <p className="text-sm text-gray-500 mb-1">📍 {cliente.direccion}</p>
      <p className="text-sm text-teal-600 font-medium mb-4">
        🐾 {cliente.mascotas.length} mascota{cliente.mascotas.length !== 1 ? 's' : ''}
      </p>
      <Link
        to={`/cliente/${cliente.id}`}
        onClick={handleSeleccionar}
        className="block text-center bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg text-sm font-medium transition-colors"
      >
        Ver detalle
      </Link>
    </div>
  )
}

export default TarjetaCliente
