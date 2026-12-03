import { useState } from "react";

export function useCount() {
  const [count, setCount] = useState<number>(1);

  const handleAddCount = () => {
    setCount((prev) => prev + 1);
  };

  const handleRemoveCount = () => {
    if (count > 1) {
      return setCount((prev) => prev - 1);
    }
  };

  return { count, handleAddCount, handleRemoveCount };
}
