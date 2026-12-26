import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
const API_URL = "http://localhost:5000/api/user"; // тут ссылка регистрацию с бэк
// регистрация
export const registerUser = createAsyncThunk(
    "auth/registration",
    async (
        { firstName, lastName, email, password, avatar },
        { rejectWithValue },
    ) => {
        try {
            const response = await fetch(`${API_URL}/registration`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ firstName, lastName, email, password, avatar }),
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Ошибка при регистрации");
            }
            localStorage.setItem("token", data.token); // сохраняем токен в локалсторадж
            return data;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    },
);

// Авторизация
export const loginUser = createAsyncThunk(
    "auth/login",
    async ({ email, password }, { rejectWithValue }) => {
        try {
            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Ошибка входа");
            }
            localStorage.setItem("token", data.token);
            return data;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    },
);

// получение ПРОФИЛЯ
export const fetchProfile = createAsyncThunk(
    "auth/profile",
    async (_, { getState, rejectWithValue }) => {
        try {
            const token = getState().auth.token;
            if (!token) {
                return rejectWithValue("Нет токена");
            }
            const response = await fetch(`${API_URL}/me`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Невалидный токен");
            }

            return data;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    },
);


const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        token: localStorage.getItem("token") || null,
        error: null,
        loading: false,
    },
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.error = null;
            localStorage.removeItem("token");
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                //  состояние при регистрации (если в режиме ожидания)
                state.loading = true; //  то  мы изменяем состояние то что у нас идет загрузка
                state.error = null; //  и тут мы сбрасываем предудщ  ошибку если она была и если нет
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false; // ост загрузку так как режим ожидания закончился
                state.token = action.payload.token; // присваиваем токен из полученыных данных
                state.user = action.payload.user; // присваиваем данные пользователя  из полученных данных
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.token = action.payload.token;
                state.user = action.payload.user;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(fetchProfile.pending, (state) => {
                //  состояние при регистрации (если в режиме ожидания)
                state.loading = true; //  то  мы изменяем состояние то что у нас идет загрузка
                state.error = null; //  и тут мы сбрасываем предудщ  ошибку если она была и если нет
            })
            .addCase(fetchProfile.fulfilled, (state, action) => {
                state.loading = false; // ост загрузку так как режим ожидания закончился
                state.user = action.payload.user || action.payload; // присваиваем данные пользователя  из полученных данных
            })
            .addCase(fetchProfile.rejected, (state) => {
                state.loading = false;
                state.token = null;
                localStorage.removeItem("token");
            })
    },
});
export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;

