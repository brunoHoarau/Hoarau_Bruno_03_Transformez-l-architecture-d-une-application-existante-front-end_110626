import { configureStore } from '@reduxjs/toolkit'
import authReducer  from './slices/authSlice'
import notesReducer from './slices/notesSlice'
import tagsReducer  from './slices/tagsSlice'

const store = configureStore({
  reducer: {
    auth:  authReducer,
    notes: notesReducer,
    tags:  tagsReducer,
  },
})

export default store
