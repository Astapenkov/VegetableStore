import { useEffect, useState } from "react";
import { getVegetables } from "../shared/api/vegetables/vegetables";
import { type Vegetables } from "../shared/api/vegetables/vegetables.type";

export function useVegetables() {
  const [vegetables, setVegetables] = useState<Vegetables[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const query = async () => {
      setLoading(true);
      const data = await getVegetables();
      setVegetables(data);
      setLoading(false);
    };
    query();
  }, []);

  return { vegetables, loading };
}
