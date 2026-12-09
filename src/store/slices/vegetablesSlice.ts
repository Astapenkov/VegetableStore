import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Vegetables } from "../../shared/api/vegetables/vegetables.type";
import { getVegetables } from "../../shared/api/vegetables/vegetables";

type VegetablesState = {
  vegetables: Vegetables[];
  loading: boolean;
  error: string | null;
};

const initialState: VegetablesState = {
  vegetables: [],
  loading: false,
  error: null,
};

export const fetchVegetables = createAsyncThunk(
  "vegetables/fetchVegetables",
  async function () {
    const data = await getVegetables();
    return data;
  },
);

const vegetablesSlice = createSlice({
  name: "vegetables",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchVegetables.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVegetables.fulfilled, (state, action) => {
        state.loading = false;
        state.vegetables = action.payload;
      })
      .addCase(fetchVegetables.rejected, (state) => {
        state.loading = false;
        state.error = "Ошибка";
      });
  },
});

export default vegetablesSlice.reducer;
