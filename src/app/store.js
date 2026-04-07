// app/store.js
import { configureStore } from '@reduxjs/toolkit';
import uiReducer from '../features/ui/uiSlice';
import aboutReducer from '../features/about/aboutmeSlice';
import instrumentsReducer from '../features/instruments/instrumentsSlice';
import authReducer from '../features/auth/authSlice';
import todosReducer from '../features/todos/todosSlice'; // 👈 ДОБАВИТЬ

export const store = configureStore({
    reducer: {
        ui: uiReducer,
        about: aboutReducer,
        instruments: instrumentsReducer,
        auth: authReducer,
        todos: todosReducer // 👈 ДОБАВИТЬ
    }
});