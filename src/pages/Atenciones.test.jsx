import { cleanup, render, screen, waitFor, fireEvent } from '@testing-library/react'
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Atenciones from './Atenciones'

afterEach(cleanup)

const atencionesMock = [
  { id: 1, fecha: '2025-05-10', hora: '09:00', veterinario: 'Dra. Patricia Vega', mascota: 'Luna', dueno: 'María González' },
  { id: 2, fecha: '2025-05-10', hora: '09:30', veterinario: 'Dr. Rodrigo Fuentes', mascota: 'Rocky', dueno: 'Carlos Pérez' }
]

describe('Atenciones:', () => {
  beforeEach(() => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(atencionesMock)
      })
    )
  })

  it('muestra el título de la página', () => {
    render(<MemoryRouter><Atenciones /></MemoryRouter>)
    expect(screen.getByText(/Atenciones Agendadas/i)).toBeDefined()
  })

  it('muestra el selector de fecha', () => {
    render(<MemoryRouter><Atenciones /></MemoryRouter>)
    expect(screen.getByLabelText(/Filtrar por día/i)).toBeDefined()
  })

  it('muestra estado de carga inicial', () => {
    render(<MemoryRouter><Atenciones /></MemoryRouter>)
    expect(screen.getByText(/Cargando atenciones/i)).toBeDefined()
  })

  it('muestra atenciones tras cargar', async () => {
    render(<MemoryRouter><Atenciones /></MemoryRouter>)
    await waitFor(() => {
      expect(screen.getByText('Dra. Patricia Vega')).toBeDefined()
    })
  })

  it('muestra el nombre de la mascota', async () => {
    render(<MemoryRouter><Atenciones /></MemoryRouter>)
    await waitFor(() => {
      expect(screen.getByText(/Luna/i)).toBeDefined()
    })
  })

  it('muestra el dueño de la mascota', async () => {
    render(<MemoryRouter><Atenciones /></MemoryRouter>)
    await waitFor(() => {
      expect(screen.getByText(/María González/i)).toBeDefined()
    })
  })

  it('muestra mensaje cuando no hay atenciones', async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve([]) })
    )
    render(<MemoryRouter><Atenciones /></MemoryRouter>)
    await waitFor(() => {
      expect(screen.getByText(/No hay atenciones/i)).toBeDefined()
    })
  })

  it('muestra error cuando fetch falla', async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({ ok: false, status: 500, statusText: 'Error' })
    )
    render(<MemoryRouter><Atenciones /></MemoryRouter>)
    await waitFor(() => {
      expect(screen.getByText(/Error/i)).toBeDefined()
    })
  })
})
