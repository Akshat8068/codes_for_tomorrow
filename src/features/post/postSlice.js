import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import postService from "./postService";

const postSlice = createSlice({
    name: "post",
    initialState: {
        allPost: [],
        currentPage: 1,
        postPerPage: 6,
        isLoading: false,
        isError: false,
        message: "",
    },
    reducers: {
        removePost: (state, action) => {
            const removedIndex = state.allPost.findIndex((p) => p.id === action.payload)
            if (removedIndex === -1) return

            state.allPost = state.allPost.filter((p) => p.id !== action.payload)

            // After removal, check if current page still has posts
            const totalPages = Math.ceil(state.allPost.length / state.postPerPage)
            if (state.currentPage > totalPages && totalPages > 0) {
                state.currentPage = totalPages
            }
        },
        changePage: (state, action) => {
            state.currentPage = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getPost.pending, (state) => {
                state.isLoading = true
            })
            .addCase(getPost.fulfilled, (state, action) => {
                state.allPost = action.payload
                state.isLoading = false
                state.isSuccess = true
            })
            .addCase(getPost.rejected, (state, action) => {
                state.isLoading = false
                state.isError = true
                state.message = action.payload
            })
    },
})

export const { removePost, changePage } = postSlice.actions
export default postSlice.reducer

export const getPost = createAsyncThunk("GETPOST", async (_, thunkAPI) => {
    try {
        return await postService.getPostService()
    } catch (error) {
        return thunkAPI.rejectWithValue(error.message)
    }
})
