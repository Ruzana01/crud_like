
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { 
    fetchTodosApi, 
    fetchTodoByIdApi, 
    createTodoApi, 
    updateTodoApi, 
    deleteTodoApi 
} from "../../api/todosApi";

// READ ALL
export const fetchTodos = createAsyncThunk("todos/fetchAll", async () => {
    return await fetchTodosApi();
});

// READ ONE (GET ID DETAIL)
export const fetchTodoById = createAsyncThunk("todos/fetchById", async (id) => {
    return await fetchTodoByIdApi(id);
});

// CREATE
export const createTodo = createAsyncThunk("todos/create", async (todoData) => {
    return await createTodoApi(todoData);
});

// UPDATE
export const updateTodo = createAsyncThunk("todos/update", async (todo) => {
    return await updateTodoApi(todo);
});

// DELETE
export const deleteTodo = createAsyncThunk("todos/delete", async (id) => {
    return await deleteTodoApi(id);
});

const todosSlice = createSlice({
    name: "todos",
    initialState: {
        items: [],
        selectedTodo: null,
        status: "idle",
        error: null
    },
    reducers: {
        clearSelectedTodo(state) {
            state.selectedTodo = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // READ ALL
            .addCase(fetchTodos.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchTodos.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.items = action.payload;
            })
            .addCase(fetchTodos.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            })
            
            // READ ONE (DETAIL)
            .addCase(fetchTodoById.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchTodoById.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.selectedTodo = action.payload;
            })
            .addCase(fetchTodoById.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            })
            
            // CREATE
            .addCase(createTodo.fulfilled, (state, action) => {
                state.items.unshift(action.payload); // Добавляем в начало
            })
            
            // UPDATE
            .addCase(updateTodo.fulfilled, (state, action) => {
                const index = state.items.findIndex(t => t.id === action.payload.id);
                if (index !== -1) {
                    state.items[index] = action.payload;
                }
                if (state.selectedTodo?.id === action.payload.id) {
                    state.selectedTodo = action.payload;
                }
            })
            
            // DELETE
            .addCase(deleteTodo.fulfilled, (state, action) => {
                state.items = state.items.filter(t => t.id !== action.payload);
                if (state.selectedTodo?.id === action.payload) {
                    state.selectedTodo = null;
                }
            });
    }
});

export const { clearSelectedTodo } = todosSlice.actions;
export default todosSlice.reducer;