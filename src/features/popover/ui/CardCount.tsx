import { Badge } from "@mantine/core";
import { useBasketContext } from "../../basket/model/context/BasketContext";

export function CardCount() {
  const { vegetables } = useBasketContext();
  return (
    vegetables.length >= 1 && (
      <Badge color="white" c="black">
        {vegetables.length}
      </Badge>
    )
  );
}
