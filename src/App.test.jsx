import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, it, expect, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './store/store'
import App from './App'

afterEach(cleanup)

beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve([]) })
  )
})

const renderApp = () => render(
  <Provider store={store}>
    <MemoryRouter>
      <App />
    </MemoryRouter>
  </Provider>
)

describe('App:', () => {
  it('muestra el nombre de la veterinaria', () => {
    renderApp()
    expect(screen.getByText('Cuidado Animal')).toBeDefined()
  })

  it('muestra el subtítulo del sistema', () => {
    renderApp()
    const items = screen.getAllByText(/Sistema de Gestión/i)
    expect(items.length).toBeGreaterThan(0)
  })

  it('muestra el footer con el nombre del alumno', () => {
    renderApp()
    expect(screen.getByText(/Ignacio Toro/i)).toBeDefined()
  })

  it('muestra el menú de navegación', () => {
    renderApp()
    expect(screen.getByRole('navigation')).toBeDefined()
  })
})
