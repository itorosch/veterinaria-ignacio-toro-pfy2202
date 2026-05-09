import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { afterEach, describe, it, expect, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from '../store/store'
import TarjetaCliente from './TarjetaCliente'

afterEach(cleanup)

const clienteMock = {
  id: 1,
  nombre: 'María González',
  telefono: '+56 9 1234 5678',
  direccion: 'Av. Providencia 1234',
  mascotas: [
    { id: 1, nombre: 'Luna', especie: 'Perro', raza: 'Labrador', edad: 3, historialMedico: 'OK' }
  ]
}

const renderTarjeta = () => render(
  <Provider store={store}>
    <MemoryRouter>
      <TarjetaCliente cliente={clienteMock} />
    </MemoryRouter>
  </Provider>
)

describe('TarjetaCliente:', () => {
  it('muestra el nombre del cliente', () => {
    renderTarjeta()
    expect(screen.getByText('María González')).toBeDefined()
  })

  it('muestra el teléfono del cliente', () => {
    renderTarjeta()
    expect(screen.getByText('+56 9 1234 5678')).toBeDefined()
  })

  it('muestra la dirección del cliente', () => {
    renderTarjeta()
    expect(screen.getByText(/Av. Providencia/i)).toBeDefined()
  })

  it('muestra la cantidad de mascotas', () => {
    renderTarjeta()
    expect(screen.getByText(/1 mascota/i)).toBeDefined()
  })

  it('muestra el botón "Ver detalle"', () => {
    renderTarjeta()
    expect(screen.getByText('Ver detalle')).toBeDefined()
  })

  it('el link apunta a la ruta correcta del cliente', () => {
    renderTarjeta()
    const link = screen.getByRole('link', { name: /Ver detalle/i })
    expect(link.getAttribute('href')).toBe('/cliente/1')
  })
})
