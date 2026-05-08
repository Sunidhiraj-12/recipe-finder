import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'


export const fetchRecipes = createAsyncThunk(
    "recipes/fetchRecipes",

    async(search="")=>{
        const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)

        return res.data.meals || [];
    }
)

const recipySlice = createSlice({
    name: "recipy",
    initialState: {
        recipes: [],
        loading: false,
        error: null,
    },
    extraReducers: (builder)=>{
        builder
        .addCase(fetchRecipes.pending, (state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchRecipes.fulfilled, (state, action)=>{
            state.loading = false;
            state.recipes = action.payload;
        })
        .addCase(fetchRecipes.rejected, (state)=>{
            state.loading = false;
            state.error = "Failed to fetch recipes"
        });
    },
});

export default recipySlice.reducer;