import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as notesApi from '../../api/notesApi'

export const fetchNotesThunk  = createAsyncThunk('notes/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const res = await notesApi.fetchNotes()
    return res.data.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message ?? 'Erreur lors du chargement')
  }
})

export const createNoteThunk = createAsyncThunk('notes/create', async ({ tag_id, text }, { rejectWithValue }) => {
  try {
    const res = await notesApi.createNote(tag_id, text)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message ?? 'Erreur lors de la création')
  }
})

export const updateNoteThunk = createAsyncThunk('notes/update', async ({ id, tag_id, text }, { rejectWithValue }) => {
  try {
    const res = await notesApi.updateNote(id, tag_id, text)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message ?? 'Erreur lors de la mise à jour')
  }
})

export const deleteNoteThunk = createAsyncThunk('notes/delete', async (id, { rejectWithValue }) => {
  try {
    await notesApi.deleteNote(id)
    return id
  } catch (err) {
    return rejectWithValue(err.response?.data?.message ?? 'Erreur lors de la suppression')
  }
})

const notesSlice = createSlice({
  name: 'notes',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => { state.error = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotesThunk.pending,   (state) => { state.loading = true;  state.error = null })
      .addCase(fetchNotesThunk.fulfilled, (state, action) => { state.loading = false; state.items = action.payload?.notes ?? [] })
      .addCase(fetchNotesThunk.rejected,  (state, action) => { state.loading = false; state.error = action.payload })

      .addCase(createNoteThunk.fulfilled, (state) => { state.loading = false })
      .addCase(createNoteThunk.rejected,  (state, action) => { state.error = action.payload })

      .addCase(updateNoteThunk.fulfilled, (state) => { state.loading = false })
      .addCase(updateNoteThunk.rejected,  (state, action) => { state.error = action.payload })

      .addCase(deleteNoteThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((n) => n.id !== action.payload)
      })
      .addCase(deleteNoteThunk.rejected, (state, action) => { state.error = action.payload })
  },
})

export const { clearError } = notesSlice.actions
export default notesSlice.reducer

// Selectors
export const selectNotes       = (state) => state.notes.items
export const selectNotesLoading = (state) => state.notes.loading
export const selectNotesError   = (state) => state.notes.error
