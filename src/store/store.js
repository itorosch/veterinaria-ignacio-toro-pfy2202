import { configureStore } from '@reduxjs/toolkit'
import clientesReducer from './clientesSlice'

const store = configureStore({
  reducer: {
    clientes: clientesReducer,
  },
})

export default store
