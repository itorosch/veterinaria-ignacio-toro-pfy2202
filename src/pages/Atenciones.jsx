import React from 'react'
import { useState, useEffect } from 'react'

function Atenciones() {
  const hoy = new Date().toISOString().split('T')[0]
  const [fecha, setFecha] = useState('2025-05-10')
  const [atenciones, setAtenciones] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetch(`/api/atenciones?fecha=${fecha}`)
      .then(resp => {
        if (!resp.ok) throw new Error(resp.status + ' - ' + resp.statusText)
        return resp.json()
      })
      .then(data => {
        setAtenciones(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [fecha])

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📅 Atenciones Agendadas</h2>

      <div className="mb-6 flex items-center gap-3">
        <label htmlFor="fecha-filtro" className="font-medium text-gray-700">Filtrar por día:</label>
        <input
          id="fecha-filtro"
          type="date"
          value={fecha}
          onChange={e => setFecha(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
      </div>

      {loading && <p className="text-center mt-10 text-gray-500">Cargando atenciones...</p>}
      {error && <p className="text-center mt-10 text-red-500">Error: {error}</p>}

      {!loading && !error && atenciones.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <p className="text-5xl mb-3">📭</p>
          <p>No hay atenciones para este día.</p>
        </div>
      )}

      {!loading && !error && atenciones.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-xl shadow-sm border border-gray-200">
            <thead>
              <tr className="bg-teal-600 text-white">
                <th className="px-4 py-3 text-left text-sm font-semibold">Hora</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Veterinario</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Mascota</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Dueño</th>
              </tr>
            </thead>
            <tbody>
              {atenciones.map((atencion, index) => (
                <tr
                  key={atencion.id}
                  className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  <td className="px-4 py-3 text-sm font-medium text-teal-700">{atencion.hora}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{atencion.veterinario}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">🐾 {atencion.mascota}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">👤 {atencion.dueno}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-400 mt-2 text-right">
            Mostrando {atenciones.length} atención{atenciones.length !== 1 ? 'es' : ''} (máx. 8 por día)
          </p>
        </div>
      )}
    </div>
  )
}

export default Atenciones
