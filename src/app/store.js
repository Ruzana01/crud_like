import { configureStore } from '@reduxjs/toolkit';
import uiReducer from '../features/ui/uiSlice';
import aboutReducer from '../features/about/aboutmeSlice';
import instrumentsReducer from '../features/instruments/instrumentsSlice'

export const store = configureStore({
    reducer: {
        ui: uiReducer,
        about: aboutReducer,
        instruments: instrumentsReducer 
    }
})