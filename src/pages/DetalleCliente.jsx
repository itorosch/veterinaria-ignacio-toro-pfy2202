import React from 'react'
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import TarjetaMascota from '../components/TarjetaMascota'

const QUERY_DETALLE = `
  query ObtenerDetalleCliente($id: ID!) {
    detalleCliente(id: $id) {
      id
      nombre
      telefono
      direccion
      mascotas {
        id
        nombre
        especie
        raza
        edad
        historialMedico
      }
    }
  }
`

function DetalleCliente() {
  const { id } = useParams()
  const [cliente, setCliente] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetch('/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: QUERY_DETALLE, variables: { id } })
    })
      .then(resp => {
        if (!resp.ok) throw new Error(resp.status + ' - ' + resp.statusText)
        return resp.json()
      })
      .then(json => {
        if (json.errors) throw new Error(json.errors[0].message)
        setCliente(json.data.detalleCliente)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  if (loading) return <p className="text-center mt-10 text-gray-500">Cargando detalle...</p>
  if (error) return <p className="text-center mt-10 text-red-500">Error: {error}</p>

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/clientes" className="text-teal-600 hover:underline text-sm mb-6 inline-block">
        ← Volver a Clientes
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl">👤</span>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{cliente.nombre}</h2>
            <p className="text-gray-500">📞 {cliente.telefono}</p>
            <p className="text-gray-500">📍 {cliente.direccion}</p>
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-700 mb-4">
        🐾 Mascotas ({cliente.mascotas.length})
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cliente.mascotas.map(mascota => (
          <TarjetaMascota key={mascota.id} mascota={mascota} />
        ))}
      </div>
    </div>
  )
}

export default DetalleCliente
