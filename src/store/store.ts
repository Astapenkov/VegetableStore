import { configureStore } from "@reduxjs/toolkit";
import vegetablesReducer from "./slices/vegetablesSlice";
import basketReducer, {
  BASKET_VEGETABLES_STORAGE_KEY,
} from "./slices/basketSlice";

export const store = configureStore({
  reducer: {
    vegetables: vegetablesReducer,
    basket: basketReducer,
  },
});

store.subscribe(() => {
  localStorage.setItem(
    BASKET_VEGETABLES_STORAGE_KEY,
    JSON.stringify(store.getState().basket.vegetables),
  );
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
