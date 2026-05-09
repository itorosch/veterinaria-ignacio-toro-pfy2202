import { createSlice } from '@reduxjs/toolkit'

const clientesSlice = createSlice({
  name: 'clientes',
  initialState: {
    clienteSeleccionado: null,
  },
  reducers: {
    seleccionarCliente(state, action) {
      state.clienteSeleccionado = action.payload
    },
    limpiarCliente(state) {
      state.clienteSeleccionado = null
    },
  },
})

export const { seleccionarCliente, limpiarCliente } = clientesSlice.actions
export default clientesSlice.reducer
