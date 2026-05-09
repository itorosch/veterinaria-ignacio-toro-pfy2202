import React from 'react'
import { useState, useEffect } from 'react'
import TarjetaCliente from '../components/TarjetaCliente'

function Clientes() {
  const [clientes, setClientes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetch('/api/clientes')
      .then(resp => {
        if (!resp.ok) throw new Error(resp.status + ' - ' + resp.statusText)
        return resp.json()
      })
      .then(data => {
        setClientes(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <p className="text-center mt-10 text-gray-500">Cargando clientes...</p>
  if (error) return <p className="text-center mt-10 text-red-500">Error: {error}</p>

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">👥 Clientes</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {clientes.map(cliente => (
          <TarjetaCliente key={cliente.id} cliente={cliente} />
        ))}
      </div>
    </div>
  )
}

export default Clientes
