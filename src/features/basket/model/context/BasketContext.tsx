import { createContext, useContext, type ReactNode } from "react";
import {
  useBasketVegetables,
  type BasketVegetable,
} from "../../../../hooks/useBasketVegetable";

type BasketContextType = {
  vegetables: BasketVegetable[];
  handleAdd: (id: number, count?: number) => void;
  handleRemove: (id: number) => void;
};

const basketContext = createContext<BasketContextType | null>(null);

const BasketProvider = ({ children }: { children: ReactNode }) => {
  const basketVegetables = useBasketVegetables();
  return (
    <basketContext.Provider value={basketVegetables}>
      {children}
    </basketContext.Provider>
  );
};

const useBasketContext = () => {
  const ctx = useContext(basketContext);
  if (!ctx) {
    throw Error(
      "useBasketContext Должен быть использован внутри basketProvider",
    );
  }
  return ctx;
};

// eslint-disable-next-line react-refresh/only-export-components
export { BasketProvider, useBasketContext };
