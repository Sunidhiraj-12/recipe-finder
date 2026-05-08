import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slice/AuthSlice'
import favoriteReducer from './slice/FavoriteSlice'
import recipyReducer from './slice/RecipySlice'

export const store = configureStore({
    reducer:{
        auth: authReducer,
        fav: favoriteReducer,
        recipy: recipyReducer,
    }
})