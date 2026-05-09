import { cleanup, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from '../store/store'
import Clientes from './Clientes'

afterEach(cleanup)

const clientesMock = [
  {
    id: 1,
    nombre: 'María González',
    telefono: '+56 9 1234 5678',
    direccion: 'Av. Providencia 1234',
    mascotas: [{ id: 1, nombre: 'Luna', especie: 'Perro', raza: 'Labrador', edad: 3, historialMedico: 'OK' }]
  },
  {
    id: 2,
    nombre: 'Carlos Pérez',
    telefono: '+56 9 8765 4321',
    direccion: 'Calle Las Flores 456',
    mascotas: [{ id: 2, nombre: 'Rocky', especie: 'Perro', raza: 'Bulldog', edad: 2, historialMedico: 'OK' }]
  }
]

describe('Clientes:', () => {
  beforeEach(() => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(clientesMock)
      })
    )
  })

  it('muestra estado de carga inicial', () => {
    render(
      <Provider store={store}>
        <MemoryRouter><Clientes /></MemoryRouter>
      </Provider>
    )
    expect(screen.getByText(/Cargando clientes/i)).toBeDefined()
  })

  it('muestra los clientes tras cargar', async () => {
    render(
      <Provider store={store}>
        <MemoryRouter><Clientes /></MemoryRouter>
      </Provider>
    )
    await waitFor(() => {
      expect(screen.getByText('María González')).toBeDefined()
    })
  })

  it('muestra el título de la página', async () => {
    render(
      <Provider store={store}>
        <MemoryRouter><Clientes /></MemoryRouter>
      </Provider>
    )
    await waitFor(() => {
      expect(screen.getByText(/👥 Clientes/i)).toBeDefined()
    })
  })

  it('muestra error cuando fetch falla', async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({ ok: false, status: 500, statusText: 'Server Error' })
    )
    render(
      <Provider store={store}>
        <MemoryRouter><Clientes /></MemoryRouter>
      </Provider>
    )
    await waitFor(() => {
      expect(screen.getByText(/Error/i)).toBeDefined()
    })
  })
})
