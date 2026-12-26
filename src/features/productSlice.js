import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";



const API_URL = "http://localhost:5000/api/product";

export const fetchProducts = createAsyncThunk(
  "products/allproducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/getproducts`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Ошибка при получении данных");
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);


// заголовок с токеном берём из состояния авторизации
const authHeader = (getState) => ({ Authorization: `Bearer ${getState().auth.token}` });

export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id, { getState, rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/delete/${id}`, {
        method: "DELETE",
        headers: authHeader(getState),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Ошибка при удалении товара");
      }
      return id; // по этому id убираем карточку из списка
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addProduct = createAsyncThunk(
  "products/addproduct",
  async (product, { getState, rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeader(getState) },
        body: JSON.stringify(product),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Ошибка при добавлении товара");
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const productSlice = createSlice({
  name: "product",
  initialState: {
    products: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
    //fetch
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.products.push(action.payload.product || action.payload);
      })

      //  delete
      .addCase(deleteProduct.fulfilled , (state , action)=>{
        state.products = state.products.filter((product)=> product._id !== action.payload )
      });
  },
});

export default productSlice.reducer;

