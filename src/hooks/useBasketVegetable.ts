import { useState } from "react";

const BASKET_VEGETABLES_STORAGE_KEY = "vegetable";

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

export function useBasketVegetables() {
  const [vegetables, setVegetables] = useState<BasketVegetable[]>(
    getInitialValue(BASKET_VEGETABLES_STORAGE_KEY),
  );

  const handleAdd = (id: number, count?: number) => {
    setVegetables((prev) => {
      const existingVegetable = prev.find((vegetable) => vegetable.id === id);
      let newVegetables: BasketVegetable[];

      if (existingVegetable) {
        newVegetables = prev.map((vegetable) =>
          vegetable.id === id
            ? {
                ...vegetable,
                quantity: count
                  ? vegetable.quantity + count
                  : vegetable.quantity + 1,
              }
            : vegetable,
        );
      } else {
        newVegetables = [
          ...prev,
          {
            id,
            quantity: count ?? 1,
          },
        ];
      }

      localStorage.setItem(
        BASKET_VEGETABLES_STORAGE_KEY,
        JSON.stringify(newVegetables),
      );
      return newVegetables;
    });
  };

  const handleRemove = (id: number) => {
    setVegetables((prev) => {
      const newVegetables = prev
        .map((vegetable) =>
          vegetable.id === id
            ? {
                ...vegetable,
                quantity: vegetable.quantity - 1,
              }
            : vegetable,
        )
        .filter((vegetable) => vegetable.quantity > 0);

      localStorage.setItem(
        BASKET_VEGETABLES_STORAGE_KEY,
        JSON.stringify(newVegetables),
      );

      return newVegetables;
    });
  };

  return {
    vegetables,
    handleAdd,
    handleRemove,
  };
}
