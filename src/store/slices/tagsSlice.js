import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as tagsApi from '../../api/tagsApi'

export const fetchTagsThunk = createAsyncThunk('tags/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const res = await tagsApi.fetchTags()
    return res.data.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message ?? 'Erreur lors du chargement')
  }
})

export const createTagThunk = createAsyncThunk('tags/create', async (name, { rejectWithValue, dispatch }) => {
  try {
    await tagsApi.createTag(name)
    dispatch(fetchTagsThunk())
  } catch (err) {
    return rejectWithValue(err.response?.data?.message ?? 'Erreur lors de la création')
  }
})

export const deleteTagThunk = createAsyncThunk('tags/delete', async (id, { rejectWithValue }) => {
  try {
    await tagsApi.deleteTag(id)
    return id
  } catch (err) {
    return rejectWithValue(err.response?.data?.message ?? 'Erreur lors de la suppression')
  }
})

const tagsSlice = createSlice({
  name: 'tags',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTagsThunk.pending,   (state) => { state.loading = true;  state.error = null })
      .addCase(fetchTagsThunk.fulfilled, (state, action) => { state.loading = false; state.items = action.payload ?? [] })
      .addCase(fetchTagsThunk.rejected,  (state, action) => { state.loading = false; state.error = action.payload })

      .addCase(createTagThunk.rejected, (state, action) => { state.error = action.payload })

      .addCase(deleteTagThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload)
      })
      .addCase(deleteTagThunk.rejected, (state, action) => { state.error = action.payload })
  },
})

export default tagsSlice.reducer

// Selectors
export const selectTags        = (state) => state.tags.items
export const selectTagsLoading = (state) => state.tags.loading
export const selectTagsError   = (state) => state.tags.error
