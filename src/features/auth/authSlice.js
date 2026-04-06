// features/auth/authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { registerApi, loginApi, logoutApi, checkAuthApi } from "../../api/authApi";

export const register = createAsyncThunk("auth/register", async (userData) => {
    return await registerApi(userData);
});

export const login = createAsyncThunk("auth/login", async (credentials) => {
    return await loginApi(credentials);
});

export const logout = createAsyncThunk("auth/logout", async () => {
    return await logoutApi();
});

export const checkAuth = createAsyncThunk("auth/checkAuth", async () => {
    return await checkAuthApi();
});

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        token: null,
        isAuthenticated: false,
        status: "idle",
        error: null
    },
    reducers: {
        clearError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(register.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(register.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
            })
            .addCase(register.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            })
            .addCase(login.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
            })
            .addCase(login.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            })
            .addCase(logout.fulfilled, (state) => {
                state.user = null;
                state.token = null;
                state.isAuthenticated = false;
            })
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.isAuthenticated = action.payload.isAuthenticated;
            });
    }
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;