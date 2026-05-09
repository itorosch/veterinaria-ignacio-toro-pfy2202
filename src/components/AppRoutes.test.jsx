import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, it, expect, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from '../store/store'
import AppRoutes from './AppRoutes'

afterEach(cleanup)

// Mock fetch para que las páginas no fallen al cargar
beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve([]) })
  )
})

const renderRoutes = (initialEntry = '/') => render(
  <Provider store={store}>
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes />
    </MemoryRouter>
  </Provider>
)

describe('AppRoutes:', () => {
  it('muestra la página de Inicio en ruta /', () => {
    renderRoutes('/')
    expect(screen.getByText(/Bienvenido a Cuidado Animal/i)).toBeDefined()
  })

  it('muestra la página de Clientes en ruta /clientes', () => {
    renderRoutes('/clientes')
    expect(screen.getByText(/Cargando clientes/i)).toBeDefined()
  })

  it('muestra la página de Atenciones en ruta /atenciones', () => {
    renderRoutes('/atenciones')
    expect(screen.getByText(/Atenciones Agendadas/i)).toBeDefined()
  })
})
