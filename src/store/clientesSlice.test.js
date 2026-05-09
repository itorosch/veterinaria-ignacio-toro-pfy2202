import { describe, it, expect } from 'vitest'
import clientesReducer, { seleccionarCliente, limpiarCliente } from './clientesSlice'

describe('clientesSlice:', () => {
  const estadoInicial = { clienteSeleccionado: null }

  it('retorna el estado inicial', () => {
    expect(clientesReducer(undefined, { type: '@@INIT' })).toEqual(estadoInicial)
  })

  it('seleccionarCliente almacena el cliente', () => {
    const cliente = { id: 1, nombre: 'María González' }
    const estado = clientesReducer(estadoInicial, seleccionarCliente(cliente))
    expect(estado.clienteSeleccionado).toEqual(cliente)
  })

  it('limpiarCliente pone null el cliente seleccionado', () => {
    const estadoConCliente = { clienteSeleccionado: { id: 1, nombre: 'María González' } }
    const estado = clientesReducer(estadoConCliente, limpiarCliente())
    expect(estado.clienteSeleccionado).toBeNull()
  })

  it('seleccionarCliente reemplaza el cliente anterior', () => {
    const cliente1 = { id: 1, nombre: 'María' }
    const cliente2 = { id: 2, nombre: 'Carlos' }
    let estado = clientesReducer(estadoInicial, seleccionarCliente(cliente1))
    estado = clientesReducer(estado, seleccionarCliente(cliente2))
    expect(estado.clienteSeleccionado.nombre).toBe('Carlos')
  })
})
