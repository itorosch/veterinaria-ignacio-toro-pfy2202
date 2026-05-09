import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Inicio from '../pages/Inicio'
import Clientes from '../pages/Clientes'
import DetalleCliente from '../pages/DetalleCliente'
import Atenciones from '../pages/Atenciones'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/clientes" element={<Clientes />} />
      <Route path="/cliente/:id" element={<DetalleCliente />} />
      <Route path="/atenciones" element={<Atenciones />} />
    </Routes>
  )
}

export default AppRoutes
