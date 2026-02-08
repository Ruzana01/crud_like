import { configureStore } from '@reduxjs/toolkit';
import uiReducer from '../features/ui/uiSlice';
import aboutReducer from '../features/about/aboutmeSlice';

export const store = configureStore({
    reducer: {
        ui: uiReducer,
        about: aboutReducer
    }
})