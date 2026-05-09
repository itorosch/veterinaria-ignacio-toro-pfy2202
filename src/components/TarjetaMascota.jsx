import React from 'react'

const iconoEspecie = (especie) => {
  const mapa = {
    Perro: '🐕',
    Gato: '🐈',
    Ave: '🐦',
    Conejo: '🐇',
  }
  return mapa[especie] || '🐾'
}

function TarjetaMascota({ mascota }) {
  return (
    <div className="bg-teal-50 border border-teal-100 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl">{iconoEspecie(mascota.especie)}</span>
        <h3 className="font-bold text-teal-800 text-base">{mascota.nombre}</h3>
      </div>
      <p className="text-sm text-gray-600"><span className="font-medium">Especie:</span> {mascota.especie}</p>
      <p className="text-sm text-gray-600"><span className="font-medium">Raza:</span> {mascota.raza}</p>
      <p className="text-sm text-gray-600"><span className="font-medium">Edad:</span> {mascota.edad} año{mascota.edad !== 1 ? 's' : ''}</p>
      <p className="text-sm text-gray-600 mt-2"><span className="font-medium">Historial:</span> {mascota.historialMedico}</p>
    </div>
  )
}

export default TarjetaMascota
