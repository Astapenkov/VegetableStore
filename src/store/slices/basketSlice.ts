import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export const BASKET_VEGETABLES_STORAGE_KEY = "vegetable";

export type BasketVegetable = {
  id: number;
  quantity: number;
};

const getInitialValue = (key: string): BasketVegetable[] => {
  const value = localStorage.getItem(key);

  if (!value) {
    return [];
  }

  return JSON.parse(value) as BasketVegetable[];
};

type BasketState = {
  vegetables: BasketVegetable[];
};

const initialState: BasketState = {
  vegetables: getInitialValue(BASKET_VEGETABLES_STORAGE_KEY),
};

type Action = {
  id: number;
  count?: number;
};

const basketSlice = createSlice({
  name: "basket",
  initialState,
  reducers: {
    handleAdd(state, action: PayloadAction<Action>) {
      const { id, count = 1 } = action.payload;
      const existing = state.vegetables.find(
        (vegetable) => vegetable.id === id,
      );
      if (existing) {
        existing.quantity += count;
      } else {
        state.vegetables.push({ id, quantity: count });
      }
    },
    handleRemove(state, action: PayloadAction<number>) {
      const existing = state.vegetables.find(
        (vegetable) => vegetable.id === action.payload,
      );
      if (existing && existing.quantity > 1) {
        existing.quantity--;
      } else {
        state.vegetables = state.vegetables.filter(
          (vegetable) => vegetable.id !== action.payload,
        );
      }
    },
  },
});

export const { handleAdd, handleRemove } = basketSlice.actions;
export default basketSlice.reducer;
