import { createSlice } from "@reduxjs/toolkit";

const favoriteSlice = createSlice({
  name: "fav",
  initialState: {
    favorite: JSON.parse(localStorage.getItem("favorite")) || [],
  },
  reducers: {
    saveFavorite: (state, action) => {
      const exists = state.favorite.some(
        (fav) => fav.idMeal.toString() === action.payload.idMeal.toString()
      );

      if (!exists) {
        state.favorite.push(action.payload);
        localStorage.setItem("favorite", JSON.stringify(state.favorite));
      }
    },

    removeFavorite: (state, action) => {
      state.favorite = state.favorite.filter(
        (fav) => fav.idMeal.toString() !== action.payload.toString()
      );

      localStorage.setItem("favorite", JSON.stringify(state.favorite));
    },

    resetFavorites: (state) => {
      state.favorite = [];
      localStorage.removeItem("favorite");
    },
  },
});

export const { saveFavorite, removeFavorite, resetFavorites } =
  favoriteSlice.actions;

export default favoriteSlice.reducer;
