import { cleanup, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from '../store/store'
import DetalleCliente from './DetalleCliente'

afterEach(cleanup)

const clienteMock = {
  id: '1',
  nombre: 'María González',
  telefono: '+56 9 1234 5678',
  direccion: 'Av. Providencia 1234',
  mascotas: [
    { id: '1', nombre: 'Luna', especie: 'Perro', raza: 'Labrador', edad: 3, historialMedico: 'Vacunas al día.' }
  ]
}

const renderDetalle = () => render(
  <Provider store={store}>
    <MemoryRouter initialEntries={['/cliente/1']}>
      <Routes>
        <Route path="/cliente/:id" element={<DetalleCliente />} />
      </Routes>
    </MemoryRouter>
  </Provider>
)

describe('DetalleCliente:', () => {
  beforeEach(() => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ data: { detalleCliente: clienteMock } })
      })
    )
  })

  it('muestra estado de carga inicial', () => {
    renderDetalle()
    expect(screen.getByText(/Cargando detalle/i)).toBeDefined()
  })

  it('muestra el nombre del cliente tras cargar', async () => {
    renderDetalle()
    await waitFor(() => {
      expect(screen.getByText('María González')).toBeDefined()
    })
  })

  it('muestra el teléfono del cliente', async () => {
    renderDetalle()
    await waitFor(() => {
      expect(screen.getByText(/\+56 9 1234 5678/)).toBeDefined()
    })
  })

  it('muestra la mascota del cliente', async () => {
    renderDetalle()
    await waitFor(() => {
      expect(screen.getByText('Luna')).toBeDefined()
    })
  })

  it('muestra enlace para volver a clientes', async () => {
    renderDetalle()
    await waitFor(() => {
      expect(screen.getByText(/Volver a Clientes/i)).toBeDefined()
    })
  })

  it('muestra error si fetch falla', async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({ ok: false, status: 500, statusText: 'Error' })
    )
    renderDetalle()
    await waitFor(() => {
      expect(screen.getByText(/Error/i)).toBeDefined()
    })
  })
})
