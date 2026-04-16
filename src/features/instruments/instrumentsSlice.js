// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { fetchInstrumentsApi, fetchInstrumentByIdApi } from "../../api/instrumentsApi";

// // 📃 Загрузка списка
// export const fetchInstruments = createAsyncThunk(
//     "instruments/fetchAll",
//     async () => {
//         return await fetchInstrumentsApi();
//     }
// );

// // 🔍 Загрузка одного инструмента
// export const fetchInstrumentById = createAsyncThunk(
//     "instruments/fetchById",
//     async (id) => {
//         return await fetchInstrumentByIdApi(id);
//     }
// );

// const instrumentsSlice = createSlice({
//     name: "instruments",
//     initialState: {
//         items: [],
//         selectedInstrument: null,
//         status: "idle",
//         error: null
//     },
//     reducers: {
//         clearSelectedInstrument(state) {
//             state.selectedInstrument = null;
//         }
//     },
//     extraReducers: (builder) => {
//         builder
//             // список
//             .addCase(fetchInstruments.pending, (state) => {
//                 state.status = "loading";
//             })
//             .addCase(fetchInstruments.fulfilled, (state, action) => {
//                 state.status = "succeeded";
//                 state.items = action.payload;
//             })
//             .addCase(fetchInstruments.rejected, (state, action) => {
//                 state.status = "failed";
//                 state.error = action.error.message;
//             })

//             // один инструмент
//             .addCase(fetchInstrumentById.pending, (state) => {
//                 state.status = "loading";
//             })
//             .addCase(fetchInstrumentById.fulfilled, (state, action) => {
//                 state.status = "succeeded";
//                 state.selectedInstrument = action.payload;
//             })
//             .addCase(fetchInstrumentById.rejected, (state, action) => {
//                 state.status = "failed";
//                 state.error = action.error.message;
//             });
//     }
// });

// export const { clearSelectedInstrument } = instrumentsSlice.actions;
// export default instrumentsSlice.reducer;


// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { fetchInstrumentsApi, fetchInstrumentByIdApi } from "../../api/instrumentsApi";

// // 📃 Загрузка списка моих увлечений
// export const fetchInstruments = createAsyncThunk(
//     "instruments/fetchAll",
//     async () => {
//         return await fetchInstrumentsApi();
//     }
// );

// // 🔍 Загрузка одного увлечения по id
// export const fetchInstrumentById = createAsyncThunk(
//     "instruments/fetchById",
//     async (id) => {
//         return await fetchInstrumentByIdApi(id);
//     }
// );

// const instrumentsSlice = createSlice({
//     name: "instruments",
//     initialState: {
//         items: [],
//         selectedInstrument: null,
//         status: "idle",
//         error: null
//     },
//     reducers: {
//         clearSelectedInstrument(state) {
//             state.selectedInstrument = null;
//         }
//     },
//     extraReducers: (builder) => {
//         builder
//             // список
//             .addCase(fetchInstruments.pending, (state) => {
//                 state.status = "loading";
//             })
//             .addCase(fetchInstruments.fulfilled, (state, action) => {
//                 state.status = "succeeded";
//                 state.items = action.payload;
//             })
//             .addCase(fetchInstruments.rejected, (state, action) => {
//                 state.status = "failed";
//                 state.error = action.error.message;
//             })

//             // один элемент
//             .addCase(fetchInstrumentById.pending, (state) => {
//                 state.status = "loading";
//             })
//             .addCase(fetchInstrumentById.fulfilled, (state, action) => {
//                 state.status = "succeeded";
//                 state.selectedInstrument = action.payload;
//             })
//             .addCase(fetchInstrumentById.rejected, (state, action) => {
//                 state.status = "failed";
//                 state.error = action.error.message;
//             });
//     }
// });

// export const { clearSelectedInstrument } = instrumentsSlice.actions;
// export default instrumentsSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { 
    fetchInstrumentsApi, 
    fetchInstrumentByIdApi,
    createInstrumentApi,
    updateInstrumentApi,
    deleteInstrumentApi 
} from "../../api/instrumentsApi";

//Загрузка списка
export const fetchInstruments = createAsyncThunk(
    "instruments/fetchAll",
    async () => {
        return await fetchInstrumentsApi();
    }
);

//Загрузка одного инструмента
export const fetchInstrumentById = createAsyncThunk(
    "instruments/fetchById",
    async (id) => {
        return await fetchInstrumentByIdApi(id);
    }
);

// Cоздание
export const createInstrument = createAsyncThunk(
    "instruments/create",
    async (instrument) => {
        return await createInstrumentApi(instrument);
    }
);

// Обновление
export const updateInstrument = createAsyncThunk(
    "instruments/update",
    async (instrument) => {
        return await updateInstrumentApi(instrument);
    }
);

// Удаление
export const deleteInstrument = createAsyncThunk(
    "instruments/delete",
    async (id) => {
        return await deleteInstrumentApi(id);
    }
);

const instrumentsSlice = createSlice({
    name: "instruments",
    initialState: {
        items: [],
        selectedInstrument: null,
        status: "idle",
        error: null,
        
        favorites: JSON.parse(localStorage.getItem('favorites')) || [] // сохранение в localStorage
    },
    reducers: {
        clearSelectedInstrument(state) {
            state.selectedInstrument = null;
        },
        // 👍 ЛАЙК (увеличение счётчика)
        toggleLike: (state, action) => {
            const id = action.payload;
            const item = state.items.find(i => i.id === id);
            if (item) {
                item.likes = (item.likes || 0) + 1;
            }
            if (state.selectedInstrument?.id === id) {
                state.selectedInstrument.likes = (state.selectedInstrument.likes || 0) + 1;
            }
        },
        // ⭐ ДОБАВИТЬ/УДАЛИТЬ ИЗ ИЗБРАННОГО
        toggleFavorite: (state, action) => {
            const id = action.payload;
            if (state.favorites.includes(id)) {
                state.favorites = state.favorites.filter(favId => favId !== id);
            } else {
                state.favorites.push(id);
            }
            // Сохраняем в localStorage
            localStorage.setItem('favorites', JSON.stringify(state.favorites));
        },
        // ДОБАВИТЬ ОЦЕНКУ (rating от 1 до 5)
        addRating: (state, action) => {
            const { id, rating } = action.payload;
            const item = state.items.find(i => i.id === id);
            if (item) {
                if (!item.ratings) item.ratings = [];
                item.ratings.push(rating);
                // Вычисляем среднюю оценку
                const sum = item.ratings.reduce((a, b) => a + b, 0);
                item.averageRating = sum / item.ratings.length;
            }
            if (state.selectedInstrument?.id === id) {
                if (!state.selectedInstrument.ratings) state.selectedInstrument.ratings = [];
                state.selectedInstrument.ratings.push(rating);
                const sum = state.selectedInstrument.ratings.reduce((a, b) => a + b, 0);
                state.selectedInstrument.averageRating = sum / state.selectedInstrument.ratings.length;
            }
        }
    },
    extraReducers: (builder) => {
        builder
            // список
            .addCase(fetchInstruments.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchInstruments.fulfilled, (state, action) => {
                state.status = "succeeded";
                // Добавляем новые поля к полученным данным
                state.items = action.payload.map(item => ({
                    ...item,
                    likes: item.likes || 0,
                    ratings: item.ratings || [],
                    averageRating: item.averageRating || 0,
                    isFavorite: state.favorites.includes(item.id)
                }));
            })
            .addCase(fetchInstruments.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            })
            // один элемент
            .addCase(fetchInstrumentById.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchInstrumentById.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.selectedInstrument = {
                    ...action.payload,
                    likes: action.payload.likes || 0,
                    ratings: action.payload.ratings || [],
                    averageRating: action.payload.averageRating || 0,
                    isFavorite: state.favorites.includes(action.payload.id)
                };
            })
            .addCase(fetchInstrumentById.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            })
            // создание
            .addCase(createInstrument.fulfilled, (state, action) => {
                state.items.push({
                    ...action.payload,
                    likes: 0,
                    ratings: [],
                    averageRating: 0
                });
            })
            // обновление
            .addCase(updateInstrument.fulfilled, (state, action) => {
                const index = state.items.findIndex(item => item.id === action.payload.id);
                if (index !== -1) {
                    state.items[index] = { ...state.items[index], ...action.payload };
                }
                if (state.selectedInstrument?.id === action.payload.id) {
                    state.selectedInstrument = { ...state.selectedInstrument, ...action.payload };
                }
            })
            // удаление
            .addCase(deleteInstrument.fulfilled, (state, action) => {
                state.items = state.items.filter(item => item.id !== action.payload);
                if (state.selectedInstrument?.id === action.payload) {
                    state.selectedInstrument = null;
                }
                // Удаляем из избранного
                state.favorites = state.favorites.filter(id => id !== action.payload);
                localStorage.setItem('favorites', JSON.stringify(state.favorites));
            });
    }
});

export const { clearSelectedInstrument, toggleLike, toggleFavorite, addRating } = instrumentsSlice.actions;
export default instrumentsSlice.reducer;