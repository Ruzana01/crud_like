import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
    name: "ui",
    initialState: {
    name: "Рузана",
    role: "Frontend Developer (начинающий)",
    year: 2026
    },
    reducers: {}
});

export default uiSlice.reducer;
