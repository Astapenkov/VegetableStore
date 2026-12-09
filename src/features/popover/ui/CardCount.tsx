import { Badge } from "@mantine/core";
import { useAppSelector } from "../../../store/hooks";

export function CardCount() {
  const { vegetables } = useAppSelector((state) => state.basket);
  return (
    vegetables.length >= 1 && (
      <Badge color="white" c="black">
        {vegetables.length}
      </Badge>
    )
  );
}
