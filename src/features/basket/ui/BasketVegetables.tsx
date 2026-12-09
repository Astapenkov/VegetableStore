import {
  Card,
  Image,
  Text,
  Button,
  Group,
  Stack,
  Box,
  Divider,
  Center,
} from "@mantine/core";

import { handleAdd, handleRemove } from "../../../store/slices/basketSlice";
import { EmptyIcon } from "../../../shared/icon/EmptyIcon";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";

export function BasketVegetables() {
  const dispatch = useAppDispatch();
  const { vegetables: basket } = useAppSelector((state) => state.basket);

  const { vegetables } = useAppSelector((state) => state.vegetables);

  if (basket.length === 0) {
    return (
      <Card w={300} h={226} radius={16} p={40} shadow="none">
        <Center h="100%">
          <Stack align="center" gap={24}>
            <EmptyIcon />

            <Text size="xl" c="dimmed">
              Yous cart is empty!
            </Text>
          </Stack>
        </Center>
      </Card>
    );
  }

  const total = basket.reduce((sum, basketItem) => {
    const vegetable = vegetables.find((item) => item.id === basketItem.id);

    if (!vegetable) {
      return sum;
    }

    return sum + vegetable.price * basketItem.quantity;
  }, 0);

  return (
    <Card w={396} radius={16} p={12} shadow="none">
      <Stack gap={0}>
        {basket.map((basketItem) => {
          const vegetable = vegetables.find(
            (item) => item.id === basketItem.id,
          );

          if (!vegetable) {
            return null;
          }

          const [title, description] = vegetable.name.split("-");

          return (
            <Box key={basketItem.id}>
              <Group justify="space-between" align="center">
                <Group gap={12}>
                  <Image
                    src={vegetable.image}
                    alt={title.trim()}
                    w={64}
                    h={64}
                    fit="contain"
                  />

                  <Box>
                    <Group gap={12}>
                      <Text size="sm" fw={600}>
                        {title.trim()}
                      </Text>

                      {description && (
                        <Text size="sm" c="dimmed">
                          {description.trim()}
                        </Text>
                      )}
                    </Group>

                    <Text size="sm" fw={600} mt={7}>
                      き {vegetable.price}
                    </Text>
                  </Box>
                </Group>

                <Group gap={10}>
                  <Button
                    variant="light"
                    color="gray"
                    w={30}
                    h={30}
                    p={0}
                    onClick={() => dispatch(handleRemove(basketItem.id))}
                  >
                    −
                  </Button>

                  <Text size="sm">{basketItem.quantity}</Text>

                  <Button
                    variant="light"
                    color="gray"
                    w={30}
                    h={30}
                    p={0}
                    onClick={() => dispatch(handleAdd({ id: basketItem.id }))}
                  >
                    +
                  </Button>
                </Group>
              </Group>

              <Divider />
            </Box>
          );
        })}

        <Group justify="space-between" pt={12}>
          <Text size="sm" fw={600}>
            Total
          </Text>

          <Text size="sm" fw={600}>
            $ {total}
          </Text>
        </Group>
      </Stack>
    </Card>
  );
}
